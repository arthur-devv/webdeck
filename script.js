// ================================================================
// DEFAULT WEBSITE LIBRARY
// Add or edit defaults here. Changes made in the WebDeck interface are
// saved locally in the browser and do not require an account or database.
// ================================================================
const defaultWebsites = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    image: "icons/chatgpt.svg",
    category: "Productivity",
    description: "Think, write, learn, and build with ChatGPT.",
    color: "#10a37f",
    secondary: "#74e8c4",
    tertiary: "#0f766e",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "letterboxd",
    name: "Letterboxd",
    url: "https://letterboxd.com/",
    image: "icons/letterboxd.svg",
    category: "Tracking",
    description: "Track films, save your watchlist, and discover what to watch next.",
    color: "#00e054",
    secondary: "#ff8000",
    tertiary: "#40bcf4",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "anilist",
    name: "AniList",
    url: "https://anilist.co/",
    image: "icons/anilist.svg",
    category: "Tracking",
    description: "Discover anime and manga and track your progress.",
    color: "#02a9ff",
    secondary: "#3db4f2",
    tertiary: "#6475a6",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "backloggd",
    name: "Backloggd",
    url: "https://www.backloggd.com/",
    image: "icons/backloggd.svg",
    category: "Tracking",
    description: "Keep a journal of the games you play and curate your backlog.",
    color: "#70b65a",
    secondary: "#3b8eea",
    tertiary: "#e8f4e3",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/",
    image: "icons/youtube.svg",
    category: "Entertainment",
    description: "Watch videos, music, creators, and live streams.",
    color: "#ff0033",
    secondary: "#ff5d73",
    tertiary: "#ffffff",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "spotify",
    name: "Spotify",
    url: "https://open.spotify.com/",
    image: "icons/spotify.svg",
    category: "Media",
    description: "Open your albums, playlists, podcasts, and mixes.",
    color: "#1ed760",
    secondary: "#62f28f",
    tertiary: "#b8ffce",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "notion",
    name: "Notion",
    url: "https://www.notion.so/",
    image: "icons/notion.svg",
    category: "Productivity",
    description: "Your connected workspace for notes, projects, and plans.",
    color: "#f7f7f5",
    secondary: "#b9b9b7",
    tertiary: "#ffffff",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/",
    image: "icons/github.svg",
    category: "Development",
    description: "Build, ship, and maintain software.",
    color: "#ffffff",
    secondary: "#a371f7",
    tertiary: "#58a6ff",
    artwork: "",
    favorite: true,
    openedAt: 0,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    image: "icons/linkedin.svg",
    category: "Productivity",
    description: "Connect with your network and keep up with professional opportunities.",
    color: "#0a66c2",
    secondary: "#70b5f9",
    tertiary: "#dce6f1",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai/",
    image: "icons/claude.svg",
    category: "Productivity",
    description: "Think, create, analyse, and collaborate with Claude.",
    color: "#d97757",
    secondary: "#f0a27e",
    tertiary: "#f3d6c8",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "vscode",
    name: "VS Code Web",
    url: "https://vscode.dev/",
    image: "icons/vscode.svg",
    category: "Development",
    description: "Open a lightweight code editor directly in your browser.",
    color: "#23a8f2",
    secondary: "#75d5ff",
    tertiary: "#007acc",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "gmail",
    name: "Gmail",
    url: "https://mail.google.com/",
    image: "icons/gmail.svg",
    category: "Productivity",
    description: "Read, organise, and reply to your email.",
    color: "#ea4335",
    secondary: "#fbbc04",
    tertiary: "#4285f4",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "calendar",
    name: "Google Calendar",
    url: "https://calendar.google.com/",
    image: "icons/calendar.svg",
    category: "Productivity",
    description: "See your schedule and keep every commitment in view.",
    color: "#4285f4",
    secondary: "#34a853",
    tertiary: "#fbbc04",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "drive",
    name: "Google Drive",
    url: "https://drive.google.com/",
    image: "icons/drive.svg",
    category: "Productivity",
    description: "Access your files, folders, and shared documents.",
    color: "#0f9d58",
    secondary: "#4285f4",
    tertiary: "#fbbc04",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "canva",
    name: "Canva",
    url: "https://www.canva.com/",
    image: "icons/canva.svg",
    category: "Creative",
    description: "Design graphics, presentations, and social content.",
    color: "#00c4cc",
    secondary: "#7d2ae8",
    tertiary: "#b44cff",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "reddit",
    name: "Reddit",
    url: "https://www.reddit.com/",
    image: "icons/reddit.svg",
    category: "Entertainment",
    description: "Browse communities, conversations, and news.",
    color: "#ff4500",
    secondary: "#ff8b60",
    tertiary: "#ffffff",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
  {
    id: "figma",
    name: "Figma",
    url: "https://www.figma.com/",
    image: "icons/figma.svg",
    category: "Creative",
    description: "Design interfaces and collaborate in the browser.",
    color: "#a259ff",
    secondary: "#ff7262",
    tertiary: "#1abcfe",
    artwork: "",
    favorite: false,
    openedAt: 0,
  },
];

const STORAGE_KEY = "webdeck-library-v3";
const PREFERENCES_KEY = "webdeck-view-preferences-v1";
const LOGO_CACHE_KEY = "webdeck-logo-cache-v1";
const IMAGE_CACHE = "webdeck-images-v1";
const IMAGE_DB = "webdeck-uploads-v1";
const categoryConfig = {
  All: { icon: "◈" },
  Favourites: { icon: "★" },
  Tracking: { icon: "◐" },
  Media: { icon: "◉" },
  Productivity: { icon: "◆" },
  Development: { icon: "⌘" },
  Entertainment: { icon: "✦" },
  Creative: { icon: "✎" },
};
const $ = (selector) => document.querySelector(selector);
const grids = { all: $("#websiteGrid"), favorites: $("#favoritesGrid") };
const nav = $("#categoryNav"),
  searchInput = $("#searchInput"),
  clearSearch = $("#clearSearch"),
  emptyState = $("#emptyState"),
  resultCount = $("#resultCount"),
  filterLabel = $("#filterLabel"),
  sidebar = $("#sidebar"),
  scrim = $("#sidebarScrim"),
  menuButton = $("#menuButton"),
  dialog = $("#siteDialog"),
  form = $("#siteForm"),
  toolsDialog = $("#toolsDialog"),
  cardMenu = $("#cardMenu"),
  toast = $("#toast"),
  sortSelect = $("#sortSelect"),
  densityToggle = $("#densityToggle");
const sortModes = ["library", "name", "category", "favorites", "recent"];
let storageLocked = false;
let storedSnapshot = null;
let skippedSites = []; // saved entries that could not be read, kept so nothing is lost
const uploadedImages = new Map(); // "idb:…" reference → data URL
let websites = loadLibrary();
let savedLibrary = JSON.stringify(websites);
const savedPreferences = loadPreferences();
let activeCategory = "All";
let sortMode = sortModes.includes(savedPreferences.sortMode) ? savedPreferences.sortMode : "library";
let compactView = !!savedPreferences.compactView;
let websiteLogos = savedPreferences.websiteLogos !== false;
let visibleSites = [];
let editingSite = null;
let currentMenuSiteId = null,
  menuFromButton = false,
  menuOpener = null;
let toastTimer;
let draggedSiteId = null;

function cleanImage(value) {
  if (!value) return "";
  if (value === "https://cdn.simpleicons.org/linkedin/0A66C2") return "icons/linkedin.svg";
  if (typeof value !== "string") throw new Error("Invalid image.");
  if (/^icons\/[a-z0-9-]+\.(png|svg)$/i.test(value)) {
    const icon = value.replace(/\.png$/i, ".svg");
    return defaultWebsites.some((site) => site.image === icon) ? icon : "";
  }
  if (/^data:image\/[a-z0-9.+-]+;base64,/i.test(value) || isImageRef(value))
    return value;
  return validateUrl(value);
}

function cleanLogo(value) {
  return value === "none" ? "none" : cleanImage(value);
}

function isReservedCategory(category) {
  const lower = category.toLowerCase();
  return lower === "all" || lower === "favourites";
}

// Reuse an existing category that differs only by letter case. An exact match
// wins, for older libraries that already hold both spellings.
function resolveCategoryName(category) {
  const lower = category.toLowerCase();
  const names = websites.map((site) => site.category);
  return names.includes(category) ? category : names.find((name) => name.toLowerCase() === lower) || category;
}

function cleanSite(site) {
  const logo = cleanLogo(site?.logo);
  const name = String(site?.name || "").trim(),
    category = String(site?.category ?? "Other").trim();
  if (!name || !category) throw new Error("Each website needs a name and category.");
  // Saved libraries and backups may already use other spellings such as "all",
  // so only the exact names are refused here. Typed names are checked separately.
  if (["All", "Favourites"].includes(category))
    throw new Error("Choose a category other than All or Favourites.");
  return {
    id: String(site.id || newId()),
    name,
    category,
    url: validateUrl(site.url),
    image: cleanImage(site.image),
    artwork: cleanImage(site.artwork),
    description: String(site.description || ""),
    favorite: !!site.favorite,
    openedAt: Number(site.openedAt) || 0,
    color: safeColor(site.color),
    secondary: safeColor(site.secondary || site.color),
    tertiary: safeColor(site.tertiary || site.secondary || site.color),
    ...(logo ? { logo } : {}),
    ...(logo && logo !== "none" && ["tile", "plate", "free"].includes(site.logoKind) ? { logoKind: site.logoKind } : {}),
  };
}

function newId() {
  // randomUUID needs a secure context, which a self-hosted HTTP address is not.
  return crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function warnStorage(message) {
  $("#storageWarning").textContent = message;
  $("#storageWarning").hidden = !message;
}

function loadLibrary() {
  storageLocked = false;
  skippedSites = [];
  warnStorage("");
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    storedSnapshot = raw;
    if (raw === null) return structuredClone(defaultWebsites);
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved)) throw new Error();
    const library = [],
      ids = new Set();
    for (const entry of saved) {
      try {
        const site = cleanSite(entry);
        if (ids.has(site.id)) site.id = newId();
        ids.add(site.id);
        library.push(site);
      } catch {
        skippedSites.push(entry);
      }
    }
    if (skippedSites.length)
      warnStorage(
        `${skippedSites.length} saved ${skippedSites.length === 1 ? "website" : "websites"} could not be read and ${skippedSites.length === 1 ? "is" : "are"} hidden. The rest of your library works. Open Library tools to download the original data.`,
      );
    return library;
  } catch {
    storageLocked = true;
    warnStorage(
      "Cannot read your library. Showing starter sites read-only. Open Library tools to download the original data.",
    );
    return structuredClone(defaultWebsites);
  }
}

