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
  // A background tab can start navigating before Playwright can intercept it.
  if (pathname === "/webdeck/example.html") return res.end("Example");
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

async function checkTouchReorder(browser, base) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: browser.browserType().name() !== "firefox",
    hasTouch: true,
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  try {
    await context.route("**/*", (route) =>
      route.request().url().startsWith(base) ? route.continue() : route.abort(),
    );
    const p = await context.newPage();
    p.setDefaultTimeout(12000);
    const order = () => p.locator("#websiteGrid h3").allTextContents();
    const filter = async () => {
      await p.tap("#menuButton");
      await p.tap('[data-category="Testing"]');
    };
    const seed = [
      { id: "touch-a", name: "A", category: "Testing", url: "https://example.com/a" },
      { id: "touch-c", name: "C", category: "Other", url: "https://example.com/c" },
      { id: "touch-b", name: "B", category: "Testing", url: "https://example.com/b" },
    ];
    await p.goto(base);
    await p.evaluate(([k, sites]) => localStorage.setItem(k, JSON.stringify(sites)), [key, seed]);
    await p.reload();
    await filter();
    const card = p.locator('#websiteGrid [data-site-id="touch-b"]');
    const opener = card.locator(".card-menu-button");
    const menu = p.locator("#cardMenu");
    const earlier = menu.locator('[data-action="move-earlier"]');
    const later = menu.locator('[data-action="move-later"]');
    const focused = (item) => item.evaluate((el) => el === document.activeElement);
    await opener.tap();
    assert.ok(await earlier.isVisible(), "no drag handle is needed on a phone");
    assert.ok(await later.isDisabled(), "last visible card cannot move later");
    await earlier.tap();
    assert.deepEqual(await order(), ["B", "A"]);
    await card.locator(".card-menu-button:focus").waitFor();
    await p.reload();
    assert.deepEqual(await order(), ["B", "C", "A"], "the change persists, the hidden card stays put");
    await filter();
    await opener.tap();
    assert.ok(await earlier.isDisabled(), "first visible card cannot move earlier");
    await p.keyboard.press("End");
    await p.keyboard.press("ArrowUp");
    assert.ok(await focused(later));
    await p.keyboard.press("ArrowUp");
    assert.ok(await focused(menu.locator('[data-action="move"]')), "arrows skip the disabled move");
    await later.tap();
    assert.deepEqual(await order(), ["A", "B"]);
    await card.locator(".card-menu-button:focus").waitFor();

    await p.reload(); // The pinned row appears in the unfiltered library.
    await card.locator(".card-star").tap();
    await p.locator('#favoritesGrid [data-site-id="touch-b"] .card-menu-button').tap();
    assert.ok(await menu.isVisible());
    assert.ok((await earlier.isHidden()) && (await later.isHidden()), "the pinned row cannot be rearranged");
    await p.keyboard.press("Escape");
    await opener.tap();
    assert.ok(await earlier.isVisible(), "a favourite can still move in the main grid");
    await earlier.tap();
    await card.locator(".card-menu-button:focus").waitFor();

    await p.evaluate(() => localStorage.setItem("webdeck-view-preferences-v1", JSON.stringify({ sortMode: "name" })));
    await p.reload();
    await opener.tap();
    assert.ok(await menu.isVisible());
    assert.ok((await earlier.isHidden()) && (await later.isHidden()), "other sort modes cannot be rearranged");
    console.log("touch menu reordering, filtered bounds, persistence and focus passed");
  } finally {
    await context.close();
  }
}

