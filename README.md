# Lion Gatekeeper

Premium React + Vite landing website for `liongatekeeper.com`, a privacy-first productivity and website blocker platform.

## Stack

- React.js + Vite
- Tailwind CSS
- Framer Motion
- Lucide React Icons
- Vercel-ready routing and caching config

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build

```bash
npm run build
```

The production output is generated in `dist/`.

## Chrome Extension

The Chrome extension source lives in `extension/`.

To test locally:

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select the `extension` folder.

To create a distributable ZIP:

```bash
npm run extension:zip
```

The ZIP is created at `release/lion-gatekeeper-extension.zip`.

## Deploy on Vercel

Import the repository into Vercel and use the defaults:

- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` includes SPA rewrites and long-lived asset caching.