// Pick up changes another tab made. Returns true when the library was replaced.
function syncLibrary() {
  let raw;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
  if (raw === storedSnapshot) return false;
  websites = loadLibrary();
  savedLibrary = JSON.stringify(websites);
  renderAll();
  loadUploadedImages(websites).then((added) => added && renderAll());
  return true;
}

// Roll back in-memory edits too, so a later action cannot commit a failed save.
function saveLibrary() {
  try {
    if (storageLocked) throw new Error();
    if (localStorage.getItem(STORAGE_KEY) !== storedSnapshot) {
      syncLibrary();
      showToast("Your library just changed in another tab. Try again.");
      return false;
    }
    const next = JSON.stringify([...websites, ...skippedSites]);
    localStorage.setItem(STORAGE_KEY, next);
    storedSnapshot = next;
    savedLibrary = JSON.stringify(websites);
    return true;
  } catch {
    websites = JSON.parse(savedLibrary);
    renderAll();
    showToast(
      storageLocked
        ? "Library is read-only. Check browser storage."
        : "Could not save. Check browser storage or try smaller images.",
    );
    return false;
  }
}

// ================================================================
// UPLOADED IMAGES
// localStorage only holds about 5 MB, so uploaded logos and artwork live in
// IndexedDB and cards store an "idb:…" reference. An image is always written
// before the card that uses it. When IndexedDB is unavailable the image stays
// inside the card, as it did in earlier versions.
// ================================================================
const IMAGE_FIELDS = ["image", "logo", "artwork"];
const IMAGE_KEEP = 864e5; // another tab may be about to save a card that uses it
let imageDatabase;

function isImageRef(value) {
  return /^idb:[a-z0-9-]+$/i.test(value || "");
}
function imageSource(value) {
  return isImageRef(value) ? uploadedImages.get(value) || "" : value || "";
}
function imageRefs(sites) {
  return sites.flatMap((site) => IMAGE_FIELDS.map((field) => site[field]).filter(isImageRef));
}
function openImageDatabase() {
  imageDatabase ??= new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Image storage timed out.")), 4000);
    const request = indexedDB.open(IMAGE_DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("images");
    request.onsuccess = () => {
      clearTimeout(timer);
      // Open it again next time if the browser or another version closes it.
      const reopen = () => (imageDatabase = undefined);
      request.result.onclose = reopen;
      request.result.onversionchange = () => {
        request.result.close();
        reopen();
      };
      resolve(request.result);
    };
    request.onerror = () => {
      clearTimeout(timer);
      reject(request.error);
    };
  }).catch((error) => {
    imageDatabase = undefined;
    throw error;
  });
  return imageDatabase;
}
async function imageTransaction(mode, work) {
  const database = await openImageDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("images", mode);
    transaction.oncomplete = () => resolve();
    transaction.onerror = transaction.onabort = () => reject(transaction.error);
    work(transaction.objectStore("images"));
  });
}
// Read the images these cards use into memory. Returns how many were added.
async function loadUploadedImages(sites) {
  const missing = [...new Set(imageRefs(sites))].filter((ref) => !uploadedImages.has(ref));
  if (!missing.length) return 0;
  const before = uploadedImages.size;
  try {
    await imageTransaction("readonly", (store) => {
      for (const ref of missing) {
        const request = store.get(ref);
        request.onsuccess = () => {
          if (request.result?.data) uploadedImages.set(ref, request.result.data);
        };
      }
    });
  } catch {
    // Cards fall back to their generic icon.
  }
  return uploadedImages.size - before;
}
// Move data URLs into IndexedDB and return copies of the cards that refer to them.
async function storeUploadedImages(sites) {
  const refs = new Map();
  for (const site of sites)
    for (const field of IMAGE_FIELDS)
      if (/^data:/i.test(site[field] || "") && !refs.has(site[field])) refs.set(site[field], `idb:${newId()}`);
  if (!refs.size) return sites;
  try {
    await imageTransaction("readwrite", (store) => {
      for (const [data, ref] of refs) store.put({ data, savedAt: Date.now() }, ref);
    });
  } catch {
    return sites;
  }
  for (const [data, ref] of refs) uploadedImages.set(ref, data);
  return sites.map((site) => {
    const copy = { ...site };
    for (const field of IMAGE_FIELDS) if (refs.has(copy[field])) copy[field] = refs.get(copy[field]);
    return copy;
  });
}
// Cards saved by earlier versions hold their images inline. Move them once.
async function migrateInlineImages() {
  if (storageLocked || !websites.some((site) => IMAGE_FIELDS.some((field) => /^data:/i.test(site[field] || ""))))
    return;
  const before = savedLibrary;
  const moved = await storeUploadedImages(websites);
  // Anything saved in the meantime wins. The next visit tries again.
  if (moved === websites || storageLocked || savedLibrary !== before || JSON.stringify(websites) !== before) return;
  try {
    if (localStorage.getItem(STORAGE_KEY) !== storedSnapshot) return;
    // Swap only the images in the saved text, so every other field stays as it was.
    let next = storedSnapshot;
    websites.forEach((site, index) => {
      for (const field of IMAGE_FIELDS)
        if (site[field] !== moved[index][field])
          next = next.replaceAll(JSON.stringify(site[field]), JSON.stringify(moved[index][field]));
    });
    localStorage.setItem(STORAGE_KEY, next);
    websites = moved;
    storedSnapshot = next;
    savedLibrary = JSON.stringify(moved);
  } catch {
    // The inline copies are still saved and keep working.
  }
}
// Delete images that no saved card mentions any more.
async function removeUnusedImages() {
  if (storageLocked) return;
  try {
    await imageTransaction("readwrite", (store) => {
      const request = store.openCursor();
      request.onsuccess = () => {
        const cursor = request.result;
        if (!cursor) return;
        const raw = localStorage.getItem(STORAGE_KEY) || "";
        if (!raw.includes(cursor.key) && Date.now() - cursor.value.savedAt > IMAGE_KEEP) cursor.delete();
        cursor.continue();
      };
    });
  } catch {}
}

function loadPreferences() {
  try {
    return JSON.parse(localStorage.getItem(PREFERENCES_KEY)) || {};
  } catch {
    return {};
  }
}
function savePreferences() {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ sortMode, compactView, websiteLogos }));
  } catch {
    warnStorage("View preferences could not be saved.");
  }
}
function syncPreferences() {
  const saved = loadPreferences();
  sortMode = sortModes.includes(saved.sortMode) ? saved.sortMode : "library";
  compactView = !!saved.compactView;
  websiteLogos = saved.websiteLogos !== false;
  applyViewPreferences();
  $("#websiteLogosToggle").checked = websiteLogos;
  $("#refreshLogosButton").disabled = !websiteLogos;
}
function applyViewPreferences() {
  sortSelect.value = sortMode;
  document.body.classList.toggle("compact-view", compactView);
  densityToggle.setAttribute("aria-pressed", String(compactView));
  densityToggle.title = compactView ? "Use comfortable view" : "Use compact view";
  densityToggle.querySelector(".density-label").textContent = compactView ? "Comfortable" : "Compact";
}

