# Changelog

## Unreleased

- Import bookmarks from Chrome, Edge, Firefox or Safari, with a choice of folders.
- Press Enter in search to open the first result.
- Deleting a card no longer asks first. It can be undone instead.
- Cards have an editable description.
- Addresses can be typed without `https://`, and adding a website twice asks first.
- The favourites count includes every favourite, and search says which category it looked in.
- Open WebDeck tabs stay in sync instead of becoming read-only, and editing conflicts are explained before anything is replaced.
- A card that cannot be read no longer locks the whole library. It is hidden and kept, and Library tools can download the original data.
- Uploaded logos and artwork moved from `localStorage` to IndexedDB, so they no longer use up the library’s space. Existing uploads move automatically. Version 0.2.0 cannot read a library after its uploads have moved, so export a backup first if you self-host and might go back.
- Large uploads are scaled down before they are saved.
- Added Recently opened sorting. Search includes website domains.
- The card menu works from the keyboard, the closed mobile menu can no longer be reached with Tab, and small text has more contrast.
- Category names match existing ones whatever their letter case. Dragging a text selection out of a dialog no longer closes it.

## 0.2.0 · Website logos

- Cards show each website’s own logo, preferring high-resolution app icons over small favicons. Logos load from the website without a referrer and nothing is bundled.
- Added a Logo section to the editor: automatic website logo, a custom upload or URL, a list of the logos a site offers, or the built-in icon.
- Missing, broken and unreachable logos fall back to the built-in illustration or an initial. A logo that stops loading is looked up again.
- Lookups are cached in the browser and a service worker keeps the app and its logos available offline.
- Library tools can turn website logos off or refresh them. Existing cards, custom icons and backups are unchanged.

## 0.1.0 · Public beta

- First packaged version of the 17-site library with search, favourites, categories, four sort modes, compact view, drag and keyboard ordering, custom artwork and JSON backups.
- Made the greeting generic, added first-use guidance and fixed installation under a subdirectory.
- Preserved empty libraries and existing v3 edits. Failed saves roll back. Unreadable libraries open read-only.
- Validated saved and imported destinations, kept shortcut numbers on the main grid and corrected menu positioning.
- Bundled Manrope and made external favicon lookup optional for new cards.
- Replaced service logos with original illustrations and kept earlier local icon paths compatible.
