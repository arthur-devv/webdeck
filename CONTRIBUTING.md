# Contributing to WebDeck

Thanks for helping improve WebDeck. Bug reports, tests, documentation and code are all welcome, and no previous open-source experience is needed.

Submit only work you can share under the [MIT licence](LICENSE). Provide authorship and licence details for artwork. Do not include third-party logos or personal data.

## Find something to work on

- [**Good first issues**](https://github.com/arthur-devv/webdeck/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22+no%3Aassignee) are small, self-contained and list the files involved.
- [**Help wanted**](https://github.com/arthur-devv/webdeck/issues?q=is%3Aopen+is%3Aissue+label%3A%22help+wanted%22+no%3Aassignee) issues are larger or need more context.
- Filter by area with the [accessibility](https://github.com/arthur-devv/webdeck/labels/accessibility), [testing](https://github.com/arthur-devv/webdeck/labels/testing), [performance](https://github.com/arthur-devv/webdeck/labels/performance) and [documentation](https://github.com/arthur-devv/webdeck/labels/documentation) labels.

Issues labelled **bug** describe behaviour that has been reproduced. Issues labelled **enhancement** are proposed improvements, so the details are open to discussion.

Comment on an issue before you start so two people don't work on the same thing. If you stop, say so and someone else can pick it up. For broad changes or new features without an issue, start a [Discussion](https://github.com/arthur-devv/webdeck/discussions) first.

## Code layout

WebDeck is a static site with no build step or runtime dependencies.

| File | Contents |
| --- | --- |
| `index.html` | Page structure, the website editor and Library tools dialogs |
| `style.css` | All presentation |
| `script.js` | Starter data, local storage, rendering, logos and event handlers |
| `sw.js` | Service worker for the offline cache |
| `tests/library.cjs` | Browser tests for the library, editor, backups and storage edge cases |
| `tests/logos.cjs` | Browser tests for website logos, using fake local websites |
| `tests/storage.cjs` | Browser tests for several tabs, unreadable cards and uploaded images |

Keep the `webdeck-library-v3` storage format compatible. People's existing libraries must keep loading. Uploaded images live in the `webdeck-uploads-v1` IndexedDB database, and cards refer to them as `idb:…`.

## Run WebDeck locally

Follow [Local hosting](INSTALL.md#run) in a checkout: run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository folder and open http://127.0.0.1:8000/. Edit the files and refresh. Use a fresh browser profile or a private window when you change starter data.

## Run the tests

You need Node.js 20 or later and npm.

```sh
npm ci
npx playwright install chromium firefox
npm test
```

The Tests workflow runs the browser suites in Chromium, Firefox and WebKit on every pull request. Locally, `npm test` checks the JavaScript syntax and runs the Chromium and Firefox suites. Run `ENGINE=webkit npm test` for the WebKit check. Tests start a temporary loopback server under a subdirectory and use disposable profiles. `tests/logos.cjs` serves fake websites on other loopback ports, so no test contacts a real service.

Useful options:

- `ENGINE=chromium npm test` runs a single browser (`chromium`, `firefox` or `webkit`). Install WebKit first with `npx playwright install webkit`.
- `SCREENSHOTS=1 npm test` refreshes the two README images from Chromium.
- `WEBDECK_ROOT=<folder> npm test` tests an extracted release archive. Build one with `python3 scripts/package.py` (Python 3.10+). The archives and `SHA256SUMS` are written to `dist`.

The Safari smoke test in `tests/safari.py` needs macOS with Safari automation enabled.

## Testing requirements

- Bug fixes include a test that fails before the fix and passes after it.
- New behaviour includes tests for the main path and important edge cases.
- Use `example.com` and synthetic cards in fixtures. Never use real libraries, backups or personal URLs.
- Run `npm test` before opening a pull request and mention the browsers you ran it in.

Every pull request and every push to `main` runs the **Tests** workflow, which runs `npm test` in Chromium and Firefox on Linux. A pull request is ready to merge when that check passes and a maintainer has approved it in a GitHub review (see [Review workflow](#review-workflow)).

## Pull requests

- Keep each pull request focused on one issue, and link it with `Fixes #123`.
- Explain how to reproduce the original behaviour and how you checked the change.
- Update the user guide, README or INSTALL.md when you change visible behaviour.
- Include screenshots for visual changes, taken with the starter deck only.

The pull request template has a short checklist. Report security concerns [privately](SECURITY.md), never in public issues.

## Review workflow

Every open pull request carries one status label so anyone can see where it stands. The labels only summarise. GitHub's own review state (**Approved**, **Changes requested**) and the check results on the pull request are the source of truth. If a label disagrees with them, trust GitHub and fix the label.

| Label | Meaning |
| --- | --- |
| [`in progress`](https://github.com/arthur-devv/webdeck/labels/in%20progress) | A draft, or the author is still working on it. Not ready for review. |
| [`under review`](https://github.com/arthur-devv/webdeck/labels/under%20review) | Ready for review, waiting for or receiving a maintainer's review. |
| [`changes requested`](https://github.com/arthur-devv/webdeck/labels/changes%20requested) | A maintainer submitted a GitHub review that requests changes. |
| [`approved`](https://github.com/arthur-devv/webdeck/labels/approved) | A maintainer approved it in a GitHub review and all checks pass. |
| [`on hold`](https://github.com/arthur-devv/webdeck/labels/on%20hold) | Paused by a maintainer. The reason is in a comment. |

### For contributors

Maintainers set the labels, so you don't need to. Open your pull request as a draft while you are still working on it, and mark it **Ready for review** when it is done. After a review that requests changes, push your fixes, reply to the comments and use **Re-request review**. Your pull request then goes back to `under review`.

### For maintainers

- Keep exactly one status label on each open pull request. When the status changes, remove the old label in the same edit as you add the new one.
- Label a pull request only with the status it has now:
  - `in progress`: it is a draft, or the author has said it isn't ready.
  - `under review`: it is ready for review, or the author has pushed changes and asked for another review.
  - `changes requested`: only after you submit a GitHub review with **Request changes**.
  - `approved`: only after you submit a GitHub review with **Approve** and every check has passed.
  - `on hold`: you have paused it deliberately and left a comment saying why and what would resume it.
- Approve and request changes with GitHub's review feature, never with a label alone. Merging depends on an approving review and passing checks, not on the label.
- If new commits arrive or a check fails after approval, move the pull request back to `under review` until it is reviewed again and the checks pass.
- When taking a pull request off hold, replace `on hold` with the label that matches its GitHub review state.
- Checks for a first-time contributor's pull request wait for a maintainer to approve the workflow run. Approve the run after reading the changes, and don't treat checks that haven't run as passing.
- Remove the status label when a pull request is merged or closed.
- Status labels are for pull requests only. Issues are claimed by commenting on them.

## Maintainer workflows

**Packaged browser checks** runs only when started from the Actions tab. **WebDeck website** also runs by itself.

- **Packaged browser checks** builds the ZIP and runs the suite on Windows (Chromium) and macOS (WebKit and Safari). The archive name comes from the version in `package.json`.
- **WebDeck website** tests and stages a GitHub Pages artifact from the same files as the self-hosting archives. It deploys every push to `main` once the **Tests** workflow passes, so merging a pull request publishes it. You can also start it by hand: leave **publish** unchecked to stage without deploying, or run it on `main` with **publish** checked to deploy. Pages must use GitHub Actions as its source.

Node and Python are build and test tools only. They are not needed to use WebDeck.