function openLibraryTools() {
  $("#exportLibraryButton").disabled = storageLocked;
  $("#recoveryTools").hidden = !storageLocked && !skippedSites.length;
  $("#recoveryText").textContent = storageLocked
    ? "Your saved library could not be read. Download the original data before starting again."
    : `${skippedSites.length} saved ${skippedSites.length === 1 ? "website" : "websites"} could not be read. Download the original data before removing ${skippedSites.length === 1 ? "it" : "them"}.`;
  $("#discardDataButton").textContent = storageLocked ? "Start again" : "Remove unreadable";
  $("#backupCount").textContent =
    `${websites.length} ${websites.length === 1 ? "website" : "websites"} ready`;
  $("#websiteLogosToggle").checked = websiteLogos;
  $("#refreshLogosButton").disabled = !websiteLogos;
  toolsDialog.showModal();
}
function closeLibraryTools() {
  toolsDialog.close();
  $("#importLibraryInput").value = "";
}
function downloadJson(data, name) {
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
// The saved text as it is, for people to repair by hand. Only the image
// references are filled in, because they mean nothing outside this browser.
async function downloadOriginalData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) throw new Error();
    const pattern = /idb:[a-z0-9-]+/gi;
    await loadUploadedImages([...new Set(raw.match(pattern))].map((image) => ({ image })));
    downloadJson(raw.replace(pattern, (ref) => uploadedImages.get(ref) || ref), "webdeck-original-data");
    showToast("Original data downloaded");
  } catch {
    showToast("This browser is blocking access to the saved library.");
  }
}
function discardUnreadableData() {
  const question = storageLocked
    ? "Delete the unreadable library from this browser and start again with the starter websites?"
    : `Delete ${skippedSites.length} unreadable ${skippedSites.length === 1 ? "website" : "websites"} from this browser?`;
  if (!confirm(question)) return;
  if (storageLocked) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      return showToast("This browser is blocking access to the saved library.");
    }
    websites = loadLibrary();
    savedLibrary = JSON.stringify(websites);
  } else {
    const removed = skippedSites;
    skippedSites = [];
    if (!saveLibrary()) {
      if (!skippedSites.length) skippedSites = removed;
      return;
    }
    warnStorage("");
  }
  closeLibraryTools();
  renderAll();
  showToast("Unreadable data removed");
}
async function exportLibrary() {
  await loadUploadedImages(websites);
  const missing = new Set(imageRefs(websites).filter((ref) => !uploadedImages.has(ref))).size;
  const backup = {
    app: "WebDeck",
    version: 1,
    exportedAt: new Date().toISOString(),
    // Backups carry the images themselves, so they work in any browser.
    websites: websites.map((site) => {
      const copy = { ...site };
      for (const field of IMAGE_FIELDS) if (isImageRef(copy[field])) copy[field] = imageSource(copy[field]);
      return copy;
    }),
    preferences: { sortMode, compactView, websiteLogos },
  };
  downloadJson(JSON.stringify(backup, null, 2), "webdeck-backup");
  showToast(
    missing
      ? `Backup downloaded without ${missing} uploaded ${missing === 1 ? "image" : "images"} that could not be read`
      : "WebDeck backup downloaded",
  );
}
async function importLibrary(file) {
  try {
    if (file.size > 100 * 1024 * 1024) throw new Error("Choose a backup under 100 MiB.");
    let backup;
    try {
      backup = JSON.parse(await file.text());
    } catch {
      throw new Error("Choose a valid JSON backup.");
    }
    const incoming = Array.isArray(backup) ? backup : backup?.websites;
    if (!Array.isArray(incoming) || !incoming.length)
      throw new Error("That file does not contain any websites.");
    let clean = [],
      problem;
    for (const entry of incoming) {
      try {
        clean.push(cleanSite(entry));
      } catch (error) {
        problem ??= error;
      }
    }
    if (!clean.length) throw problem;
    const unreadable = incoming.length - clean.length;
    // Original data downloads can mention images that only another browser has.
    await loadUploadedImages(clean);
    for (const site of clean)
      for (const field of IMAGE_FIELDS)
        if (isImageRef(site[field]) && !uploadedImages.has(site[field])) {
          if (field === "logo") delete site.logo;
          else site[field] = "";
        }
    clean = await storeUploadedImages(clean);
    syncLibrary();
    const merged = [...websites];
    for (const site of clean) {
      const byId = merged.findIndex((item) => item.id === site.id);
      const byUrl = merged.findIndex((item) => item.url === site.url);
      if (byId >= 0) merged[byId] = site;
      else if (byUrl >= 0) merged[byUrl] = { ...site, id: merged[byUrl].id };
      else merged.push(site);
    }
    websites = merged;
    if (!saveLibrary()) return;
    if (backup.preferences) {
      if (sortModes.includes(backup.preferences.sortMode)) sortMode = backup.preferences.sortMode;
      compactView = !!backup.preferences.compactView;
      if (typeof backup.preferences.websiteLogos === "boolean") websiteLogos = backup.preferences.websiteLogos;
      savePreferences();
      applyViewPreferences();
    }
    closeLibraryTools();
    renderAll();
    showToast(
      `${clean.length} ${clean.length === 1 ? "website" : "websites"} imported${unreadable ? `, ${unreadable} could not be read` : ""}`,
    );
  } catch (error) {
    showToast(error.message || "Could not import that backup.");
  } finally {
    $("#importLibraryInput").value = "";
  }
}

// ================================================================
// BROWSER BOOKMARKS
// Chrome, Edge, Firefox and Safari all export the same HTML format: nested
// <DL> lists, each after an <H3> with the folder's name. It is parsed as an
// inert document, so nothing in the file runs or loads.
// ================================================================
let bookmarkFolders = [];
function bookmarkFolder(link) {
  for (let node = link.closest("dl"); node; node = node.parentElement?.closest("dd")) {
    for (let before = node.previousElementSibling; before; before = before.previousElementSibling) {
      if (before.matches("h1")) return "Bookmarks";
      const heading = before.matches("h3") ? before : before.matches("dt") && before.querySelector(":scope > h3");
      if (heading) return heading.textContent.trim().slice(0, 60) || "Bookmarks";
    }
  }
  return "Bookmarks";
}
// Group new websites by folder. Repeats and websites already saved are counted, not listed.
function readBookmarks(html) {
  const links = [...new DOMParser().parseFromString(html, "text/html").querySelectorAll("a[href]")];
  const folders = new Map(),
    known = new Set(websites.map((site) => site.url));
  let repeated = 0;
  for (const link of links) {
    let url;
    try {
      url = validateUrl(link.getAttribute("href"));
    } catch {
      continue; // bookmarklets, browser pages and addresses with credentials
    }
    if (known.has(url)) {
      repeated++;
      continue;
    }
    known.add(url);
    let name = bookmarkFolder(link);
    if (isReservedCategory(name)) name = "Bookmarks";
    name = resolveCategoryName(name);
    const key = name.toLowerCase();
    if (!folders.has(key)) folders.set(key, { name, sites: [] });
    folders.get(key).sites.push({ name: link.textContent.trim().slice(0, 60) || siteDomain(url), url });
  }
  return { folders: [...folders.values()], repeated, total: links.length };
}
async function chooseBookmarks(file) {
  try {
    if (file.size > 50 * 1024 * 1024) throw new Error("Choose a bookmarks file under 50 MiB.");
    syncLibrary();
    const { folders, repeated, total } = readBookmarks(await file.text());
    if (!total) throw new Error("No bookmarks found. Choose the HTML file your browser exported.");
    if (!folders.length)
      throw new Error(repeated ? "Those bookmarks are already in your library." : "No website bookmarks found in that file.");
    bookmarkFolders = folders;
    $("#bookmarksIntro").textContent =
      `Each folder becomes a category.${repeated ? ` ${repeated} already saved or repeated ${repeated === 1 ? "bookmark is" : "bookmarks are"} left out.` : ""}`;
    $("#bookmarkFolders").innerHTML = folders
      .map(
        (folder, index) =>
          `<label><input type="checkbox" value="${index}" checked><span>${escapeHtml(folder.name)}</span><small>${folder.sites.length}</small></label>`,
      )
      .join("");
    updateBookmarkCount();
    closeLibraryTools();
    $("#bookmarksDialog").showModal();
  } catch (error) {
    showToast(error.message || "Could not read that file.");
  } finally {
    $("#importBookmarksInput").value = "";
  }
}
function checkedBookmarkFolders() {
  return [...$("#bookmarkFolders").querySelectorAll("input:checked")].map((input) => bookmarkFolders[input.value]);
}
function updateBookmarkCount() {
  const checked = checkedBookmarkFolders(),
    count = checked.reduce((sum, folder) => sum + folder.sites.length, 0);
  $("#addBookmarksButton").textContent = `Add ${count} ${count === 1 ? "website" : "websites"}`;
  $("#addBookmarksButton").disabled = !count;
  $("#allBookmarks").checked = checked.length === bookmarkFolders.length;
  $("#allBookmarks").indeterminate = !!checked.length && checked.length < bookmarkFolders.length;
}
function addBookmarks() {
  syncLibrary();
  const known = new Set(websites.map((site) => site.url));
  const added = checkedBookmarkFolders().flatMap((folder) =>
    folder.sites
      .filter((site) => !known.has(site.url))
      .map((site) =>
        cleanSite({
          ...site,
          id: `site-${newId()}`,
          category: folder.name,
          description: autoDescription(site.name),
        }),
      ),
  );
  websites.push(...added);
  if (!saveLibrary()) return;
  closeBookmarks();
  activeCategory = "All";
  searchInput.value = "";
  renderAll();
  const label = `${added.length} ${added.length === 1 ? "website" : "websites"}`,
    ids = new Set(added.map((site) => site.id));
  offerUndo(`${label} added from bookmarks`, () => {
    syncLibrary();
    websites = websites.filter((site) => !ids.has(site.id));
    if (!saveLibrary()) return;
    renderAll();
    showToast(`${label} removed`);
  });
}
function closeBookmarks() {
  $("#bookmarksDialog").close();
  bookmarkFolders = [];
}

function escapeHtml(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char],
  );
}
function safeColor(value) {
  return /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#173653";
}
function fallbackIcon(url) {
  try {
    return `https://www.google.com/s2/favicons?sz=256&domain_url=${encodeURIComponent(new URL(url).origin)}`;
  } catch {
    return "";
  }
}
function siteDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Website";
  }
}

// ================================================================
// WEBSITE LOGOS
// Logos are never bundled. They load from each website (or the CDN it
// declares for its own icons) without a referrer, and the browser keeps
// them in an offline cache. Starter hints are tried first because some
// sites only declare their high-resolution icons in HTML, which a static
// page cannot read across origins. A hint that stops working falls back to
// the standard icon paths and then to the bundled illustration.
// Kinds: "tile" is an opaque square icon shown with rounded corners,
// "free" is a self-contained shape shown as is, and "plate" sits on a
// light backing so dark glyphs stay visible on the coloured cards.
// ================================================================
const starterLogos = {
  "https://chatgpt.com": [["https://cdn.oaistatic.com/assets/apple-touch-icon-mz9nytnj.webp", "tile"]],
  "https://letterboxd.com": [["https://letterboxd.com/apple-touch-icon.png", "tile"]],
  "https://anilist.co": [["https://anilist.co/img/icons/apple-touch-icon.png", "tile"]],
  "https://www.backloggd.com": [["https://www.backloggd.com/apple-touch-icon.png", "tile"]],
  "https://www.youtube.com": [["https://m.youtube.com/static/apple-touch-icon-180x180-precomposed.png", "free"]],
  "https://open.spotify.com": [["https://wwwmarketing.scdn.co/img/apple-touch-icon-180x180.png", "tile"]],
  "https://www.notion.so": [["https://www.notion.so/front-static/logo-ios.png", "tile"]],
  "https://github.com": [["https://github.githubassets.com/apple-touch-icon-180x180.png", "tile"]],
  "https://www.linkedin.com": [["https://static.licdn.com/sc/h/eahiplrwoq61f4uan012ia17i", "free"]],
  "https://claude.ai": [["https://claude.ai/apple-touch-icon.png", "tile"]],
  "https://vscode.dev": [
    ["https://code.visualstudio.com/apple-touch-icon.png", "free"],
    ["https://vscode.dev/static/stable/code-192.png", "free"],
  ],
  "https://mail.google.com": [["https://ssl.gstatic.com/images/branding/product/2x/gmail_2020q4_96dp.png", "free"]],
  "https://calendar.google.com": [
    ["https://ssl.gstatic.com/images/branding/product/2x/calendar_2020q4_96dp.png", "free"],
  ],
  "https://drive.google.com": [["https://ssl.gstatic.com/images/branding/product/2x/drive_2020q4_96dp.png", "free"]],
  "https://www.canva.com": [["https://static.canva.com/static/images/apple-touch-180x180-1.png", "tile"]],
  "https://www.reddit.com": [["https://www.redditstatic.com/shreddit/assets/favicon/192x192.png", "free"]],
  "https://www.figma.com": [["https://static.figma.com/app/icon/2/icon-256.png", "tile"]],
};
const LOGO_SHARP = 96; // pixels; stop looking once a candidate is at least this large
const LOGO_SMALL = 64; // smaller raster icons are drawn smaller to avoid blur
const LOGO_REFRESH = 30 * 864e5;
const LOGO_RETRY = 3 * 864e5;
const LOGO_TIMEOUT = 8000;
let logoCache = loadLogoCache();
const logoJobs = new Map();
const logoQueue = [];
let logoWorkers = 0;

function loadLogoCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(LOGO_CACHE_KEY));
    return cache && typeof cache === "object" && !Array.isArray(cache) ? cache : {};
  } catch {
    return {};
  }
}
function saveLogoCache() {
  try {
    localStorage.setItem(LOGO_CACHE_KEY, JSON.stringify(logoCache));
  } catch {
    // The cache is an optimisation. Logos are looked up again next time.
  }
}
function siteOrigin(url) {
  try {
    const origin = new URL(url).origin;
    return /^https?:/.test(origin) ? origin : "";
  } catch {
    return "";
  }
}
function isBundledIcon(value) {
  return /^icons\//.test(value || "");
}
function genericIcon(site) {
  if (isBundledIcon(site.image)) return site.image;
  return defaultWebsites.find((item) => item.id === site.id)?.image || "";
}
// auto: website logo · custom: chosen by the user · generic: illustration only
// legacy: a custom icon saved before logos existed, kept exactly as it was.
function logoMode(site) {
  if (site.logo === "none") return "generic";
  if (site.logo) return "custom";
  return site.image && !isBundledIcon(site.image) ? "legacy" : "auto";
}
function customLogoKind(src) {
  return /apple-touch-icon/i.test(src) ? "tile" : "plate";
}
function cachedLogo(origin) {
  const entry = logoCache[origin];
  return entry?.src && typeof entry.src === "string" && /^https?:/.test(entry.src) ? entry : null;
}
// Ordered list of images to try. The card shows the first one that loads.
function logoChain(site) {
  const chain = [],
    mode = logoMode(site);
  const own = imageSource(mode === "custom" ? site.logo : mode === "legacy" ? site.image : "");
  if (own) chain.push({ src: own, kind: mode === "legacy" ? "legacy" : site.logoKind || customLogoKind(own) });
  if (mode === "auto" && websiteLogos) {
    const found = cachedLogo(siteOrigin(site.url));
    if (found) chain.push({ src: found.src, kind: found.kind, small: found.small, auto: true });
  }
  const generic = genericIcon(site);
  if (generic && !chain.some((item) => item.src === generic)) chain.push({ src: generic, kind: "generic" });
  return chain;
}
function logoClass(item) {
  return `site-logo logo-${item.kind}${item.small ? " logo-small" : ""}`;
}
function renderLogo(site) {
  const [first, ...rest] = logoChain(site);
  if (!first) return "";
  return `<img class="${logoClass(first)}" src="${escapeHtml(first.src)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-fallbacks="${escapeHtml(JSON.stringify(rest))}"${first.auto ? " data-auto" : ""}>`;
}
// Move to the next image when one fails, then to the initial.
function watchLogo(image) {
  image.addEventListener("error", () => {
    if (image.hasAttribute("data-auto")) {
      const site = findSite(image.closest(".website-card")?.dataset.siteId);
      if (site && navigator.onLine !== false) queueLogo(siteOrigin(site.url), true);
    }
    let rest = [];
    try {
      rest = JSON.parse(image.dataset.fallbacks || "[]");
    } catch {}
    const next = rest.shift();
    if (!next) {
      image.closest(".card-art, .logo-preview")?.classList.add("logo-missing");
      return;
    }
    image.className = logoClass(next);
    image.toggleAttribute("data-auto", !!next.auto);
    image.dataset.fallbacks = JSON.stringify(rest);
    image.src = next.src;
  });
}
function probeLogo(src) {
  return new Promise((resolve) => {
    const image = new Image();
    const finish = (result) => {
      clearTimeout(timer);
      image.onload = image.onerror = null;
      resolve(result);
    };
    const timer = setTimeout(() => {
      image.src = "";
      finish(null);
    }, LOGO_TIMEOUT);
    image.referrerPolicy = "no-referrer";
    image.onload = () => {
      const vector = /\.svg(\?|$)|^data:image\/svg/i.test(src);
      const size = vector ? 512 : Math.max(image.naturalWidth, image.naturalHeight);
      finish(size || vector ? { size: size || 512, width: image.naturalWidth, height: image.naturalHeight } : null);
    };
    image.onerror = () => finish(null);
    image.src = src;
  });
}
function logoCandidates(origin, includeGoogle = false) {
  const candidates = (starterLogos[origin] || []).map(([src, kind]) => ({ src, kind }));
  candidates.push(
    { src: origin + "/apple-touch-icon.png", kind: "tile" },
    { src: origin + "/apple-touch-icon-precomposed.png", kind: "tile" },
    { src: origin + "/favicon.svg", kind: "plate" },
    { src: origin + "/favicon.ico", kind: "plate" },
  );
  if (includeGoogle) candidates.push({ src: fallbackIcon(origin), kind: "plate", label: "Google" });
  return candidates;
}
function forgetImages(urls) {
  if (!urls.length || !window.caches || !isSecureContext) return;
  caches
    .open(IMAGE_CACHE)
    .then((cache) => Promise.all(urls.map((url) => cache.delete(url))))
    .catch(() => {});
}
// Try candidates in order and stop at the first sharp one. Otherwise keep
// the largest small icon, which is still better than no logo.
async function discoverLogo(origin) {
  let best = null;
  const failed = [];
  for (const candidate of logoCandidates(origin)) {
    const result = await probeLogo(candidate.src);
    if (!result) {
      failed.push(candidate.src);
      continue;
    }
    if (!best || result.size > best.size) best = { ...candidate, size: result.size };
    if (result.size >= LOGO_SHARP) break;
  }
  forgetImages(failed);
  if (!best) return null;
  const small = best.size < LOGO_SMALL;
  return { src: best.src, kind: small ? "plate" : best.kind, size: best.size, ...(small ? { small } : {}) };
}
function needsLogo(origin) {
  const entry = logoCache[origin];
  if (!entry) return true;
  return Date.now() - (Number(entry.checkedAt) || 0) > (entry.src ? LOGO_REFRESH : LOGO_RETRY);
}
function queueLogo(origin, force = false) {
  if (!origin || !websiteLogos || logoJobs.has(origin)) return;
  if (!force && !needsLogo(origin)) return;
  if (navigator.onLine === false) return;
  logoJobs.set(origin, "queued");
  logoQueue.push(origin);
  pumpLogoQueue();
}
function pumpLogoQueue() {
  while (logoWorkers < 3 && logoQueue.length) {
    const origin = logoQueue.shift();
    logoWorkers++;
    discoverLogo(origin)
      .then((found) => {
        const previous = cachedLogo(origin);
        // Keep a known logo when the website is unreachable, and try again later.
        logoCache[origin] = found
          ? { ...found, checkedAt: Date.now() }
          : previous
            ? { ...previous, checkedAt: Date.now() }
            : { checkedAt: Date.now() };
        saveLogoCache();
        if (found && found.src !== previous?.src) refreshLogos(origin);
      })
      .catch(() => {})
      .finally(() => {
        logoJobs.set(origin, "done");
        logoWorkers--;
        if (dialog.open) updateLogoPreview();
        pumpLogoQueue();
      });
  }
}
function queueLogos() {
  if (!websiteLogos) return;
  for (const site of websites) if (logoMode(site) === "auto") queueLogo(siteOrigin(site.url));
}
// Swap the image in place so cards do not replay their entrance animation.
function refreshLogos(origin) {
  document.querySelectorAll(".website-card").forEach((card) => {
    const site = findSite(card.dataset.siteId);
    if (!site || logoMode(site) !== "auto" || siteOrigin(site.url) !== origin) return;
    const art = card.querySelector(".card-art");
    art.querySelector(".site-logo")?.remove();
    art.classList.remove("logo-missing");
    art.querySelector(".logo-fallback").insertAdjacentHTML("beforebegin", renderLogo(site));
    const image = art.querySelector(".site-logo");
    if (!image) return art.classList.add("logo-missing");
    image.classList.add("logo-enter");
    watchLogo(image);
  });
}
async function clearLogoCache() {
  logoCache = {};
  logoJobs.clear();
  try {
    localStorage.removeItem(LOGO_CACHE_KEY);
  } catch {}
  try {
    if (window.caches && isSecureContext) await caches.delete(IMAGE_CACHE);
  } catch {}
}

