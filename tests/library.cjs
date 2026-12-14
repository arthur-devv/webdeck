const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { chromium, firefox, webkit } = require("playwright");

const root = path.resolve(process.env.WEBDECK_ROOT || ".");
const key = "webdeck-library-v3";
const types = {
  html: "text/html",
  js: "text/javascript",
  css: "text/css",
  png: "image/png",
  svg: "image/svg+xml",
  woff2: "font/woff2",
  webmanifest: "application/manifest+json",
};
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;
  const name = pathname.replace(/^\/webdeck\//, "") || "index.html";
  if (!pathname.startsWith("/webdeck/") || !/^[\w.-]+(\/[\w.-]+)?$/.test(name) || name.includes("..")) {
    res.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(root, name), (err, body) => {
    if (err) return res.writeHead(404).end();
    res.setHeader("Content-Type", types[name.split(".").pop()] || "application/octet-stream");
    res.end(body);
  });
});

async function check(engine, base) {
  const browser = await engine.launch(engine === chromium ? { channel: "chromium" } : {});
  try {
    console.log(engine.name(), browser.version());
    // Service workers are covered in logos.cjs. Blocking them here keeps routing deterministic.
    const p = await browser.newPage({
      viewport: { width: 1440, height: 940 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (!r.ok()) errors.push(r.url());
    });
    await p.context().route("**/*", (route) => {
      const url = route.request().url();
      if (url.startsWith(base)) return route.continue();
      if (url === "https://example.com/") return route.fulfill({ body: "Example" });
      // Website logo lookups are exercised in logos.cjs. Here they stay offline,
      // so the starter cards keep their built-in illustrations.
      if (route.request().resourceType() === "image") return route.abort();
      errors.push(url);
      return route.abort();
    });
    const grid = p.locator("#websiteGrid article");
    const first = grid.first();
    const read = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
    const click = (selector) => p.locator(selector).click();
    const menu = async (action) => {
      await first.hover();
      await first.locator(".card-menu-button").click();
      await click('[data-action="' + action + '"]');
    };
    await p.goto(base);
    assert.equal(await grid.count(), 17);
    await p.evaluate(async () => {
      for (const image of document.images) {
        image.loading = "eager";
        await image.decode();
      }
      await document.fonts.load("700 16px Manrope");
    });
    assert.equal(await p.locator("#favoritesGrid .card-drag").count(), 0);
    assert.equal(await p.locator("#favoritesGrid article").count(), 4);
    const manifest = await p.request.get(await p.locator("link[rel=manifest]").evaluate((el) => el.href));
    const data = await manifest.json();
    assert.equal(new URL(data.start_url, base).href, base);
    assert.equal(new URL(data.scope, base).href, base);
    assert.equal(data.display, "browser");
    for (const icon of data.icons) assert.ok((await p.request.get(base + icon.src)).ok());
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(550);
    if (process.env.SCREENSHOTS && engine === chromium) {
      await p.screenshot({ path: "docs/images/webdeck-library.png" });
      await click("#libraryToolsButton");
      await p.locator("#toolsDialog").screenshot({ path: "docs/images/webdeck-library-tools.png" });
      await p.keyboard.press("Escape");
    }
    const star = (id) => click(`#websiteGrid [data-site-id="${id}"] .card-star`);
    const pins = () => p.locator("#favoritesGrid article").evaluateAll((cards) => cards.map((card) => card.dataset.siteId));
    const starterPins = await pins();
    await star("anilist");
    await star("letterboxd");
    assert.deepEqual(await pins(), ["chatgpt", "letterboxd", "anilist", "youtube", "spotify"]);
    await click("[data-category=Favourites]");
    assert.equal(await grid.count(), 6);
    await click("[data-category=All]");
    await star("letterboxd");
    assert.deepEqual(await pins(), ["chatgpt", "anilist", "youtube", "spotify", "github"]);
    await star("anilist");
    assert.deepEqual(await pins(), starterPins);
    console.log("five pinned cards, all favourites and promotion in library order passed");

    const originalLibrary = await p.evaluate((k) => localStorage.getItem(k), key);
    for (const [count, expected] of [
      [0, "0 websites"],
      [1, "1 website"],
      [2, "2 websites"],
    ]) {
      const cards = Array.from({ length: count }, (_, index) => ({
        id: `synthetic-${count}-${index}`,
        name: `Synthetic ${index + 1}`,
        category: "Testing",
        url: `https://example.com/${index + 1}`,
      }));
      await p.evaluate(
        ([storageKey, sites]) => localStorage.setItem(storageKey, JSON.stringify(sites)),
        [key, cards],
      );
      await p.reload();
      assert.equal(await p.locator("#libraryCount").textContent(), expected);
      assert.equal(await p.locator("#resultCount").textContent(), expected);
      assert.equal(await grid.count(), count);
      assert.equal(await p.locator("#searchInput").inputValue(), "");
      assert.equal(await p.locator('[data-category="All"]').getAttribute("aria-pressed"), "true");
    }
    await p.evaluate(
      ([storageKey, original]) =>
        original === null
          ? localStorage.removeItem(storageKey)
          : localStorage.setItem(storageKey, original),
      [key, originalLibrary],
    );
    await p.reload();
    assert.equal(await grid.count(), 17);
    console.log("zero, one and two library counts use correct singular and plural labels");

    for (const [query, name] of [["vscode", "VS Code Web"], ["  MAIL.GOOGLE  ", "Gmail"]]) {
      await p.fill("#searchInput", query);
      assert.equal(await grid.count(), 1);
      assert.equal(await first.locator("h3").textContent(), name);
    }
    await click("#clearSearch");
    await click("[data-category=Tracking]");
    await p.fill("#searchInput", "mail.google");
    assert.equal(await grid.count(), 0);
    await p.fill("#searchInput", "");
    await p.keyboard.press("Escape");
    assert.equal(await grid.count(), 3);
    await p.keyboard.press("/");
    await p.keyboard.type("anime");
    assert.equal(await first.locator("h3").textContent(), "AniList");
    await p.fill("#searchInput", "no such card");
    await click("#clearFilters");
    await p.selectOption("#sortSelect", "name");
    assert.equal(await first.locator("h3").textContent(), "AniList");
    await p.selectOption("#sortSelect", "category");
    assert.equal(await first.locator(".card-category").textContent(), "Creative");
    await p.selectOption("#sortSelect", "favorites");
    assert.ok(await first.locator(".card-star.active").count());

    const preferencesKey = "webdeck-view-preferences-v1";
    const originalRecentLibrary = await p.evaluate((k) => localStorage.getItem(k), key);
    const originalRecentPreferences = await p.evaluate((k) => localStorage.getItem(k), preferencesKey);
    const recentFixture = [
      { id: "opened-old", name: "Older", category: "Testing", url: "https://example.com/", openedAt: 100 },
      { id: "opened-new", name: "Newer", category: "Testing", url: "https://example.com/", openedAt: 200 },
      { id: "never-b", name: "Never B", category: "Testing", url: "https://example.com/", openedAt: 0 },
      { id: "never-a", name: "Never A", category: "Testing", url: "https://example.com/", openedAt: 0 },
    ];
    await p.evaluate(
      ([libraryKey, viewKey, sites]) => {
        localStorage.setItem(libraryKey, JSON.stringify(sites));
        localStorage.setItem(viewKey, JSON.stringify({ sortMode: "library", compactView: false, websiteLogos: false }));
      },
      [key, preferencesKey, recentFixture],
    );
    await p.reload();
    const orderedIds = () => p.locator("#websiteGrid article").evaluateAll((cards) => cards.map((card) => card.dataset.siteId));
    assert.equal(await p.inputValue("#sortSelect"), "library");
    await p.selectOption("#sortSelect", "recent");
    await p.reload();
    assert.equal(await p.inputValue("#sortSelect"), "recent");
    assert.deepEqual(await orderedIds(), ["opened-new", "opened-old", "never-a", "never-b"]);
    assert.equal(await p.locator("#websiteGrid .card-drag").count(), 0);

    const openedTabPromise = p.context().waitForEvent("page", { timeout: 6000 });
    await p.locator('#websiteGrid article[data-site-id="never-a"] .card-open-link').click();
    const openedTab = await openedTabPromise;
    await openedTab.waitForURL("https://example.com/");
    await openedTab.close();
    await p.waitForFunction(() => document.querySelector("#websiteGrid article")?.dataset.siteId === "never-a");
    assert.deepEqual(await orderedIds(), ["never-a", "opened-new", "opened-old", "never-b"]);
    assert.ok((await read()).find((site) => site.id === "never-a").openedAt > 0);

    await click("#libraryToolsButton");
    const recentDownloadPromise = p.waitForEvent("download");
    await click("#exportLibraryButton");
    const recentDownload = await recentDownloadPromise;
    const recentBackup = JSON.parse(fs.readFileSync(await recentDownload.path(), "utf8"));
    assert.equal(recentBackup.preferences.sortMode, "recent");
    await click("#toolsClose");
    await p.selectOption("#sortSelect", "name");
    await click("#libraryToolsButton");
    await p.setInputFiles("#importLibraryInput", {
      name: "recent-backup.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(recentBackup)),
    });
    await p.waitForSelector("#toolsDialog", { state: "hidden" });
    assert.equal(await p.inputValue("#sortSelect"), "recent");
    await p.reload();
    assert.equal(await p.inputValue("#sortSelect"), "recent");
    assert.deepEqual(await orderedIds(), ["never-a", "opened-new", "opened-old", "never-b"]);

    await p.evaluate(
      ([libraryKey, viewKey, library, preferences]) => {
        library === null ? localStorage.removeItem(libraryKey) : localStorage.setItem(libraryKey, library);
        preferences === null ? localStorage.removeItem(viewKey) : localStorage.setItem(viewKey, preferences);
      },
      [key, preferencesKey, originalRecentLibrary, originalRecentPreferences],
    );
    await p.reload();
    console.log("recently opened sorting, launch reordering and preference backup round-trip passed");

    await click("#densityToggle");
    await p.reload();
    assert.equal(await p.inputValue("#sortSelect"), "favorites");
    assert.equal(await p.getAttribute("#densityToggle", "aria-pressed"), "true");
    await p.selectOption("#sortSelect", "library");
    await first.locator(".card-drag").press("ArrowRight");
    assert.equal((await read())[0].id, "letterboxd");
    await first.hover();
    const target = await grid.nth(1).boundingBox();
    await first
      .locator(".card-drag")
      .dragTo(grid.nth(1), { targetPosition: { x: target.width * 0.75, y: target.height * 0.55 } });
    assert.equal((await read())[0].id, "chatgpt");
    console.log("starter library, manifest, search, sorting, density and reordering passed");
    await click("#addSiteButton");
    await p.fill("#siteName", "Example");
    await p.fill("#siteUrl", "https://example.com");
    await p.fill("#siteCategory", "Testing");
    for (const id of ["siteImageFile", "siteArtworkFile"])
      await p.setInputFiles("#" + id, path.join(root, "webdeck-transparent-32.png"));
    await click(".save-site-button");
    await click("[data-category=Testing]");
    await first.hover();
    await first.locator(".card-star").click();
    assert.equal((await read()).at(-1).favorite, true);
    await menu("edit");
    await p.fill("#siteName", "Example edited");
    await click(".save-site-button");
    await click("[data-category=Testing]");
    assert.equal(await first.locator("h3").textContent(), "Example edited");
    assert.equal(
      (await read()).at(-1).description,
      "Open Example edited from your WebDeck library.",
      "renaming a card regenerates its auto-generated description with the new name"
    );
    assert.equal(
      await first.locator(".card-description").textContent(),
      "Open Example edited from your WebDeck library."
    );
    assert.match((await read()).at(-1).artwork, /^data:image\/png/);
    for (const launch of [
      () => first.locator("a").click(),
      () => p.keyboard.press("1"),
      () => menu("open"),
    ]) {
      const popup = p.context().waitForEvent("page", { timeout: 6000 });
      await launch();
      const tab = await popup;
      await tab.waitForURL("https://example.com/");
      assert.equal(await tab.evaluate(() => window.opener), null);
      await tab.close();
    }
    assert.ok((await read()).at(-1).openedAt);
    p.once("dialog", (d) => d.accept("Moved"));
    await menu("move");
    await click("[data-category=Moved]");
    await click("#libraryToolsButton");
    const download = p.waitForEvent("download");
    await click("#exportLibraryButton");
    const backup = JSON.parse(fs.readFileSync(await (await download).path()));
    assert.equal(backup.websites.length, 18);
    await click("#toolsClose");
    p.once("dialog", (d) => d.accept());
    await menu("delete");
    assert.equal(await grid.count(), 17);
    await click("#libraryToolsButton");
    const upload = (obj) =>
      p.setInputFiles("#importLibraryInput", {
        name: "backup.json",
        mimeType: "application/json",
        buffer: Buffer.from(JSON.stringify(obj)),
      });
    await upload([{ name: "Bad", url: "javascript:void(0)" }]);
    await p.locator("#toolsDialog #toast").filter({ hasText: "http" }).waitFor();
    assert.equal((await read()).length, 17);
    backup.preferences.compactView = false;
    await upload(backup);
    await p.waitForSelector("#toolsDialog", { state: "hidden" });
    assert.equal(await grid.count(), 18);
    assert.equal(await p.getAttribute("#densityToggle", "aria-pressed"), "false");
    await click("#libraryToolsButton");
    await upload([{ name: "URL match", url: "https://example.com/" }]);
    await p.waitForSelector("#toolsDialog", { state: "hidden" });
    assert.equal((await read()).length, 18);
    assert.equal((await read()).at(-1).name, "URL match");
    console.log("add, upload, favourite, edit, launch, move, delete, export and import passed");
    await p.setViewportSize({ width: 390, height: 844 });
    await click("#menuButton");
    await click("[data-category=Tracking]");
    assert.equal(await grid.count(), 3);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.evaluate((k) => localStorage.setItem(k, "[]"), key);
    await first.locator(".card-star").click();
    assert.deepEqual(await read(), []);
    assert.ok(await p.isVisible("#storageWarning"));
    await p.reload();
    assert.equal(await grid.count(), 0);
    const legacy = [
      { id: "claude", name: "My card", url: "https://example.com/", category: "Custom", favorite: true, description: "A custom description that must survive a rename" },
    ];
    await p.evaluate(([k, data]) => localStorage.setItem(k, JSON.stringify(data)), [key, legacy]);
    await p.reload();
    assert.equal(await first.locator("h3").textContent(), "My card");
    assert.deepEqual(await read(), legacy);
    await menu("edit");
    await p.fill("#siteName", "My renamed card");
    await click(".save-site-button");
    assert.equal(await first.locator("h3").textContent(), "My renamed card");
    assert.equal(
      (await read())[0].description,
      "A custom description that must survive a rename",
      "a custom (non-auto) description is preserved when the card is renamed"
    );
    p.once("dialog", (d) => d.accept());
    await menu("delete");
    await p.reload();
    assert.equal(await grid.count(), 0);
    await p.evaluate((k) => localStorage.setItem(k, "broken"), key);
    await p.reload();
    assert.ok(await p.isVisible("#storageWarning"));
    await first.locator(".card-star").click();
    assert.equal(await p.evaluate((k) => localStorage.getItem(k), key), "broken");
    await p.evaluate((k) => localStorage.removeItem(k), key);
    await p.reload();
    await p.evaluate(() => {
      Storage.prototype.setItem = () => {
        throw Error("full");
      };
    });
    await first.locator(".card-star").click();
    assert.equal(await p.locator("#favoritesGrid article").count(), 4);
    assert.equal(await read(), null);
    assert.deepEqual(errors, []);
    console.log("mobile navigation, empty, corrupt and quota-limited storage passed");
  } finally {
    await browser.close();
  }
}

server.listen(0, "127.0.0.1", async () => {
  try {
    if (process.env.ENGINE && !["chromium", "firefox", "webkit"].includes(process.env.ENGINE))
      throw new Error("Unknown browser");
    for (const engine of process.env.ENGINE ? [chromium, firefox, webkit] : [chromium, firefox]) {
      if (!process.env.ENGINE || process.env.ENGINE === engine.name())
        await check(engine, "http://127.0.0.1:" + server.address().port + "/webdeck/");
    }
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
