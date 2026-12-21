// Website logo tests: automatic lookup, custom logos, fallbacks, caching and
// offline use. Each "website" is a local server on its own port, so no test
// traffic leaves the machine.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { chromium, firefox, webkit } = require("playwright");

const root = path.resolve(process.env.WEBDECK_ROOT || ".");
const LIBRARY = "webdeck-library-v3";
const LOGOS = "webdeck-logo-cache-v1";
const PREFERENCES = "webdeck-view-preferences-v1";
const sharpIcon = fs.readFileSync(path.join(__dirname, "..", "webdeck-transparent-touch.png")); // 256 × 256
const smallIcon = fs.readFileSync(path.join(__dirname, "..", "webdeck-transparent-32.png")); // 32 × 32
const types = {
  html: "text/html",
  js: "text/javascript",
  css: "text/css",
  png: "image/png",
  svg: "image/svg+xml",
  woff2: "font/woff2",
  webmanifest: "application/manifest+json",
};

function listen(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, "127.0.0.1", () => {
      server.origin = "http://127.0.0.1:" + server.address().port;
      server.stop = () =>
        new Promise((done) => {
          server.close(done);
          server.closeAllConnections();
        });
      resolve(server);
    });
  });
}
function serveApp() {
  return listen((req, res) => {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const name = pathname.replace(/^\/webdeck\//, "") || "index.html";
    if (!pathname.startsWith("/webdeck/") || !/^[\w.-]+(\/[\w.-]+)?$/.test(name) || name.includes(".."))
      return res.writeHead(404).end();
    fs.readFile(path.join(root, name), (err, body) => {
      if (err) return res.writeHead(404).end();
      res.setHeader("Content-Type", types[name.split(".").pop()] || "application/octet-stream");
      res.end(body);
    });
  });
}
// A fake website that serves only the icons it is given and records requests.
async function serveSite(icons) {
  const site = await listen((req, res) => {
    const pathname = new URL(req.url, "http://localhost").pathname;
    site.requests.push(pathname);
    const body = site.broken ? null : icons[pathname];
    if (!body) return res.writeHead(404, { "Content-Type": "text/html", "Cache-Control": "no-store" }).end("<h1>Not found</h1>");
    res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "no-store" }).end(body);
  });
  site.requests = [];
  site.icons = icons;
  return site;
}

async function newPage(browser, seed, options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 940 },
    reducedMotion: "reduce",
    ...options,
  });
  const external = [];
  // Only loopback traffic is expected. Anything else would be a privacy leak.
  // Requests are observed rather than routed: Chromium fails /favicon.ico
  // image loads while Playwright request interception is active.
  context.on("request", (request) => {
    if (!/^(http:\/\/127\.0\.0\.1:|data:|blob:)/.test(request.url())) external.push(request.url());
  });
  await context.addInitScript(
    ([key, library]) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem(key, JSON.stringify(library));
    },
    [LIBRARY, seed],
  );
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return { context, page, errors, external };
}

const logo = (page, id, grid = "#websiteGrid") => page.locator(`${grid} [data-site-id="${id}"] .site-logo`);
const art = (page, id, grid = "#websiteGrid") => page.locator(`${grid} [data-site-id="${id}"] .card-art`);
const read = (page, key = LIBRARY) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
// Resolves once the card shows a decoded image from the expected address.
function waitForLogo(page, id, src, grid = "#websiteGrid") {
  return page.waitForFunction(
    ([selector, expected]) => {
      const image = document.querySelector(selector);
      return image?.src === expected && image.complete && image.naturalWidth > 0;
    },
    [`${grid} [data-site-id="${id}"] .site-logo`, src],
  );
}
// Saving reads uploads asynchronously, so wait for the editor to close.
async function save(page) {
  await page.click(".save-site-button");
  await page.waitForSelector("#siteDialog", { state: "hidden" });
}
async function openMenu(page, id, action) {
  const card = page.locator(`#websiteGrid [data-site-id="${id}"]`);
  await card.hover();
  await card.locator(".card-menu-button").click();
  await page.locator(`#cardMenu [data-action="${action}"]`).click();
}