function renderCard(site, index = 0, showShortcut = false) {
  const logo = renderLogo(site);
  const artworkSource = imageSource(site.artwork);
  const artwork = artworkSource
    ? `<img class="card-artwork" src="${escapeHtml(artworkSource)}" alt="" loading="lazy">`
    : "";
  const shortcut =
    showShortcut && index < 9 ? `<span class="shortcut-hint" aria-hidden="true">${index + 1}</span>` : "";
  const canMove = showShortcut && sortMode === "library";
  const moveButton = canMove
    ? `<button class="card-drag" type="button" draggable="true" aria-label="Move ${escapeHtml(site.name)}. Use drag and drop, or arrow keys." title="Drag to move">⠿</button>`
    : "";
  return `<article class="website-card ${canMove ? "is-movable" : ""}" data-site-id="${escapeHtml(site.id)}" style="--card-accent:${safeColor(site.color)};--card-secondary:${safeColor(site.secondary || site.color)};--card-tertiary:${safeColor(site.tertiary || site.secondary || site.color)};--custom-bg:${safeColor(site.color)};animation-delay:${Math.min(index * 35, 210)}ms">
    <span class="card-accent-bar" aria-hidden="true"></span>
    <div class="card-controls">${moveButton}<button class="card-star ${site.favorite ? "active" : ""}" type="button" aria-label="${site.favorite ? "Remove" : "Add"} ${escapeHtml(site.name)} ${site.favorite ? "from" : "to"} favourites">${site.favorite ? "★" : "☆"}</button><button class="card-menu-button" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="More options for ${escapeHtml(site.name)}">•••</button></div>
    <div class="card-art ${logo ? "" : "logo-missing"}">${artwork}<div class="artwork-shade"></div>${shortcut}${logo}<span class="logo-fallback" aria-hidden="true">${escapeHtml(site.name.charAt(0))}</span></div>
    <div class="card-content"><div class="card-meta"><h3>${escapeHtml(site.name)}</h3><span class="card-open-label" aria-hidden="true">OPEN ↗</span></div><div class="card-secondary"><p class="card-category">${escapeHtml(site.category)}</p><span class="card-domain">${escapeHtml(siteDomain(site.url))}</span></div><p class="card-description">${escapeHtml(site.description || `Open ${site.name} from WebDeck.`)}</p></div>
    <a class="card-open-link" href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(site.name)} in a new tab" title="Open ${escapeHtml(site.name)}"></a>
  </article>`;
}

function hydrateCards(container) {
  container.querySelectorAll(".site-logo").forEach(watchLogo);
  container.querySelectorAll(".card-open-link").forEach((link) => {
    const card = link.closest(".website-card");
    const recordOpen = () => markSiteOpened(card?.dataset.siteId, card);
    link.addEventListener("click", recordOpen);
    link.addEventListener("auxclick", (event) => {
      if (event.button === 1) recordOpen();
    });
  });
}

function renderCategories() {
  const siteCategories = [...new Set(websites.map((site) => site.category))].sort();
  const categories = [
    "All",
    "Favourites",
    ...siteCategories.sort((a, b) => (a === "Tracking" ? -1 : b === "Tracking" ? 1 : a.localeCompare(b))),
  ];
  nav.innerHTML = categories
    .map((category) => {
      const count =
        category === "All"
          ? websites.length
          : category === "Favourites"
            ? websites.filter((site) => site.favorite).length
            : websites.filter((site) => site.category === category).length;
      const icon = categoryConfig[category]?.icon || "◇";
      return `<button class="category-button ${category === activeCategory ? "active" : ""}" data-category="${escapeHtml(category)}" type="button" aria-pressed="${category === activeCategory}"><span class="category-icon" aria-hidden="true">${icon}</span><span class="category-name">${category === "All" ? "All websites" : escapeHtml(category)}</span><span class="category-count">${count}</span></button>`;
    })
    .join("");
  $("#categoryOptions").innerHTML = siteCategories
    .map((category) => `<option value="${escapeHtml(category)}"></option>`)
    .join("");
}

function renderQuickSections() {
  const pinned = websites.filter((site) => site.favorite),
    favorites = pinned.slice(0, 5);
  grids.favorites.innerHTML = favorites.map((site) => renderCard(site)).join("");
  $("#favoritesEmpty").hidden = !!favorites.length;
  $("#favoritesCount").textContent = pinned.length > favorites.length
    ? `${favorites.length} of ${pinned.length} favourites`
    : pinned.length
      ? `${pinned.length} pinned`
      : "";
  hydrateCards(grids.favorites);
}

function renderLibrary() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = websites.filter((site) =>
    `${site.name} ${site.category} ${site.description || ""} ${siteDomain(site.url)}`.toLowerCase().includes(query),
  );
  visibleSites = matches.filter(
    (site) =>
      activeCategory === "All" ||
      (activeCategory === "Favourites" ? site.favorite : site.category === activeCategory),
  );
  const elsewhere = query ? matches.length - visibleSites.length : 0;
  if (sortMode === "name") visibleSites.sort((a, b) => a.name.localeCompare(b.name));
  if (sortMode === "category")
    visibleSites.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  if (sortMode === "favorites")
    visibleSites.sort((a, b) => Number(b.favorite) - Number(a.favorite) || a.name.localeCompare(b.name));
  if (sortMode === "recent")
    visibleSites.sort((a, b) => (Number(b.openedAt) || 0) - (Number(a.openedAt) || 0) || a.name.localeCompare(b.name));
  grids.all.innerHTML = visibleSites.map((site, index) => renderCard(site, index, true)).join("");
  hydrateCards(grids.all);
  grids.all.hidden = !visibleSites.length;
  emptyState.hidden = !!visibleSites.length;
  $("#emptyText").textContent = elsewhere
    ? `${elsewhere} ${elsewhere === 1 ? "website matches" : "websites match"} outside ${activeCategory}.`
    : "Try another filter or choose Add website to create a card.";
  $("#clearFilters").textContent = elsewhere ? "Search all websites" : "Show all websites";
  $("#clearFilters").dataset.keepSearch = elsewhere ? "true" : "";
  resultCount.textContent = `${visibleSites.length} ${visibleSites.length === 1 ? "website" : "websites"}`;
  filterLabel.textContent = query
    ? `Results for “${searchInput.value.trim()}”`
    : activeCategory === "All"
      ? "Complete collection"
      : activeCategory;
  clearSearch.hidden = !searchInput.value;
  const descriptions = {
    All: "Everything you use, ready to launch.",
    Favourites: "Your fastest route to the websites you use most.",
    Tracking: "Films, anime and games you’re keeping up with.",
    Media: "Music and media, collected in one place.",
    Productivity: "Tools for planning, writing and getting things done.",
    Development: "Your coding and development workspace.",
    Entertainment: "A quick route to downtime and discovery.",
    Creative: "Design and creative tools at your fingertips.",
  };
  $("#libraryTitle").textContent = query
    ? "Search results"
    : activeCategory === "All"
      ? "All websites"
      : activeCategory;
  $("#librarySubtitle").textContent = query
    ? `${visibleSites.length} ${visibleSites.length === 1 ? "match" : "matches"} ${activeCategory === "All" ? "across your library" : `in ${activeCategory}`}${elsewhere ? `, ${elsewhere} more elsewhere` : ""}.`
    : descriptions[activeCategory] || `Websites filed under ${activeCategory}.`;
  document.body.dataset.libraryView = query ? "search" : activeCategory.toLowerCase();
}

function renderAll() {
  if (
    !["All", "Favourites"].includes(activeCategory) &&
    !websites.some((site) => site.category === activeCategory)
  )
    activeCategory = "All";
  renderCategories();
  renderQuickSections();
  renderLibrary();
  const focusedView = activeCategory !== "All" || searchInput.value.trim();
  $("#favoritesSection").hidden = !!focusedView;
  $("#libraryCount").textContent = `${websites.length} ${websites.length === 1 ? "website" : "websites"}`;
  queueLogos();
}

function findSite(id) {
  return websites.find((site) => site.id === id);
}
function markSiteOpened(id, card = null) {
  syncLibrary();
  const site = findSite(id);
  if (!site) return;
  site.openedAt = Date.now();
  if (!saveLibrary()) return;
  if (card) {
    card.classList.add("is-launching");
    setTimeout(() => card.classList.remove("is-launching"), 450);
  }
  showToast(`Opening ${site.name}`);
  setTimeout(() => {
    if (sortMode === "recent") renderLibrary();
  }, 0);
}
function openSite(site) {
  if (!site) return;
  markSiteOpened(site.id);
  window.open(site.url, "_blank", "noopener,noreferrer");
}

function clearDropIndicators() {
  grids.all
    .querySelectorAll(".drop-before,.drop-after")
    .forEach((card) => card.classList.remove("drop-before", "drop-after"));
}
function moveSite(sourceId, targetId, placeAfter = false) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  syncLibrary();
  const sourceIndex = websites.findIndex((site) => site.id === sourceId);
  if (sourceIndex < 0) return;
  const [source] = websites.splice(sourceIndex, 1);
  const targetIndex = websites.findIndex((site) => site.id === targetId);
  if (targetIndex < 0) {
    websites.splice(sourceIndex, 0, source);
    return;
  }
  websites.splice(targetIndex + (placeAfter ? 1 : 0), 0, source);
  if (!saveLibrary()) return;
  renderAll();
  showToast(`${source.name} moved`);
}
function moveSiteByStep(id, direction) {
  syncLibrary();
  const visibleIndex = visibleSites.findIndex((site) => site.id === id),
    target = visibleSites[visibleIndex + direction];
  if (!target) return;
  const first = websites.findIndex((site) => site.id === id),
    second = websites.findIndex((site) => site.id === target.id);
  [websites[first], websites[second]] = [websites[second], websites[first]];
  if (!saveLibrary()) return;
  renderAll();
  showToast(`${findSite(id)?.name || "Website"} moved`);
  setTimeout(
    () =>
      [...grids.all.querySelectorAll(".website-card")]
        .find((card) => card.dataset.siteId === id)
        ?.querySelector(".card-drag")
        ?.focus(),
    0,
  );
}

function toggleFavorite(id) {
  syncLibrary();
  const site = findSite(id);
  if (!site) return;
  // Rendering replaces the star button, so remember which grid it was in
  // (the same card can be in the pinned row and the library) to put focus
  // back on that card's star afterwards.
  const active = document.activeElement,
    starCard = active?.closest?.(".website-card"),
    hadStarFocus =
      active?.classList.contains("card-star") && starCard?.dataset.siteId === id,
    starGrid =
      hadStarFocus && grids.favorites.contains(starCard)
        ? grids.favorites
        : grids.all;
  site.favorite = !site.favorite;
  if (!saveLibrary()) return;
  renderAll();
  if (hadStarFocus) (cardStarButton(id, starGrid) || cardStarButton(id))?.focus();
  showToast(site.favorite ? `${site.name} added to favourites` : `${site.name} removed from favourites`);
}

function cardStarButton(id, grid = document) {
  return [...grid.querySelectorAll(".website-card")]
    .find((card) => card.dataset.siteId === id)
    ?.querySelector(".card-star");
}

