# Using WebDeck

Select a category in the sidebar, or open the menu on a narrow screen. Search matches names, categories, descriptions and domains within the current category. If other categories also have matches, WebDeck says so. Press **Enter** in the search field to open the first result. Use **All websites** and clear the query to return to the full grid. Compact changes card size. Sorting and density persist in this browser, and exported preferences keep your sort choice. Choose **Recently opened** to put the last site you opened first. Sites you have never opened follow in alphabetical order. Opening a site with a middle-click also moves it to the top. Right-clicking to open the card menu leaves the order unchanged.

Choose **Library order** to rearrange cards. Drag the dotted handle before or after a neighbour, or focus it with Tab and press an arrow key to swap with the previous or next visible card. The pinned row follows library order.

| Key | Action |
| --- | --- |
| / | Focus search |
| Enter | Open the first result while searching |
| Ctrl+Z / ⌘Z | Undo the last delete or bookmark import when outside an input or dialog |
| Esc | Leave search or dismiss an open dialog, menu or sidebar |
| 1–9 | Open the numbered visible result when outside an input or dialog |
| ↑ ↓ Home End | Move between the items of an open card ••• menu. Esc or Tab closes it and returns to the ••• button |

Use **Add website** with an address such as `example.com`. WebDeck adds `https://` when you leave it out, or `http://` for localhost. If the address is already in your library, it asks before adding a second card. Addresses that differ only in `http`/`https`, a leading `www.`, a trailing slash or an empty `#` count as the same website for this question and for bookmark import, but the address you save is never changed. The optional description appears on the card and is included in search. Type a new category or select one. All and Favourites are reserved. Remote artwork contacts its provider when displayed.

## Logos

Cards show each website’s own logo. WebDeck asks the website for its standard icons, preferring a large app icon over a small favicon, and keeps the result in this browser. Starter cards also know where their services publish high-resolution icons. Requests go only to the website (or the icon host it uses) and carry no referrer.

The **Logo** section of the editor offers three choices:

- **Website logo** looks the logo up automatically. This is the default.
- **Custom** uses an image you upload (up to 5 MiB) or a logo URL. Large PNG, JPEG and WebP uploads are scaled down before they are saved. **Find logos on this website** lists the icons the site offers with their sizes. Select one to use it. Tick **Also ask Google** to include Google’s favicon service, which shares the website origin with Google.
- **Generic icon** shows the built-in illustration, or an initial for your own cards.

If a logo is missing, fails to load or the website is unreachable, the card shows the built-in illustration or an initial instead. A logo that stops loading is looked up again. Logos you have already seen stay available offline.

Open **Library tools** to turn **Website logos** off, which stops all automatic lookups, or choose **Refresh logos** to look every logo up again. Icons you chose before this feature keep working unchanged.

Right-click a card or use **•••** for launch, favourite, edit, move and delete actions. Deleting is immediate. Choose **Undo** in the message or press Ctrl+Z to bring the card back. Undo lasts until you close or reload the page. Deleting the last card leaves the library empty.

## Import browser bookmarks

Export your bookmarks to an HTML file from Chrome, Edge, Firefox or Safari. Then open **Library tools → Import bookmarks** and choose the folders you want. Each folder becomes a category. Websites already in your library, repeats, bookmarklets and browser pages are left out, and you can undo the import. With website logos on, WebDeck contacts each added website to find its logo.

## Backups

Open **Library tools → Export backup** and store the JSON privately. **Import & merge** accepts a WebDeck export or an array of cards. Exact ID matches take priority, followed by normalised URL matches. Other cards stay in place. A backup with preferences also restores the sort, density and website logo setting. Logo choices travel with each card. Export first if you might need to undo changes. Imports are limited to 100 MiB and browser storage quotas still apply. Cards in the file that cannot be read are skipped, and WebDeck tells you how many.

Uploaded logos and artwork are kept in the browser's IndexedDB storage, separately from your cards. Backups include them, so one file restores everything.

## Using several tabs

Changes appear in every open WebDeck tab straight away. Each tab keeps its own category, search and unsaved edits. If the website you are editing was changed or deleted in another tab, WebDeck explains that and asks you to save again before it replaces anything.

## If some saved data cannot be read

WebDeck hides the affected cards, keeps them in storage and lets you use the rest of the library. If nothing can be read, it shows the starter websites read-only. In both cases open **Library tools** and choose **Download original data** to keep a copy, then **Remove unreadable** or **Start again**.