async function checkLogos(browser, app) {
  const sharp = await serveSite({ "/apple-touch-icon.png": sharpIcon, "/favicon.ico": smallIcon });
  const small = await serveSite({ "/favicon.ico": smallIcon });
  const bare = await serveSite({});
  const legacyImage = "data:image/png;base64," + smallIcon.toString("base64");
  const seed = [
    { id: "sharp", name: "Sharp", url: sharp.origin + "/", category: "Testing", favorite: true },
    { id: "small", name: "Small", url: small.origin + "/home", category: "Testing" },
    { id: "github", name: "GitHub", url: bare.origin + "/", category: "Testing", image: "icons/github.svg" },
    { id: "missing", name: "Missing", url: bare.origin + "/other", category: "Testing" },
    { id: "legacy", name: "Legacy", url: small.origin + "/legacy", category: "Testing", image: legacyImage },
  ];
  const { context, page, errors, external } = await newPage(browser, seed, { serviceWorkers: "block" });
  try {
    await page.goto(app.origin + "/webdeck/");

    // Automatic lookup prefers the large touch icon and stops looking once it is found.
    await waitForLogo(page, "sharp", sharp.origin + "/apple-touch-icon.png");
    await waitForLogo(page, "sharp", sharp.origin + "/apple-touch-icon.png", "#favoritesGrid");
    assert.match(await logo(page, "sharp").getAttribute("class"), /logo-tile/);
    assert.equal(await logo(page, "sharp").evaluate((image) => image.naturalWidth), 256);
    assert.ok(!sharp.requests.includes("/favicon.ico"), "stopped after a sharp logo");
    // With only a 32 px favicon, the small icon sits on a plate instead of being stretched.
    await waitForLogo(page, "small", small.origin + "/favicon.ico");
    assert.match(await logo(page, "small").getAttribute("class"), /logo-plate.*logo-small/);
    // No logo: a starter card keeps its illustration and other cards show an initial.
    await page.waitForFunction(
      (key) => Object.keys(JSON.parse(localStorage.getItem(key)) || {}).length === 2 + 1,
      LOGOS,
    );
    assert.match(await logo(page, "github").getAttribute("src"), /^icons\/github\.svg$/);
    assert.match(await logo(page, "github").getAttribute("class"), /logo-generic/);
    assert.equal(await logo(page, "missing").count(), 0);
    assert.match(await art(page, "missing").getAttribute("class"), /logo-missing/);
    assert.ok(await art(page, "missing").locator(".logo-fallback").isVisible());
    // An icon saved before this feature is shown as it was and other fields are not rewritten.
    assert.equal(await logo(page, "legacy").getAttribute("src"), legacyImage);
    assert.match(await logo(page, "legacy").getAttribute("class"), /logo-legacy/);
    // Only its inline image moves to IndexedDB.
    const unchanged = await read(page);
    assert.match(unchanged.at(-1).image, /^idb:/);
    assert.deepEqual(unchanged, [...seed.slice(0, -1), { ...seed.at(-1), image: unchanged.at(-1).image }]);
    const cache = await read(page, LOGOS);
    assert.equal(cache[sharp.origin].src, sharp.origin + "/apple-touch-icon.png");
    assert.equal(cache[small.origin].small, true);
    assert.equal(cache[bare.origin].src, undefined);
    console.log("automatic lookup prefers sharp icons and falls back to illustrations or initials");

    // Logos are centred, the same size on every card and keep their proportions.
    // Layout sizes, measured in the card art, so hover and entrance transforms do not matter.
    const layout = (id, grid) =>
      page.evaluate((selector) => {
        const image = document.querySelector(selector + " .site-logo"),
          card = document.querySelector(selector + " .card-art");
        return {
          width: image.offsetWidth,
          height: image.offsetHeight,
          dx: Math.abs(image.offsetLeft + image.offsetWidth / 2 - card.clientWidth / 2),
          dy: Math.abs(image.offsetTop + image.offsetHeight / 2 - card.clientHeight / 2),
        };
      }, `${grid} [data-site-id="${id}"]`);
    const sizeIs = (id, grid, size) =>
      page.waitForFunction(
        ([selector, expected]) => document.querySelector(selector)?.offsetWidth === expected,
        [`${grid} [data-site-id="${id}"] .site-logo`, size],
      );
    for (const [id, grid] of [
      ["sharp", "#favoritesGrid"],
      ["sharp", "#websiteGrid"],
      ["small", "#websiteGrid"],
    ]) {
      const box = await layout(id, grid);
      assert.equal(box.width, 60);
      assert.equal(box.height, 60);
      assert.ok(box.dx < 1 && box.dy < 1, `${id} logo is centred`);
    }
    assert.equal(await logo(page, "sharp").evaluate((image) => getComputedStyle(image).objectFit), "contain");
    await page.click("#densityToggle");
    await sizeIs("sharp", "#websiteGrid", 48);
    await sizeIs("sharp", "#favoritesGrid", 60);
    const compact = await layout("sharp", "#websiteGrid");
    assert.ok(compact.dx < 1 && compact.dy < 1, "compact logo is centred");
    await page.click("#densityToggle");
    console.log("logos are centred and consistently sized in favourites, library and compact cards");

    // Cached results are reused, so a reload does not probe the websites again.
    for (const site of [sharp, small, bare]) site.requests.length = 0;
    await page.reload();
    await waitForLogo(page, "sharp", sharp.origin + "/apple-touch-icon.png");
    await page.waitForTimeout(300);
    assert.deepEqual(sharp.requests, ["/apple-touch-icon.png"]);
    assert.deepEqual(bare.requests, []);

    // A logo that disappears falls back immediately and is looked up again.
    sharp.broken = true;
    sharp.requests.length = 0;
    await page.reload();
    await page.waitForFunction(() =>
      document
        .querySelector('#websiteGrid [data-site-id="sharp"] .card-art')
        ?.classList.contains("logo-missing"),
    );
    await page.waitForTimeout(500);
    assert.ok(
      sharp.requests.filter((request) => request === "/apple-touch-icon.png").length >= 2,
      "looked up again",
    );
    assert.equal(
      (await read(page, LOGOS))[sharp.origin].src,
      sharp.origin + "/apple-touch-icon.png",
      "an unreachable logo is kept for a later retry",
    );
    sharp.broken = false;
    console.log("cached lookups, broken images and unreachable websites are handled");

    // Find logos lists the website's icons with their sizes. Picking one makes it the custom logo.
    await openMenu(page, "small", "edit");
    assert.equal(await page.locator('input[name="logoMode"]:checked').getAttribute("value"), "auto");
    await page.click("#findLogosButton");
    const candidate = page.locator(".logo-candidate");
    await candidate.first().waitFor();
    assert.equal(await candidate.count(), 1);
    assert.match(await candidate.textContent(), /32×32.*favicon\.ico/);
    await candidate.click();
    assert.equal(await page.locator('input[name="logoMode"]:checked').getAttribute("value"), "custom");
    assert.equal(await page.inputValue("#siteImage"), small.origin + "/favicon.ico");
    await save(page);
    let stored = (await read(page)).find((site) => site.id === "small");
    assert.equal(stored.logo, small.origin + "/favicon.ico");
    assert.equal(stored.logoKind, "plate");

    // Uploading an image replaces the logo with a local copy.
    await openMenu(page, "small", "edit");
    assert.equal(await page.locator('input[name="logoMode"]:checked').getAttribute("value"), "custom");
    await page.setInputFiles("#siteImageFile", path.join(root, "webdeck-transparent-touch.png"));
    await page.waitForFunction(() =>
      document.querySelector("#logoPreview .site-logo")?.src.startsWith("data:"),
    );
    await save(page);
    stored = (await read(page)).find((site) => site.id === "small");
    assert.match(stored.logo, /^idb:/);
    assert.equal(stored.logoKind, "plate");
    assert.match(await logo(page, "small").getAttribute("src"), /^data:image\/png/);

    // A broken custom logo falls back to the built-in illustration.
    await openMenu(page, "github", "edit");
    await page.fill("#siteImage", bare.origin + "/missing-logo.png");
    assert.equal(await page.locator('input[name="logoMode"]:checked').getAttribute("value"), "custom");
    await save(page);
    stored = (await read(page)).find((site) => site.id === "github");
    assert.equal(stored.logo, bare.origin + "/missing-logo.png");
    assert.equal(stored.image, "icons/github.svg");
    await page.waitForFunction(() =>
      document
        .querySelector('#websiteGrid [data-site-id="github"] .site-logo')
        ?.src.endsWith("icons/github.svg"),
    );

    // Generic icon turns off the website logo for one card.
    await openMenu(page, "sharp", "edit");
    await page.locator('.logo-modes label:has(input[value="generic"])').click();
    await save(page);
    assert.equal((await read(page)).find((site) => site.id === "sharp").logo, "none");
    assert.match(await art(page, "sharp").getAttribute("class"), /logo-missing/);

    // Website logo again restores automatic lookup.
    await openMenu(page, "sharp", "edit");
    await page.locator('.logo-modes label:has(input[value="auto"])').click();
    await save(page);
    assert.equal((await read(page)).find((site) => site.id === "sharp").logo, undefined);
    await waitForLogo(page, "sharp", sharp.origin + "/apple-touch-icon.png");

    // New websites get a logo as soon as they are added.
    await page.click("#addSiteButton");
    await page.fill("#siteName", "Fresh");
    await page.fill("#siteUrl", sharp.origin + "/fresh");
    await page.fill("#siteCategory", "Testing");
    await page.locator("#siteUrl").dispatchEvent("change");
    await page.waitForFunction(() => document.querySelector("#logoPreview .site-logo")?.naturalWidth > 0);
    assert.match(await page.textContent("#logoStatus"), /Using the logo from 127\.0\.0\.1/);
    await save(page);
    const fresh = (await read(page)).at(-1);
    assert.equal(fresh.logo, undefined);
    await waitForLogo(page, fresh.id, sharp.origin + "/apple-touch-icon.png");
    console.log("custom, uploaded, broken, generic and automatic logos can be chosen per card");

    // Backups keep logo choices and reject unsafe logo addresses.
    await page.click("#libraryToolsButton");
    const download = page.waitForEvent("download");
    await page.click("#exportLibraryButton");
    const backup = JSON.parse(fs.readFileSync(await (await download).path()));
    assert.equal(
      backup.websites.find((site) => site.id === "github").logo,
      bare.origin + "/missing-logo.png",
    );
    assert.equal(backup.preferences.websiteLogos, true);
    await page.setInputFiles("#importLibraryInput", {
      name: "backup.json",
      mimeType: "application/json",
      buffer: Buffer.from(
        JSON.stringify([{ name: "Bad", url: "https://example.com/", logo: "javascript:alert(1)" }]),
      ),
    });
    await page.locator("#toolsDialog #toast").filter({ hasText: "http" }).waitFor();

    // Turning website logos off shows only the built-in icons and contacts no website.
    await page.locator("#websiteLogosToggle").uncheck();
    await page.click("#toolsClose");
    assert.equal(await logo(page, "sharp").count(), 0);
    assert.equal((await read(page, PREFERENCES)).websiteLogos, false);
    await page.evaluate((key) => localStorage.removeItem(key), LOGOS);
    for (const site of [sharp, small, bare]) site.requests.length = 0;
    await page.reload();
    await waitForLogo(page, "github", app.origin + "/webdeck/icons/github.svg");
    assert.deepEqual(sharp.requests, []);
    assert.deepEqual(bare.requests, ["/missing-logo.png"]);
    assert.match(await logo(page, "github").getAttribute("src"), /icons\/github\.svg$/);
    console.log("backups, unsafe imports and the website logo switch passed");

    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    await Promise.all([sharp, small, bare].map((site) => site.stop()));
  }
}