function cardMenuButton(id) {
  return [...document.querySelectorAll(".website-card")]
    .find((card) => card.dataset.siteId === id)
    ?.querySelector(".card-menu-button");
}
function openCardMenu(id, x, y, opener = null) {
  const site = findSite(id);
  if (!site) return;
  closeCardMenu();
  currentMenuSiteId = id;
  menuFromButton = !!opener;
  menuOpener = opener;
  cardMenu.querySelector('[data-action="favorite"]').firstChild.textContent = site.favorite
    ? "Remove favourite "
    : "Favourite ";
  cardMenu.hidden = false;
  const clamp = (value, max) => Math.max(12, Math.min(value, max - 12));
  cardMenu.style.left = clamp(x, innerWidth - cardMenu.offsetWidth) + "px";
  cardMenu.style.top = clamp(y, innerHeight - cardMenu.offsetHeight) + "px";
  if (opener) {
    opener.setAttribute("aria-expanded", "true");
    cardMenu.querySelector("button").focus();
  }
}
function closeCardMenu(restoreFocus = false) {
  const button = menuOpener?.isConnected ? menuOpener : currentMenuSiteId && cardMenuButton(currentMenuSiteId);
  button?.setAttribute("aria-expanded", "false");
  if (restoreFocus && menuFromButton) button?.focus();
  cardMenu.hidden = true;
  currentMenuSiteId = null;
  menuFromButton = false;
  menuOpener = null;
}

// Deletions and bookmark imports can be undone until the page is closed.
const undoStack = [];
function offerUndo(message, undo) {
  undoStack.push(undo);
  showToast(message, true);
}
function undoLast() {
  const undo = undoStack.pop();
  if (undo) undo();
}
function offerDeleteUndo(site, index) {
  offerUndo(`${site.name} deleted`, async () => {
    // Another tab may have cleaned up the images in the meantime.
    const inline = { ...site };
    for (const field of IMAGE_FIELDS) if (isImageRef(inline[field])) inline[field] = imageSource(inline[field]) || inline[field];
    const [restored] = await storeUploadedImages([inline]);
    syncLibrary();
    if (findSite(site.id)) return;
    websites.splice(Math.min(index, websites.length), 0, restored);
    if (!saveLibrary()) return;
    renderAll();
    cardMenuButton(site.id)?.focus();
    showToast(`${site.name} restored`);
  });
}

function showToast(message, undoable = false) {
  clearTimeout(toastTimer);
  (document.querySelector("dialog[open]") || document.body).append(toast);
  toast.textContent = message;
  toast.classList.toggle("has-action", undoable);
  if (undoable) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Undo";
    button.addEventListener("click", undoLast);
    toast.append(button);
  }
  toast.classList.add("visible");
  const hide = () => {
    // Do not take the button away while someone is using it.
    if (undoable && toast.matches(":hover, :focus-within")) toastTimer = setTimeout(hide, 1000);
    else {
      toast.classList.remove("visible", "has-action");
      toast.querySelector("button")?.remove();
    }
  };
  toastTimer = setTimeout(hide, undoable ? 10000 : 2400);
}
const mobileSidebarQuery = matchMedia("(max-width: 800px)");
function syncSidebarInert() {
  sidebar.inert = mobileSidebarQuery.matches && !sidebar.classList.contains("open");
}
function closeSidebar(returnFocus = false) {
  const wasOpen = sidebar.classList.contains("open");
  sidebar.classList.remove("open");
  scrim.classList.remove("visible");
  menuButton.setAttribute("aria-expanded", "false");
  syncSidebarInert();
  if (returnFocus && wasOpen && mobileSidebarQuery.matches) menuButton.focus();
}

function autoDescription(name) {
  return `Open ${name} from your WebDeck library.`;
}
// What the editor can change. Favourites and opening times are left to other tabs.
function editorFields(site) {
  return JSON.stringify(cleanSite({ ...site, favorite: false, openedAt: 0 }));
}
function openEditor(site = null) {
  if (site) {
    syncLibrary();
    const current = findSite(site.id);
    if (!current) return showToast(`${site.name} was deleted in another tab.`);
    site = current;
  }
  editingSite = site;
  editorNotice("");
  $("#dialogTitle").textContent = site ? "Edit website" : "Add website";
  $("#siteId").value = site?.id || "";
  $("#siteName").value = site?.name || "";
  $("#siteUrl").value = site?.url || "";
  $("#siteCategory").value = site?.category || "Productivity";
  $("#siteDescription").value = site && site.description !== autoDescription(site.name) ? site.description || "" : "";
  $("#siteColor").value = safeColor(site?.color);
  const mode = site ? logoMode(site) : "auto";
  const currentLogo = mode === "custom" ? site.logo : mode === "legacy" ? site.image : "";
  setLogoMode(mode === "legacy" ? "custom" : mode);
  $("#siteImage").value = currentLogo.startsWith("http") ? currentLogo : "";
  pickedLogoKind = mode === "custom" ? site.logoKind || "" : "";
  uploadedLogo = null;
  $("#logoCandidates").replaceChildren();
  $("#siteArtwork").value = site?.artwork?.startsWith("http") ? site.artwork : "";
  $("#siteImageFile").value = "";
  $("#siteArtworkFile").value = "";
  $("#lookupIcon").checked = false;
  updateLogoPreview();
  dialog.showModal();
  setTimeout(() => $("#siteName").focus(), 0);
}
function editorNotice(message) {
  $("#editorNotice").textContent = message;
  $("#editorNotice").hidden = !message;
}
// Compare the card being edited with the saved one. The first save after another
// tab changed it only explains what happened, so nothing is overwritten unnoticed.
function checkEditedSite() {
  if (!editingSite) return true;
  const current = findSite(editingSite.id);
  if (current && editorFields(current) === editorFields(editingSite)) {
    editingSite = current;
    return true;
  }
  editorNotice(
    current
      ? "This website was changed in another tab. Save again to replace those changes, or cancel to keep them."
      : "This website was deleted in another tab. Save again to add it back, or cancel to leave it deleted.",
  );
  if (current) editingSite = current;
  else editingSite = { ...editingSite, deleted: true };
  return false;
}
function closeEditor() {
  dialog.close();
  form.reset();
  editingSite = null;
  uploadedLogo = null;
  $("#logoCandidates").replaceChildren();
}

// ---- Logo picker in the website editor ----
let pickedLogoKind = "";
let uploadedLogo = null;
function setLogoMode(mode) {
  form.querySelector(`input[name="logoMode"][value="${mode}"]`).checked = true;
}
function currentLogoMode() {
  return form.querySelector('input[name="logoMode"]:checked')?.value || "auto";
}
// A card-shaped stand-in for the site being edited, used for the preview.
function draftLogoSite() {
  const base = editingSite || {},
    mode = currentLogoMode(),
    draft = { id: base.id || "", url: typedUrl(), image: genericIcon(base) };
  if (mode === "generic") draft.logo = "none";
  if (mode === "custom") {
    const previous = logoMode(base) === "custom" ? base.logo : logoMode(base) === "legacy" ? base.image : "";
    const typed = $("#siteImage").value.trim();
    draft.logo = uploadedLogo?.src || typed || previous || "";
    draft.logoKind = uploadedLogo ? uploadedLogo.kind : typed ? pickedLogoKind : base.logoKind;
    if (!draft.logo) draft.logo = "none";
  }
  return draft;
}
function logoStatus() {
  const mode = currentLogoMode(),
    origin = siteOrigin(typedUrl()),
    host = siteDomain(origin);
  if (mode === "generic") return "Using the built-in icon.";
  if (mode === "custom") {
    const draft = draftLogoSite();
    return draft.logo === "none" ? "Upload an image or enter its URL." : "Using your chosen logo.";
  }
  if (!websiteLogos) return "Website logos are turned off in Library tools. Showing the built-in icon.";
  if (!origin) return "Enter the website URL to find its logo.";
  const found = cachedLogo(origin);
  if (logoJobs.get(origin) === "queued") return `Looking for a logo on ${host}…`;
  if (found?.small) return `Only a small icon was found on ${host}. Choose Custom for a sharper logo.`;
  if (found) return `Using the logo from ${host}.`;
  return logoCache[origin] ? `No logo found on ${host}. Showing the built-in icon.` : `Looking for a logo on ${host}…`;
}
function updateLogoPreview() {
  const preview = $("#logoPreview"),
    draft = draftLogoSite();
  if (currentLogoMode() === "auto") queueLogo(siteOrigin(draft.url));
  preview.querySelector(".site-logo")?.remove();
  preview.querySelector(".logo-fallback").textContent = ($("#siteName").value.trim() || "?").charAt(0);
  preview.style.setProperty("--card-accent", safeColor($("#siteColor").value));
  const logo = renderLogo(draft);
  preview.classList.toggle("logo-missing", !logo);
  if (logo) {
    preview.insertAdjacentHTML("afterbegin", logo);
    watchLogo(preview.querySelector(".site-logo"));
  }
  $("#logoStatus").textContent = logoStatus();
}
// Uploaded logos with opaque corners are app-style tiles. Others get a light plate.
function uploadedLogoKind(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 32;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, 32, 32);
        const corners = [
          [0, 0],
          [31, 0],
          [0, 31],
          [31, 31],
        ].map(([x, y]) => context.getImageData(x, y, 1, 1).data[3]);
        resolve(corners.every((alpha) => alpha > 250) ? "tile" : "plate");
      } catch {
        resolve("plate");
      }
    };
    image.onerror = () => resolve("plate");
    image.src = src;
  });
}
async function findLogos() {
  const origin = siteOrigin(typedUrl()),
    list = $("#logoCandidates");
  if (!origin) return showToast("Enter the website URL first.");
  list.innerHTML = `<p class="logo-status">Searching ${escapeHtml(siteDomain(origin))}…</p>`;
  const candidates = logoCandidates(origin, $("#lookupIcon").checked);
  const results = await Promise.all(candidates.map(async (item) => ({ ...item, result: await probeLogo(item.src) })));
  if (siteOrigin(typedUrl()) !== origin || !dialog.open) return;
  forgetImages(results.filter((item) => !item.result && !item.label).map((item) => item.src));
  const found = results.filter((item) => item.result).sort((a, b) => b.result.size - a.result.size);
  if (!found.length) {
    list.innerHTML = `<p class="logo-status">No logos found. Upload one or paste its URL.</p>`;
    return;
  }
  list.innerHTML = found
    .map((item) => {
      const small = item.result.size < LOGO_SMALL,
        kind = small ? "plate" : item.kind,
        vector = /\.svg(\?|$)/i.test(item.src),
        size = vector ? "SVG" : `${item.result.width}×${item.result.height}`,
        name = item.label || decodeURIComponent(new URL(item.src).pathname.split("/").pop() || siteDomain(item.src));
      return `<button class="logo-candidate" type="button" data-src="${escapeHtml(item.src)}" data-kind="${kind}" aria-pressed="${item.src === $("#siteImage").value.trim()}" title="${escapeHtml(item.src)}"><span class="logo-candidate-art"><img class="${logoClass({ kind, small })}" src="${escapeHtml(item.src)}" alt="" referrerpolicy="no-referrer"></span><span><strong>${escapeHtml(size)}</strong><small>${escapeHtml(name)}</small></span></button>`;
    })
    .join("");
}
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadBitmap(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not read this image."));
    img.src = dataUrl;
  });
}

