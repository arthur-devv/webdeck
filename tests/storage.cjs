// Storage tests: several tabs, unreadable cards and uploaded images.
// All traffic stays on a temporary loopback server.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { chromium, firefox, webkit } = require("playwright");

const root = path.resolve(process.env.WEBDECK_ROOT || ".");
const LIBRARY = "webdeck-library-v3";
const icon = fs.readFileSync(path.join(__dirname, "..", "webdeck-transparent-32.png"));
const inlineIcon = "data:image/png;base64," + icon.toString("base64");
const types = { html: "text/html", js: "text/javascript", css: "text/css", png: "image/png", svg: "image/svg+xml", woff2: "font/woff2", webmanifest: "application/manifest+json" };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, "http://localhost").pathname.slice(1) || "index.html";
  if (!/^[\w.-]+(\/[\w.-]+)?$/.test(name) || name.includes("..")) return res.writeHead(404).end();
  fs.readFile(path.join(root, name), (err, body) => {
    if (err) return res.writeHead(404).end();
    res.setHeader("Content-Type", types[name.split(".").pop()] || "application/octet-stream");
    res.end(body);
  });
});
const site = (id, extra = {}) => ({ id, name: id, category: "Testing", url: `https://example.com/${id}`, ...extra });

async function check(engine, base) {
  const browser = await engine.launch(engine === chromium ? { channel: "chromium" } : {});
  const errors = [];
  // A fresh profile holding the given library, shared by every tab opened in it.
  const profile = async (library, blockImages = false) => {
    const context = await browser.newContext({ reducedMotion: "reduce", serviceWorkers: "block" });
    await context.route("**/*", (route) => {
      const url = route.request().url();
      if (url.startsWith(base)) return route.continue();
      return url.startsWith("https://example.com/") ? route.fulfill({ body: "Example" }) : route.abort();
    });
    if (blockImages)
      await context.addInitScript(() => {
        IDBFactory.prototype.open = () => {
          throw new Error("blocked");
        };
      });
    const open = async () => {
      const page = await context.newPage();
      page.setDefaultTimeout(12000);
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(base);
      return page;
    };
    const page = await open();
    await page.evaluate(
      ([key, value]) => localStorage.setItem(key, value),
      [LIBRARY, typeof library === "string" ? library : JSON.stringify(library)],
    );
    await page.reload();
    return { context, open, page };
  };
  const raw = (page) => page.evaluate((key) => localStorage.getItem(key), LIBRARY);
  const read = async (page) => JSON.parse(await raw(page));
  const card = (page, id) => page.locator(`#websiteGrid [data-site-id="${id}"]`);
  const menu = async (page, id, action) => {
    await card(page, id).hover();
    await card(page, id).locator(".card-menu-button").click();
    await page.click(`[data-action="${action}"]`);
  };
  const save = async (page) => {
    await page.click(".save-site-button");
    await page.waitForSelector("#siteDialog", { state: "hidden" });
  };
  const savedText = async (page, selector) => {
    const download = page.waitForEvent("download");
    await page.click(selector);
    return fs.readFileSync(await (await download).path(), "utf8");
  };
  const upload = (page, name, text) =>
    page.setInputFiles("#importLibraryInput", { name, mimeType: "application/json", buffer: Buffer.from(text) });
  const storedImages = (page) =>
    page.evaluate(async () => {
      const database = await openImageDatabase();
      return new Promise((resolve) => {
        database.transaction("images").objectStore("images").getAllKeys().onsuccess = (event) => resolve(event.target.result);
      });
    });

  try {
    console.log(engine.name(), browser.version(), "storage");
    {
      const { context, open, page: a } = await profile([site("one"), site("two", { category: "Other" })]);
      const b = await open();
      await b.click('[data-category="Testing"]');
      await b.fill("#searchInput", "one");
      await card(a, "one").locator(".card-star").click();
      await card(b, "one").locator(".card-star.active").waitFor();
      assert.equal(await b.inputValue("#searchInput"), "one", "the other tab keeps its search");
      assert.equal(await b.getAttribute('[data-category="Testing"]', "aria-pressed"), "true");
      // Launching a website must not stop the other tab from saving.
      const popup = context.waitForEvent("page");
      await card(a, "one").locator(".card-open-link").click();
      await (await popup).close();
      await card(b, "one").locator(".card-star").click();
      await card(a, "one").locator(".card-star:not(.active)").waitFor();
      assert.ok(await b.isHidden("#storageWarning"));
      assert.ok((await read(a))[0].openedAt > 0, "the launch time survives the other tab's change");
      await a.click("#densityToggle");
      await b.waitForFunction(() => document.body.classList.contains("compact-view"));

      // Favourites and launches elsewhere do not interrupt an edit, and are kept.
      await menu(b, "one", "edit");
      await b.fill("#siteName", "Edited in B");
      await card(a, "one").locator(".card-star").click();
      await b.locator('#websiteGrid [data-site-id="one"] .card-star.active').waitFor({ state: "attached" });
      assert.equal(await b.inputValue("#siteName"), "Edited in B");
      await save(b);
      assert.deepEqual(
        (await read(b)).map((item) => [item.name, item.favorite]),
        [["Edited in B", true], ["two", false]],
      );

      // A real conflict is explained before anything is replaced.
      await menu(b, "one", "edit");
      await b.fill("#siteName", "B again");
      a.once("dialog", (dialog) => dialog.accept("From A"));
      await card(a, "one").locator("h3", { hasText: "Edited in B" }).waitFor();
      await menu(a, "one", "move");
      await b.click(".save-site-button");
      await b.locator("#editorNotice", { hasText: "changed in another tab" }).waitFor();
      assert.equal((await read(b))[0].category, "From A");
      assert.equal((await read(b))[0].name, "Edited in B");
      assert.equal(await b.inputValue("#siteName"), "B again");
      await save(b);
      assert.equal((await read(b))[0].name, "B again");

      await menu(b, "one", "edit");
      await b.fill("#siteName", "Kept");
      await b.evaluate((key) => {
        // Same effect as a deletion in another tab whose event has not arrived yet.
        localStorage.setItem(key, JSON.stringify(JSON.parse(localStorage.getItem(key)).filter((item) => item.id !== "one")));
      }, LIBRARY);
      await b.click(".save-site-button");
      await b.locator("#editorNotice", { hasText: "deleted in another tab" }).waitFor();
      assert.equal((await read(b)).length, 1);
      await save(b);
      assert.deepEqual((await read(b)).map((item) => item.name), ["two", "Kept"]);
      // A card deleted elsewhere while its menu is open does not become a blank form.
      await card(b, "two").hover();
      await card(b, "two").locator(".card-menu-button").click();
      await b.evaluate((key) => localStorage.setItem(key, "[]"), LIBRARY);
      await b.click('[data-action="edit"]');
      await b.locator("#toast", { hasText: "two was deleted in another tab" }).waitFor();
      assert.ok(await b.isHidden("#siteDialog"));
      await context.close();
      console.log("tabs stay in sync, keep their view and explain editing conflicts");
    }
    {
      const bad = { id: "bad", name: "Broken", category: "Testing", url: "not a url" };
      const { context, page } = await profile([site("one"), bad, site("two"), site("two", { name: "Same id" })]);
      assert.equal(await page.locator("#websiteGrid article").count(), 3);
      assert.match(await page.textContent("#storageWarning"), /^1 saved website could not be read and is hidden/);
      await card(page, "one").locator(".card-star").click();
      const saved = await read(page);
      assert.equal(saved[0].favorite, true, "the rest of the library can still be changed");
      assert.deepEqual(saved.at(-1), bad, "the unreadable card is kept");
      assert.equal(new Set(saved.map((item) => item.id)).size, 4);
      await page.click("#libraryToolsButton");
      assert.deepEqual(JSON.parse(await savedText(page, "#downloadOriginalButton")), saved);
      await upload(page, "mixed.json", JSON.stringify([site("three"), bad]));
      await page.locator("#toast", { hasText: "1 website imported, 1 could not be read" }).waitFor();
      await page.click("#libraryToolsButton");
      page.once("dialog", (dialog) => dialog.accept());
      await page.click("#discardDataButton");
      await page.waitForSelector("#toolsDialog", { state: "hidden" });
      assert.equal((await read(page)).length, 4);
      await page.reload();
      assert.ok(await page.isHidden("#storageWarning"));
      await page.click("#libraryToolsButton");
      assert.ok(await page.isHidden("#recoveryTools"));
      await context.close();

      const broken = await profile('[{"id":"one","name":"cut o');
      await broken.page.click("#libraryToolsButton");
      assert.ok(await broken.page.isDisabled("#exportLibraryButton"));
      assert.equal(await savedText(broken.page, "#downloadOriginalButton"), '[{"id":"one","name":"cut o');
      broken.page.once("dialog", (dialog) => dialog.dismiss());
      await broken.page.click("#discardDataButton");
      assert.equal(await raw(broken.page), '[{"id":"one","name":"cut o');
      broken.page.once("dialog", (dialog) => dialog.accept());
      await broken.page.click("#discardDataButton");
      await broken.page.waitForSelector("#toolsDialog", { state: "hidden" });
      await card(broken.page, "github").locator(".card-star").click();
      assert.equal((await read(broken.page)).length, 17);
      await broken.context.close();
      console.log("unreadable cards are skipped, kept, downloadable and removable");
    }
    {
      const inline = [site("one", { logo: inlineIcon, artwork: inlineIcon }), site("old", { image: inlineIcon })];
      const { context, open, page } = await profile(inline);
      await page.waitForFunction((key) => !localStorage.getItem(key).includes("data:"), LIBRARY);
      const [first, old] = await read(page);
      assert.match(first.logo, /^idb:/);
      assert.equal(first.artwork, first.logo, "identical images are stored once");
      assert.match(old.image, /^idb:/);
      await page.reload();
      assert.equal(await card(page, "one").locator(".card-artwork").getAttribute("src"), inlineIcon);
      assert.equal(await card(page, "old").locator(".logo-legacy").getAttribute("src"), inlineIcon);

      // An image uploaded in one tab appears in another.
      const other = await open();
      await menu(page, "old", "edit");
      await page.setInputFiles("#siteArtworkFile", { name: "art.png", mimeType: "image/png", buffer: icon });
      await save(page);
      await card(other, "old").locator(".card-artwork").waitFor();
      assert.equal(await card(other, "old").locator(".card-artwork").getAttribute("src"), inlineIcon);
      await other.close();

      // Backups carry the images and restore them in a different browser.
      await page.click("#libraryToolsButton");
      const backup = await savedText(page, "#exportLibraryButton");
      assert.ok(!backup.includes("idb:"));
      const fresh = await profile([]);
      await fresh.page.click("#libraryToolsButton");
      await upload(fresh.page, "backup.json", backup);
      await fresh.page.waitForSelector("#toolsDialog", { state: "hidden" });
      assert.ok(!(await raw(fresh.page)).includes("data:"));
      await fresh.page.reload();
      assert.equal(await card(fresh.page, "one").locator(".logo-tile, .logo-plate, .logo-free").getAttribute("src"), inlineIcon);
      // A reference without its image is dropped rather than shown as broken.
      await fresh.page.click("#libraryToolsButton");
      await upload(fresh.page, "raw.json", JSON.stringify([site("lost", { logo: "idb:missing", artwork: "idb:missing" })]));
      await fresh.page.waitForSelector("#toolsDialog", { state: "hidden" });
      const lost = (await read(fresh.page)).at(-1);
      assert.deepEqual([lost.logo, lost.artwork], [undefined, ""]);
      await fresh.context.close();

      // Unused images are cleaned up, but not while another tab may be saving them.
      await page.evaluate(async () => {
        await imageTransaction("readwrite", (store) => {
          store.put({ data: "data:image/png;base64,AA==", savedAt: 0 }, "idb:unused-old");
          store.put({ data: "data:image/png;base64,AA==", savedAt: Date.now() }, "idb:unused-new");
        });
        await removeUnusedImages();
      });
      const keys = await storedImages(page);
      assert.ok(!keys.includes("idb:unused-old") && keys.includes("idb:unused-new") && keys.includes(first.logo));
      await context.close();

      // A backup says so when an image is missing from it.
      const partial = await profile([site("gone", { artwork: "idb:gone" })]);
      await partial.page.click("#libraryToolsButton");
      assert.equal(JSON.parse(await savedText(partial.page, "#exportLibraryButton")).websites.length, 1);
      await partial.page.locator("#toast", { hasText: "without 1 uploaded image" }).waitFor();
      assert.equal((await read(partial.page))[0].artwork, "idb:gone", "the saved card keeps its reference");
      await partial.context.close();

      const blocked = await profile(inline, true);
      assert.equal(await card(blocked.page, "one").locator(".card-artwork").getAttribute("src"), inlineIcon);
      await menu(blocked.page, "one", "edit");
      await blocked.page.fill("#siteName", "Still saves");
      await save(blocked.page);
      assert.deepEqual([(await read(blocked.page))[0].name, (await read(blocked.page))[0].logo], ["Still saves", inlineIcon]);
      await blocked.context.close();
      console.log("uploads move to IndexedDB, sync, back up, clean up and fall back when it is blocked");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

server.listen(0, "127.0.0.1", async () => {
  try {
    if (process.env.ENGINE && !["chromium", "firefox", "webkit"].includes(process.env.ENGINE))
      throw new Error("Unknown browser");
    for (const engine of [chromium, firefox, webkit])
      if (process.env.ENGINE ? process.env.ENGINE === engine.name() : engine !== webkit)
        await check(engine, "http://127.0.0.1:" + server.address().port + "/");
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