// The offline cache keeps the app and its logos available when the network is gone.
async function checkOffline(browser) {
  const app = await serveApp();
  const site = await serveSite({ "/apple-touch-icon.png": sharpIcon });
  const seed = [{ id: "cached", name: "Cached", url: site.origin + "/", category: "Testing" }];
  const { context, page, errors, external } = await newPage(browser, seed);
  try {
    const src = site.origin + "/apple-touch-icon.png";
    await page.goto(app.origin + "/webdeck/");
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload();
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await waitForLogo(page, "cached", src);
    await page.waitForFunction(
      async (url) => !!(await (await caches.open("webdeck-images-v1")).match(url)),
      src,
    );

    await site.stop();
    await page.reload();
    await waitForLogo(page, "cached", src);
    console.log("a cached logo stays visible when its website is unavailable");

    await app.stop();
    await page.reload();
    await waitForLogo(page, "cached", src);
    assert.equal(await page.locator("#websiteGrid article").count(), 1);
    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
    console.log("the library and its logos load offline");
  } finally {
    await context.close();
    await Promise.all([app.stop(), site.stop()].map((done) => done.catch(() => {})));
  }
}

(async () => {
  const app = await serveApp();
  try {
    if (process.env.ENGINE && !["chromium", "firefox", "webkit"].includes(process.env.ENGINE))
      throw new Error("Unknown browser");
    for (const engine of process.env.ENGINE ? [chromium, firefox, webkit] : [chromium, firefox]) {
      if (process.env.ENGINE && process.env.ENGINE !== engine.name()) continue;
      const browser = await engine.launch(engine === chromium ? { channel: "chromium" } : {});
      try {
        console.log(engine.name(), browser.version(), "logos");
        await checkLogos(browser, app);
        await checkOffline(browser);
      } finally {
        await browser.close();
      }
    }
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await app.stop();
  }
})();