async function readImage(file, { maxDimension = 960, quality = 0.82 } = {}) {
  if (!file) return "";
  if (file.size > 5 * 1024 * 1024) throw new Error("Choose an image under 5 MiB.");
  const raw = await fileToDataUrl(file);
  if (!/^image\/(png|jpeg|webp)$/i.test(file.type)) return raw;
  try {
    const img = await loadBitmap(raw);
    const longest = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
    if (!longest) return raw;
    if (longest <= maxDimension && raw.length <= 200_000) return raw;
    const scale = Math.min(1, maxDimension / longest);
    const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return raw;
    ctx.drawImage(img, 0, 0, width, height);
    // JPEG has no alpha channel, so only use it when nothing is see-through.
    // Browsers that cannot encode WebP return a PNG here, which keeps alpha.
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let opaque = true;
    for (let i = 3; opaque && i < pixels.length; i += 4) opaque = pixels[i] === 255;
    const candidates = /^image\/jpeg$/i.test(file.type) ? [] : [canvas.toDataURL("image/webp", quality)];
    if (opaque) candidates.push(canvas.toDataURL("image/jpeg", quality));
    let best = raw;
    for (const candidate of candidates) {
      if (candidate.startsWith("data:image/") && candidate.length < best.length) best = candidate;
    }
    return best;
  } catch {
    return raw;
  }
}
// Complete an address typed without a scheme. "localhost:8000" looks like a
// scheme to the URL parser, so a host and port is recognised first. Anything
// else with a scheme is left for validateUrl to accept or refuse.
function completeUrl(value) {
  const typed = value.trim(),
    hostAndPort = /^(\[[0-9a-f:.]+\]|[^\s/?#:@]+):\d+(?=[/?#]|$)/i.test(typed);
  if (!typed || (!hostAndPort && /^[a-z][a-z0-9+.-]*:/i.test(typed))) return typed;
  const host = typed.split(/[/?#]/)[0].replace(/:\d+$/, "");
  const local = /^(localhost|127(\.\d+){3}|\[::1\])$/i.test(host);
  // A single word is more likely a typing slip than a website.
  if (!local && !hostAndPort && !host.includes(".")) return typed;
  return `${local ? "http" : "https"}://${typed}`;
}
function typedUrl() {
  return completeUrl($("#siteUrl").value);
}
function validateUrl(value) {
  try {
    const url = new URL(value);
    if (url.username || url.password || !/^https?:$/.test(url.protocol)) throw new Error();
    return url.href;
  } catch {
    throw new Error("Enter an http or https website address, such as example.com, without a username or password.");
  }
}

let savingSite = false;
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (savingSite) return;
  savingSite = true;
  try {
    syncLibrary();
    if (!editingSite?.deleted && !checkEditedSite()) return;
    const url = validateUrl(typedUrl());
    const duplicate = !editingSite && websites.find((site) => site.url === url);
    if (duplicate && !confirm(`${duplicate.name} is already in your library. Add it anyway?`)) return;
    const [uploadedIcon, uploadedArtwork] = await Promise.all([
      readImage($("#siteImageFile").files[0], { maxDimension: 256, quality: 0.85 }),
      readImage($("#siteArtworkFile").files[0], { maxDimension: 960, quality: 0.82 }),
    ]);
    if (!dialog.open) return;
    const existing = editingSite || {};
    const typedCategory = $("#siteCategory").value.trim();
    if (isReservedCategory(typedCategory)) throw new Error("Choose a category other than All or Favourites.");
    const chosenColor = $("#siteColor").value;
    const mode = uploadedIcon ? "custom" : currentLogoMode(),
      existingMode = logoMode(existing),
      typedLogo = $("#siteImage").value.trim();
    let logo = "",
      logoKind = "";
    if (mode === "custom") {
      const previous =
        existingMode === "custom" ? existing.logo : existingMode === "legacy" ? existing.image : "";
      logo = uploadedIcon || typedLogo || previous;
      if (!logo) throw new Error("Upload a logo or enter its URL, or choose Website logo.");
      logoKind = uploadedIcon
        ? uploadedLogo?.kind || "plate"
        : typedLogo
          ? pickedLogoKind
          : existing.logoKind || "";
    }
    if (mode === "generic") logo = "none";
    const [updated] = await storeUploadedImages([cleanSite({
      id: existing.id || `site-${Date.now()}`,
      name: $("#siteName").value.trim(),
      url,
      category: resolveCategoryName(typedCategory),
      image: genericIcon(existing),
      logo,
      logoKind,
      artwork:
        uploadedArtwork ||
        $("#siteArtwork").value.trim() ||
        (existing.artwork?.startsWith("http") ? "" : existing.artwork) ||
        "",
      color: chosenColor,
      secondary: existing.secondary || chosenColor,
      tertiary: existing.tertiary || chosenColor,
      description: $("#siteDescription").value.trim() || autoDescription($("#siteName").value.trim()),
      favorite: existing.favorite || false,
      openedAt: existing.openedAt || 0,
    })]);
    if (!dialog.open) return;
    syncLibrary();
    if (!existing.deleted && !checkEditedSite()) return;
    const saved = existing.id && findSite(existing.id);
    if (saved) {
      updated.favorite = saved.favorite;
      updated.openedAt = saved.openedAt;
    }
    if (saved) websites = websites.map((site) => (site.id === existing.id ? updated : site));
    else websites.push(updated);
    if (!saveLibrary()) return;
    activeCategory = "All";
    searchInput.value = "";
    closeEditor();
    renderAll();
    showToast(existing.id ? "Website updated" : "Website added to WebDeck");
  } catch (error) {
    showToast(error.message || "Could not save this website.");
  } finally {
    savingSite = false;
  }
});

document.addEventListener("click", (event) => {
  const dragHandle = event.target.closest(".card-drag");
  if (dragHandle) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  const star = event.target.closest(".card-star");
  if (star) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(star.closest(".website-card").dataset.siteId);
    return;
  }
  const menuButtonTarget = event.target.closest(".card-menu-button");
  if (menuButtonTarget) {
    event.preventDefault();
    event.stopPropagation();
    const card = menuButtonTarget.closest(".website-card"),
      rect = menuButtonTarget.getBoundingClientRect();
    openCardMenu(card.dataset.siteId, rect.right - 180, rect.bottom + 6, menuButtonTarget);
    return;
  }
  if (!event.target.closest("#cardMenu")) closeCardMenu();
});

document.addEventListener("contextmenu", (event) => {
  const card = event.target.closest(".website-card");
  if (!card) return;
  event.preventDefault();
  openCardMenu(card.dataset.siteId, event.clientX, event.clientY);
});

grids.all.addEventListener("dragstart", (event) => {
  const handle = event.target.closest(".card-drag"),
    card = handle?.closest(".website-card.is-movable");
  if (!card) return;
  draggedSiteId = card.dataset.siteId;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedSiteId);
  requestAnimationFrame(() => card.classList.add("is-dragging"));
});
grids.all.addEventListener("dragover", (event) => {
  const target = event.target.closest(".website-card.is-movable");
  if (!target || target.dataset.siteId === draggedSiteId) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  clearDropIndicators();
  const rect = target.getBoundingClientRect(),
    middleBand =
      event.clientY > rect.top + rect.height * 0.3 && event.clientY < rect.bottom - rect.height * 0.3;
  const placeAfter = middleBand
    ? event.clientX > rect.left + rect.width / 2
    : event.clientY > rect.top + rect.height / 2;
  target.classList.add(placeAfter ? "drop-after" : "drop-before");
});
grids.all.addEventListener("drop", (event) => {
  const target = event.target.closest(".website-card.is-movable");
  if (!target) return;
  event.preventDefault();
  const placeAfter = target.classList.contains("drop-after");
  clearDropIndicators();
  moveSite(draggedSiteId, target.dataset.siteId, placeAfter);
  draggedSiteId = null;
});
grids.all.addEventListener("dragend", () => {
  grids.all.querySelector(".is-dragging")?.classList.remove("is-dragging");
  clearDropIndicators();
  draggedSiteId = null;
});
grids.all.addEventListener("keydown", (event) => {
  const handle = event.target.closest(".card-drag");
  if (!handle || !["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  moveSiteByStep(
    handle.closest(".website-card").dataset.siteId,
    ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1,
  );
});

cardMenu.addEventListener("click", (event) => {
  const action = event.target.closest("button")?.dataset.action,
    site = findSite(currentMenuSiteId);
  if (!action || !site) return;
  const fromButton = menuFromButton,
    cardIndex = [...grids.all.children].findIndex((card) => card.dataset.siteId === site.id);
  closeCardMenu(true);
  // Keep focus on the card's button once the grid is rebuilt.
  const refocus = () => fromButton && (cardMenuButton(site.id) || searchInput).focus();
  if (action === "open") openSite(site);
  if (action === "favorite") {
    toggleFavorite(site.id);
    refocus();
  }
  if (action === "edit") openEditor(site);
  if (action === "move") {
    const typed = prompt(`Move ${site.name} to which category?`, site.category)?.trim();
    if (!typed) return refocus();
    syncLibrary();
    const current = findSite(site.id);
    if (!current) return showToast(`${site.name} was deleted in another tab.`);
    if (isReservedCategory(typed)) return showToast("Choose another category name.");
    const category = resolveCategoryName(typed);
    current.category = category;
    if (!saveLibrary()) return;
    renderAll();
    refocus();
    showToast(`${site.name} moved to ${category}`);
  }
  if (action === "delete") {
    syncLibrary();
    const deleted = findSite(site.id),
      index = websites.indexOf(deleted);
    if (!deleted) return;
    websites = websites.filter((item) => item.id !== site.id);
    if (!saveLibrary()) return;
    renderAll();
    if (fromButton) {
      const cards = [...grids.all.children];
      (cards[Math.min(cardIndex, cards.length - 1)]?.querySelector(".card-menu-button") || searchInput).focus();
    }
    offerDeleteUndo(deleted, index);
  }
});
cardMenu.addEventListener("keydown", (event) => {
  const items = [...cardMenu.querySelectorAll("button")],
    index = items.indexOf(document.activeElement);
  // Tab closes the menu and lets the browser move on from the ••• button.
  if (event.key === "Escape" || event.key === "Tab") {
    if (event.key === "Escape") event.preventDefault();
    closeCardMenu(true);
    return;
  }
  const next = {
    ArrowDown: (index + 1) % items.length,
    ArrowUp: (index - 1 + items.length) % items.length,
    Home: 0,
    End: items.length - 1,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  items[next].focus();
});

nav.addEventListener("click", (event) => {
  const button = event.target.closest(".category-button");
  if (!button) return;
  // Rendering replaces the category buttons, so remember whether this one
  // had keyboard focus to keep focus on the selected category afterwards.
  const hadFocus = document.activeElement === button,
    narrow = mobileSidebarQuery.matches,
    sidebarWasOpen = sidebar.classList.contains("open");
  activeCategory = button.dataset.category;
  renderAll();
  closeSidebar(hadFocus);
  if (hadFocus && narrow && !sidebarWasOpen) menuButton.focus();
  if (hadFocus && !narrow)
    [...nav.querySelectorAll(".category-button")]
      .find((item) => item.dataset.category === activeCategory)
      ?.focus();
});
sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  savePreferences();
  renderLibrary();
});
densityToggle.addEventListener("click", () => {
  compactView = !compactView;
  savePreferences();
  applyViewPreferences();
});
$("#libraryToolsButton").addEventListener("click", openLibraryTools);
$("#websiteLogosToggle").addEventListener("change", (event) => {
  websiteLogos = event.target.checked;
  $("#refreshLogosButton").disabled = !websiteLogos;
  savePreferences();
  renderAll();
  showToast(websiteLogos ? "Website logos turned on" : "Showing built-in icons only");
});
$("#refreshLogosButton").addEventListener("click", async () => {
  await clearLogoCache();
  renderAll();
  showToast("Looking for website logos again");
});
form.addEventListener("change", (event) => {
  if (event.target.name === "logoMode" || ["siteUrl", "siteColor", "siteName"].includes(event.target.id))
    updateLogoPreview();
  if (event.target.id === "siteUrl") $("#logoCandidates").replaceChildren();
  if (event.target.id === "siteImage") {
    pickedLogoKind = "";
    if (event.target.value.trim()) setLogoMode("custom");
    updateLogoPreview();
  }
});
$("#siteImage").addEventListener("input", (event) => {
  if (event.target.value.trim()) setLogoMode("custom");
});
$("#siteImageFile").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  uploadedLogo = null;
  if (file) {
    setLogoMode("custom");
    try {
      const src = await readImage(file);
      if (event.target.files[0] !== file) return;
      uploadedLogo = { src, kind: await uploadedLogoKind(src) };
    } catch (error) {
      showToast(error.message || "Could not read that image.");
    }
  }
  updateLogoPreview();
});
$("#findLogosButton").addEventListener("click", findLogos);
$("#logoCandidates").addEventListener("click", (event) => {
  const choice = event.target.closest(".logo-candidate");
  if (!choice) return;
  $("#siteImage").value = choice.dataset.src;
  $("#siteImageFile").value = "";
  uploadedLogo = null;
  pickedLogoKind = choice.dataset.kind;
  setLogoMode("custom");
  $("#logoCandidates")
    .querySelectorAll(".logo-candidate")
    .forEach((button) => button.setAttribute("aria-pressed", String(button === choice)));
  updateLogoPreview();
});
$("#toolsClose").addEventListener("click", closeLibraryTools);
$("#exportLibraryButton").addEventListener("click", exportLibrary);
$("#downloadOriginalButton").addEventListener("click", downloadOriginalData);
$("#discardDataButton").addEventListener("click", discardUnreadableData);
$("#importLibraryInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) importLibrary(file);
});
function bindBackdropClose(target, close) {
  let pressedOnBackdrop = false;
  target.addEventListener("pointerdown", (event) => {
    pressedOnBackdrop = event.target === target;
  });
  target.addEventListener("click", (event) => {
    if (pressedOnBackdrop && event.target === target) close();
    pressedOnBackdrop = false;
  });
}
bindBackdropClose(toolsDialog, closeLibraryTools);
$("#importBookmarksInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) chooseBookmarks(file);
});
$("#bookmarkFolders").addEventListener("change", updateBookmarkCount);
$("#allBookmarks").addEventListener("change", (event) => {
  $("#bookmarkFolders")
    .querySelectorAll("input")
    .forEach((input) => (input.checked = event.target.checked));
  updateBookmarkCount();
});
$("#addBookmarksButton").addEventListener("click", addBookmarks);
$("#bookmarksClose").addEventListener("click", closeBookmarks);
$("#cancelBookmarksButton").addEventListener("click", closeBookmarks);
bindBackdropClose($("#bookmarksDialog"), closeBookmarks);
menuButton.addEventListener("click", () => {
  const opening = !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", opening);
  scrim.classList.toggle("visible", opening);
  menuButton.setAttribute("aria-expanded", String(opening));
  syncSidebarInert();
  if (opening) {
    (sidebar.querySelector(".category-button.active") || sidebar.querySelector(".category-button"))?.focus();
  } else if (mobileSidebarQuery.matches) {
    menuButton.focus();
  }
});
scrim.addEventListener("click", () => closeSidebar(true));
mobileSidebarQuery.addEventListener("change", () => {
  if (!mobileSidebarQuery.matches) closeSidebar();
  else syncSidebarInert();
});
searchInput.addEventListener("input", renderAll);
searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing || event.repeat || !searchInput.value.trim()) return;
  event.preventDefault();
  openSite(visibleSites[0]);
});
clearSearch.addEventListener("click", (event) => {
  event.stopPropagation();
  searchInput.value = "";
  renderAll();
  searchInput.focus();
});
$(".search-box").addEventListener("click", (event) => {
  if (window.innerWidth <= 800) {
    event.currentTarget.classList.add("open");
    searchInput.focus();
  }
});
$("#addSiteButton").addEventListener("click", () => openEditor());
$("#dialogClose").addEventListener("click", closeEditor);
$("#cancelSiteButton").addEventListener("click", closeEditor);
bindBackdropClose(dialog, closeEditor);
$("#clearFilters").addEventListener("click", (event) => {
  activeCategory = "All";
  if (!event.currentTarget.dataset.keepSearch) searchInput.value = "";
  renderAll();
});

