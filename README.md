# Engineering Portfolio

The public face of **S.E.E.L.E (AgentOS)**, my private multi-agent workspace: a single page listing my projects in quant research, AI agents and tools, data science for agriculture, and apps.

**Live site:** https://krazysnipeoof.github.io/engineering-portfolio/

## How it works

- `index.html` is a static page with no build step. It reads `projects.js`.
- `projects.js` holds three lists: `projects` (software), `hardware` and `prints` (3D prints). Edit it to add, remove or reword projects. `status: "public"` adds a link to the code; `status: "private"` shows the card without one. `featured: true` puts a card at the top.
- `node scripts/sync.mjs` refreshes language, last-push date and stars for public repos from the GitHub API.

To preview locally, open `index.html` in a browser.
