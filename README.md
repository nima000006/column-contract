# Column Contract
Run the build below, then open `dist/Column-Contract.html` directly in a modern browser. No server, Figma login, uploads, OCR or persistent storage. The optional local PNG/JPEG/WebP is rendered through a temporary blob URL and only for reference. Use synthetic or authorized screenshots; nothing is sent over the network.

The example shows the same identifiers and API fields in two different logical sequences. RTL puts the first logical column on the right, and LTR puts it on the left. Switch direction, reorder either list or intentionally edit an API field. The comparison keys by stable ID, reports differences independently from order, and ignores translated labels. IDs may be edited deliberately; keep them stable when translating. Export both typed contracts together. Synthetic row values are illustrative; unknown fields display a dash. Preview direction is not exported.

Node 22.18+:
    npm ci
    npm run check
    npm run build
    npm test
    npx playwright install chromium
    npm run browser-test

On Windows use npm.cmd / npx.cmd in PowerShell if needed. If CHROMIUM_PATH points to an existing local Chromium executable, the browser test uses it instead. No Windows/Safari or screen-reader verification is claimed.