document.addEventListener("keydown", (event) => {
  if (
    (event.ctrlKey || event.metaKey) &&
    !event.shiftKey &&
    !event.altKey &&
    event.key.toLowerCase() === "z" &&
    undoStack.length &&
    !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) &&
    !document.querySelector("dialog[open]")
  ) {
    event.preventDefault();
    undoLast();
    return;
  }
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  const menuOpen = !cardMenu.hidden;
  if (event.key === "/" && !typing && !menuOpen && !document.querySelector("dialog[open]")) {
    event.preventDefault();
    $(".search-box").classList.add("open");
    searchInput.focus();
    return;
  }
  if (/^[1-9]$/.test(event.key) && !event.repeat && !typing && !menuOpen && !document.querySelector("dialog[open]")) {
    const site = visibleSites[Number(event.key) - 1];
    if (site) {
      event.preventDefault();
      openSite(site);
    }
    return;
  }
  if (event.key === "Escape") {
    closeCardMenu(true);
    closeSidebar(true);
    if (dialog.open) closeEditor();
    if (toolsDialog.open) closeLibraryTools();
    searchInput.blur();
    $(".search-box").classList.remove("open");
  }
});

function updateGreeting() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const heading = $("#greeting");
  const text = `${greeting}.`;
  if (heading.textContent !== text) heading.textContent = text;
}
// A pinned tab can stay open across noon and 18:00, so refresh the greeting
// when the tab is shown again and once a minute while it stays on screen.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateGreeting();
});
setInterval(updateGreeting, 60000);
// Other open tabs report their changes here. The category, search and any
// unsaved edits in this tab stay as they are.
addEventListener("storage", (event) => {
  if (event.storageArea !== localStorage) return;
  if (event.key === PREFERENCES_KEY || event.key === null) {
    syncPreferences();
    renderAll();
  }
  if (event.key === STORAGE_KEY || event.key === null) {
    syncLibrary();
    if (toolsDialog.open)
      $("#backupCount").textContent = `${websites.length} ${websites.length === 1 ? "website" : "websites"} ready`;
  }
});

updateGreeting();
applyViewPreferences();
syncSidebarInert();
(async () => {
  // Wait for uploaded images only when a card uses one, so cards never flash a fallback.
  if (imageRefs(websites).length) await loadUploadedImages(websites);
  renderAll();
  await migrateInlineImages();
  await removeUnusedImages();
})();
if (!storageLocked && storedSnapshot === null) {
  $("#librarySubtitle").textContent =
    "Star a favourite or add a website. Use Library tools to back up this browser’s collection.";
}
addEventListener("online", queueLogos);
// Offline cache for the app and website logos. Needs HTTPS or localhost.
if ("serviceWorker" in navigator && isSecureContext && /^https?:$/.test(location.protocol))
  navigator.serviceWorker.register("sw.js").catch(() => {});