// Adding, finding and restoring websites, each in a clean profile.
async function checkBasics(browser, base) {
  const context = await browser.newContext({ reducedMotion: "reduce", serviceWorkers: "block" });
  try {
    await context.route("**/*", (route) => {
      const url = route.request().url();
      if (url.startsWith(base)) return route.continue();
      return url.startsWith("https://example.com/") ? route.fulfill({ body: "Example" }) : route.abort();
    });
    const p = await context.newPage();
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const read = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
    const names = () => p.locator("#websiteGrid h3").allTextContents();
    const seed = async (sites) => {
      await p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [key, sites]);
      await p.reload();
    };
    const site = (name, extra = {}) => ({ id: name, name, category: "Testing", url: `https://example.com/${name}`, ...extra });
    await p.goto(base);

    // The count covers every favourite, not only the five cards on show.
    await seed(Array.from({ length: 7 }, (_, i) => site(`fav${i}`, { favorite: true })));
    assert.equal(await p.locator("#favoritesGrid article").count(), 5);
    assert.equal(await p.textContent("#favoritesCount"), "5 of 7 favourites");
    await p.locator("#websiteGrid .card-star").first().click();
    await p.locator("#websiteGrid .card-star").nth(1).click();
    assert.equal(await p.textContent("#favoritesCount"), "5 pinned");

    // Search describes the category it looked in and offers the rest.
    await seed([site("alpha"), site("beta", { category: "Other" }), site("alphabet", { category: "Other" })]);
    await p.click('[data-category="Other"]');
    await p.fill("#searchInput", "alpha");
    assert.equal(await p.textContent("#librarySubtitle"), "1 match in Other, 1 more elsewhere.");
    await p.click('[data-category="Testing"]');
    await p.fill("#searchInput", "beta");
    assert.equal(await p.textContent("#emptyText"), "1 website matches outside Testing.");
    await p.click("#clearFilters");
    assert.equal(await p.inputValue("#searchInput"), "beta");
    assert.deepEqual(await names(), ["beta"]);
    assert.equal(await p.textContent("#librarySubtitle"), "1 match across your library.");

    // Enter opens the first result and nothing when there is none.
    const popup = context.waitForEvent("page");
    await p.press("#searchInput", "Enter");
    const tab = await popup;
    await tab.waitForURL("https://example.com/beta");
    await tab.close();
    await p.fill("#searchInput", "nothing like this");
    await p.press("#searchInput", "Enter");
    await p.fill("#searchInput", "");
    await p.press("#searchInput", "Enter");
    await p.waitForTimeout(200);
    assert.equal(context.pages().length, 1);
    console.log("favourite counts, category search messages and Enter to open passed");

    // Deleting is immediate and can be undone with the button or the keyboard.
    const remove = async (id) => {
      const card = p.locator(`#websiteGrid [data-site-id="${id}"]`);
      await card.hover();
      await card.locator(".card-menu-button").click();
      await p.click("[data-action=delete]");
    };
    const before = await read();
    await remove("beta");
    assert.deepEqual(await names(), ["alpha", "alphabet"]);
    await p.click("#toast button");
    await p.locator("#toast", { hasText: "beta restored" }).waitFor();
    assert.deepEqual(await names(), ["alpha", "beta", "alphabet"]);
    assert.deepEqual((await read()).map((item) => item.url), before.map((item) => item.url));
    await remove("alpha");
    await remove("alphabet");
    await p.keyboard.press("Control+z");
    await p.locator("#toast", { hasText: "alphabet restored" }).waitFor();
    await p.keyboard.press("Control+z");
    await p.locator("#toast", { hasText: "alpha restored" }).waitFor();
    assert.deepEqual(await names(), ["alpha", "beta", "alphabet"]);
    // Undo keeps an image reference even when the image itself could not be read.
    await seed([site("pictured", { artwork: "idb:unread" })]);
    await remove("pictured");
    await p.click("#toast button");
    await p.locator("#toast", { hasText: "pictured restored" }).waitFor();
    assert.equal((await read())[0].artwork, "idb:unread");
    await seed(before);
    console.log("undo after delete passed");

    // Addresses, descriptions and duplicates in the editor.
    const fill = async (name, url, description = "") => {
      await p.click("#addSiteButton");
      await p.fill("#siteName", name);
      await p.fill("#siteUrl", url);
      await p.fill("#siteDescription", description);
      await p.click(".save-site-button");
    };
    for (const [typed, saved] of [
      ["example.com", "https://example.com/"],
      ["www.example.com/path", "https://www.example.com/path"],
      ["http://example.com/plain", "http://example.com/plain"],
      ["localhost:8000", "http://localhost:8000/"],
      ["nas.example.com:5001/app", "https://nas.example.com:5001/app"],
    ]) {
      await fill("Typed", typed);
      await p.waitForSelector("#siteDialog", { state: "hidden" });
      assert.equal((await read()).at(-1).url, saved);
    }
    const count = (await read()).length;
    for (const typed of ["javascript:alert(1)", "https://user:pass@example.com", "user@example.com", "mailto:a@example.com", "word"]) {
      await fill("Refused", typed);
      await p.locator("#siteDialog #toast", { hasText: "Enter an http or https website address" }).waitFor();
      await p.click("#cancelSiteButton");
    }
    assert.equal((await read()).length, count);

    const answer = async (accept) => {
      const asked = p.waitForEvent("dialog");
      const filled = fill("Twice", "example.com");
      const question = await asked;
      assert.match(question.message(), /already in your library/);
      await (accept ? question.accept() : question.dismiss());
      await filled;
    };
    await answer(false);
    assert.ok(await p.isVisible("#siteDialog"), "declining keeps what was typed");
    await p.click("#cancelSiteButton");
    assert.equal((await read()).length, count);
    await answer(true);
    await p.waitForSelector("#siteDialog", { state: "hidden" });
    assert.equal((await read()).length, count + 1);

    await fill("Described", "example.com/described", "Ferry timetable");
    await p.waitForSelector("#siteDialog", { state: "hidden" });
    await p.fill("#searchInput", "ferry");
    assert.deepEqual(await names(), ["Described"]);
    const edit = async () => {
      await p.locator("#websiteGrid article").first().hover();
      await p.locator("#websiteGrid .card-menu-button").first().click();
      await p.click("[data-action=edit]");
    };
    await edit();
    assert.equal(await p.inputValue("#siteDescription"), "Ferry timetable");
    await p.fill("#siteDescription", "");
    await p.click(".save-site-button"); // editing never asks about duplicates
    await p.waitForSelector("#siteDialog", { state: "hidden" });
    assert.equal((await read()).at(-1).description, "Open Described from your WebDeck library.");
    await p.fill("#searchInput", "described");
    await edit();
    assert.equal(await p.inputValue("#siteDescription"), "", "the automatic text is not offered for editing");
    await p.click("#cancelSiteButton");
    console.log("short addresses, duplicate warnings and descriptions passed");

    // Bookmarks: nested folders, a description between a folder and its list,
    // repeats, bookmarklets and markup in names.
    await seed([site("kept", { category: "Music" })]);
    const bookmarks = `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8"><TITLE>Bookmarks</TITLE><H1>Bookmarks</H1>
<DL><p>
  <DT><H3 PERSONAL_TOOLBAR_FOLDER="true">Bookmarks bar</H3>
  <DL><p>
    <DT><A HREF="https://example.com/bar">Bar</A>
    <DT><H3>music</H3>
    <DL><p>
      <DT><A HREF="https://example.com/song">Song &amp; dance</A>
      <DT><A HREF="https://example.com/kept">Already saved</A>
      <DT><A HREF="javascript:alert(1)">Bookmarklet</A>
    </DL><p>
    <DT><A HREF="https://example.com/after">After the folder</A>
  </DL><p>
  <DT><H3>Recipes</H3><DD>Things to cook
  <DL><p>
    <DT><A HREF="https://example.com/soup">&lt;img src=x onerror=window.hacked=1&gt;</A><DD>Tasty
    <DT><A HREF="https://example.com/bar">Repeated</A>
  </DL><p>
  <DT><H3>All</H3>
  <DL><p><DT><A HREF="https://example.com/reserved">Reserved</A></DL><p>
  <DT><A HREF="https://example.com/loose"></A>
</DL><p>`;
    const choose = async (text) => {
      await p.click("#libraryToolsButton");
      await p.setInputFiles("#importBookmarksInput", { name: "bookmarks.html", mimeType: "text/html", buffer: Buffer.from(text) });
    };
    await choose(bookmarks);
    await p.waitForSelector("#bookmarksDialog[open]");
    assert.deepEqual(
      (await p.locator("#bookmarkFolders label").allTextContents()).map((text) => text.trim()),
      ["Bookmarks bar2", "Music1", "Recipes1", "Bookmarks2"],
    );
    assert.match(await p.textContent("#bookmarksIntro"), /2 already saved or repeated bookmarks are left out/);
    await p.uncheck("#allBookmarks");
    assert.ok(await p.isDisabled("#addBookmarksButton"));
    await p.check("#allBookmarks");
    await p.locator("#bookmarkFolders label", { hasText: "Bookmarks bar" }).locator("input").uncheck();
    assert.equal(await p.textContent("#addBookmarksButton"), "Add 4 websites");
    await p.click("#addBookmarksButton");
    assert.deepEqual(
      (await read()).map((item) => [item.name, item.category]),
      [
        ["kept", "Music"],
        ["Song & dance", "Music"],
        ["<img src=x onerror=window.hacked=1>", "Recipes"],
        ["Reserved", "Bookmarks"],
        ["example.com", "Bookmarks"],
      ],
    );
    assert.equal(await p.evaluate(() => window.hacked), undefined);
    await p.click("#toast button");
    await p.locator("#toast", { hasText: "4 websites removed" }).waitFor();
    assert.deepEqual(await names(), ["kept"]);
    await choose("<p>Not bookmarks</p>");
    await p.locator("#toolsDialog #toast", { hasText: "No bookmarks found" }).waitFor();
    assert.deepEqual(errors, []);
    console.log("bookmark import, folder choice and undo passed");
  } finally {
    await context.close();
  }
}

// The greeting follows the time of day in a tab left open, using a fake clock.
async function checkGreeting(browser, base) {
  const context = await browser.newContext({ reducedMotion: "reduce", serviceWorkers: "block" });
  try {
    await context.route("**/*", (route) =>
      route.request().url().startsWith(base) ? route.continue() : route.abort()
    );
    const p = await context.newPage();
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.clock.install({ time: new Date("2026-01-01T09:00:00") });
    await p.goto(base);
    assert.equal(await p.textContent("#greeting"), "Good morning.");
    // Returning to the tab after 18:00 shows the evening greeting.
    await p.clock.setSystemTime(new Date("2026-01-01T20:00:00"));
    await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    assert.equal(await p.textContent("#greeting"), "Good evening.");
    // Refreshing again at the same time of day does not rewrite the heading.
    const rewrites = await p.evaluate(async () => {
      let count = 0;
      const observer = new MutationObserver((records) => {
        count += records.length;
      });
      observer.observe(document.querySelector("#greeting"), { childList: true, characterData: true, subtree: true });
      document.dispatchEvent(new Event("visibilitychange"));
      await Promise.resolve();
      await Promise.resolve();
      observer.disconnect();
      return count;
    });
    assert.equal(rewrites, 0);
    // The once-a-minute timer catches the change while the tab stays visible.
    await p.clock.setSystemTime(new Date("2026-01-02T09:00:00"));
    await p.clock.fastForward("01:00");
    assert.equal(await p.textContent("#greeting"), "Good morning.");
    assert.deepEqual(errors, []);
    console.log("greeting updates with the time of day passed");
  } finally {
    await context.close();
  }
}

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
    const recentUrl = base + "example.html";
    const recentFixture = [
      { id: "opened-old", name: "Older", category: "Testing", url: recentUrl, openedAt: 100 },
      { id: "opened-new", name: "Newer", category: "Testing", url: recentUrl, openedAt: 200 },
      { id: "never-b", name: "Never B", category: "Testing", url: recentUrl, openedAt: 0 },
      { id: "never-a", name: "Never A", category: "Testing", url: recentUrl, openedAt: 0 },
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

    const cardLink = (id) => p.locator(`#websiteGrid article[data-site-id="${id}"] .card-open-link`);
    const openedAt = async (id) => (await read()).find((site) => site.id === id).openedAt;
    await cardLink("never-b").click({ button: "right" });
    assert.ok(await p.locator("#cardMenu").isVisible());
    assert.equal(await openedAt("never-b"), 0);
    assert.equal(p.context().pages().length, 1);
    await p.keyboard.press("Escape");

    // Two writes can share a timestamp, so count the saves for each launch.
    const saves = await p.evaluateHandle((libraryKey) => {
      const original = Storage.prototype.setItem;
      let count = 0;
      Storage.prototype.setItem = function (name, value) {
        if (name === libraryKey) count++;
        return original.call(this, name, value);
      };
      return { count: () => count, original };
    }, key);
    for (const [id, options] of [
      ["opened-old", { button: "middle" }],
      ["opened-new", { modifiers: ["ControlOrMeta"] }],
      ["never-a", {}],
    ]) {
      const before = await openedAt(id);
      const writes = await saves.evaluate((s) => s.count());
      const [tab] = await Promise.all([
        p.context().waitForEvent("page", { timeout: 12000 }),
        cardLink(id).click(options),
      ]);
      await tab.waitForURL(recentUrl);
      assert.equal(p.context().pages().length, 2);
      await tab.close();
      assert.ok((await openedAt(id)) > before, `expected a new openedAt for ${id}`);
      assert.equal(await saves.evaluate((s) => s.count()), writes + 1);
      await p.waitForFunction((id) => document.querySelector("#websiteGrid article")?.dataset.siteId === id, id);
    }
    await saves.evaluate((s) => {
      Storage.prototype.setItem = s.original;
    });
    await saves.dispose();
    assert.deepEqual(await orderedIds(), ["never-a", "opened-new", "opened-old", "never-b"]);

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
    await p.fill("#siteName", "Keep me");
    const nameBox = await p.locator("#siteName").boundingBox();
    await p.mouse.move(nameBox.x + 12, nameBox.y + nameBox.height / 2);
    await p.mouse.down();
    await p.mouse.move(4, nameBox.y + nameBox.height / 2);
    await p.mouse.up();
    assert.equal(await p.isVisible("#siteDialog"), true);
    assert.equal(await p.inputValue("#siteName"), "Keep me");
    await p.mouse.click(4, 4);
    assert.equal(await p.isVisible("#siteDialog"), false);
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
    assert.match((await read()).at(-1).artwork, /^idb:/);
    assert.match(await first.locator(".card-artwork").getAttribute("src"), /^data:image\/png/);
    await click("#addSiteButton");
    await p.fill("#siteName", "Large upload");
    await p.fill("#siteUrl", "https://large.example.com");
    await p.fill("#siteCategory", "Testing");
    const bigPng = await p.evaluate(async () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1350;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(canvas.width, canvas.height);
      const data = img.data;
      let seed = 123456789;
      for (let i = 0; i < data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        data[i] = seed & 255;
        data[i + 1] = (seed >>> 8) & 255;
        data[i + 2] = (seed >>> 16) & 255;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      const buf = new Uint8Array(await blob.arrayBuffer());
      let bin = "";
      for (let i = 0; i < buf.length; i += 8192) {
        bin += String.fromCharCode(...buf.subarray(i, i + 8192));
      }
      return { base64: btoa(bin), size: blob.size };
    });
    assert.ok(bigPng.size > 3.7 * 1024 * 1024, `expected > 3.7 MiB PNG, got ${bigPng.size}`);
    await p.setInputFiles("#siteArtworkFile", {
      name: "large.png",
      mimeType: "image/png",
      buffer: Buffer.from(bigPng.base64, "base64"),
    });
    await click(".save-site-button");
    await p.waitForSelector("#siteDialog", { state: "hidden" });
    const savedLarge = (await read()).find((s) => s.name === "Large upload");
    assert.ok(savedLarge);
    const largeSource = await p.evaluate((ref) => imageSource(ref), savedLarge.artwork);
    assert.ok(largeSource.startsWith("data:image/") && largeSource.length < 1_000_000);
    // A see-through logo stays see-through, even where a JPEG would be smaller.
    const alpha = await p.evaluate(async () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 700;
      const ctx = canvas.getContext("2d");
      const noise = ctx.createImageData(700, 700);
      let seed = 987654321;
      for (let i = 0; i < noise.data.length; i += 4) {
        const inside = Math.hypot(((i / 4) % 700) - 350, Math.floor(i / 2800) - 350) < 300;
        for (let c = 0; c < 3; c++) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          noise.data[i + c] = seed >>> 24;
        }
        noise.data[i + 3] = inside ? 255 : 0;
      }
      ctx.putImageData(noise, 0, 0);
      // A browser without WebP encoding falls back to PNG.
      const original = HTMLCanvasElement.prototype.toDataURL;
      HTMLCanvasElement.prototype.toDataURL = function (type, quality) {
        return original.call(this, type === "image/webp" ? "image/png" : type, quality);
      };
      try {
        const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
        const stored = await readImage(new File([blob], "logo.png", { type: "image/png" }), { maxDimension: 256 });
        const image = new Image();
        image.src = stored;
        await image.decode();
        ctx.clearRect(0, 0, 700, 700);
        ctx.drawImage(image, 0, 0);
        return { size: image.naturalWidth, corner: ctx.getImageData(1, 1, 1, 1).data[3] };
      } finally {
        HTMLCanvasElement.prototype.toDataURL = original;
      }
    });
    assert.deepEqual(alpha, { size: 256, corner: 0 });
    await click("[data-category=Testing]");
    await p.locator(".website-card", { hasText: "Large upload" }).hover();
    await p.locator(".website-card", { hasText: "Large upload" }).locator(".card-menu-button").click();
    await p.locator("#cardMenu [data-action=delete]").click();
    await click("[data-category=Testing]");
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

    // Holding a number key opens one tab, and shortcuts do nothing while a card menu is open.
    const shortcutTabs = [];
    const countShortcutTab = (tab) => shortcutTabs.push(tab);
    p.context().on("page", countShortcutTab);
    await p.keyboard.down("1");
    await p.keyboard.down("1");
    await p.keyboard.down("1");
    await p.keyboard.up("1");
    await p.waitForTimeout(300);
    assert.equal(shortcutTabs.length, 1);
    for (const tab of shortcutTabs) await tab.close();
    shortcutTabs.length = 0;
    await first.hover();
    await first.locator(".card-menu-button").click();
    assert.equal(await p.locator("#cardMenu").isVisible(), true);
    await p.keyboard.press("1");
    await p.keyboard.press("/");
    await p.waitForTimeout(300);
    assert.equal(shortcutTabs.length, 0);
    assert.notEqual(await p.evaluate(() => document.activeElement.id), "searchInput");
    assert.equal(await p.locator("#cardMenu").isVisible(), true);
    await p.keyboard.press("Escape");
    p.context().off("page", countShortcutTab);

    p.once("dialog", (d) => d.accept("Moved"));
    await menu("move");
    await click("[data-category=Moved]");
    p.once("dialog", (d) => d.accept("all"));
    await menu("move");
    await p.locator("#toast").filter({ hasText: "Choose another category name." }).waitFor();
    assert.equal((await read()).at(-1).category, "Moved");
    p.once("dialog", (d) => d.accept("moved"));
    await menu("move");
    assert.equal((await read()).at(-1).category, "Moved");
    await click("#addSiteButton");
    await p.fill("#siteName", "Reserved check");
    await p.fill("#siteUrl", "https://reserved.example.com");
    await p.fill("#siteCategory", "favourites");
    await click(".save-site-button");
    await p.locator("#siteDialog #toast").filter({ hasText: "All or Favourites" }).waitFor();
    assert.equal(await p.isVisible("#siteDialog"), true);
    await p.fill("#siteCategory", "ALL");
    await click(".save-site-button");
    await p.locator("#siteDialog #toast").filter({ hasText: "All or Favourites" }).waitFor();
    await click("#cancelSiteButton");
    await click("[data-category=Moved]");
    await click("#libraryToolsButton");
    const download = p.waitForEvent("download");
    await click("#exportLibraryButton");
    const backup = JSON.parse(fs.readFileSync(await (await download).path()));
    assert.equal(backup.websites.length, 18);
    await click("#toolsClose");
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
    // The ••• menu works as a menu button from the keyboard.
    const menuButton = first.locator(".card-menu-button"),
      cardMenu = p.locator("#cardMenu");
    assert.equal(await menuButton.getAttribute("aria-haspopup"), "menu");
    assert.equal(await menuButton.getAttribute("aria-expanded"), "false");
    await menuButton.focus();
    await p.keyboard.press("Enter");
    assert.equal(await menuButton.getAttribute("aria-expanded"), "true");
    const focusedAction = () => p.evaluate(() => document.activeElement.dataset.action);
    assert.equal(await focusedAction(), "open");
    await p.keyboard.press("ArrowDown");
    assert.equal(await focusedAction(), "favorite");
    await p.keyboard.press("ArrowUp");
    await p.keyboard.press("ArrowUp");
    assert.equal(await focusedAction(), "delete");
    await p.keyboard.press("Home");
    assert.equal(await focusedAction(), "open");
    await p.keyboard.press("Escape");
    assert.ok(await cardMenu.isHidden());
    assert.equal(await menuButton.getAttribute("aria-expanded"), "false");
    assert.ok(await menuButton.evaluate((el) => el === document.activeElement));
    await p.keyboard.press("Enter");
    await p.keyboard.press("Tab");
    assert.ok(await cardMenu.isHidden());
    assert.equal(await p.locator("dialog[open]").count(), 0);
    await menuButton.focus();
    await p.keyboard.press("Enter");
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Enter");
    assert.ok(await cardMenu.isHidden());
    assert.ok(await first.locator(".card-menu-button").evaluate((el) => el === document.activeElement));
    await first.locator(".card-menu-button").focus();
    await p.keyboard.press("Enter");
    await p.keyboard.press("End");
    await p.keyboard.press("Enter");
    assert.equal(await grid.count(), 17, "a keyboard user can delete from the menu");
    assert.ok(
      await p.evaluate(() => document.activeElement.classList.contains("card-menu-button")),
      "focus lands on a card button after a delete",
    );
    console.log("add, upload, favourite, edit, launch, move, delete, export and import passed");
    await p.setViewportSize({ width: 390, height: 844 });
    // The media query reports the resize on the next frame.
    await p.waitForFunction(() => document.getElementById("sidebar").inert);
    await click("#menuButton");
    assert.equal(await p.evaluate(() => document.getElementById("sidebar").inert), false);
    assert.equal(
      await p.evaluate(() => document.getElementById("sidebar").contains(document.activeElement)),
      true,
    );
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => document.getElementById("sidebar").inert), true);
    assert.equal(await p.evaluate(() => document.activeElement?.id), "menuButton");
    await click("#menuButton");
    await click("[data-category=Tracking]");
    assert.equal(await grid.count(), 3);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.evaluate((k) => localStorage.setItem(k, "[]"), key);
    await first.locator(".card-star").click();
    assert.deepEqual(await read(), [], "a change made elsewhere is never overwritten");
    assert.equal(await grid.count(), 0, "the library catches up instead of locking");
    await p.reload();
    assert.equal(await grid.count(), 0);
    // Libraries saved before reserved names ignored letter case must still load.
    const oldNames = [
      { id: "old-all", name: "Old all", url: "https://example.com/all", category: "all" },
      { id: "old-lower", name: "Old lower", url: "https://example.com/lower", category: "music" },
    ];
    await p.evaluate(([k, data]) => localStorage.setItem(k, JSON.stringify(data)), [key, oldNames]);
    await p.reload();
    assert.equal(await grid.count(), 2);
    assert.ok(await p.isHidden("#storageWarning"));
    const typeCategory = async (name, category) => {
      await click("#addSiteButton");
      await p.fill("#siteName", name);
      await p.fill("#siteUrl", "https://example.com/" + name);
      await p.fill("#siteCategory", category);
      await click(".save-site-button");
      await p.waitForSelector("#siteDialog", { state: "hidden" });
      return (await read()).at(-1).category;
    };
    assert.equal(await typeCategory("shared", "MUSIC"), "music", "an existing category is reused");
    assert.equal(await typeCategory("new", "Films"), "Films");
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
    await checkTouchReorder(browser, base);
    await checkBasics(browser, base);
    await checkGreeting(browser, base);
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
