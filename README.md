# revival27.hu

Static site with a Git-based CMS ([Sveltia CMS](https://github.com/sveltia/sveltia-cms), Decap-compatible).

## How it works

- Editable content lives in `content/*.json` (home page texts, team, references).
- `templates/index.njk` + `content/*.json` → `index.html` (`npm run build`).
- **Do not edit `index.html` directly**: it is generated. Edit the template or the content.
- The other pages (`szechenyi.html`, `heimdall-en.html`, `gpu-compute.html`, `CRM27-landing/`) are still plain HTML.

## Why Sveltia CMS (and not Netlify / Decap CMS)

Netlify CMS was renamed to **Decap CMS** in 2023. **Sveltia CMS** is a modern successor that reads the same `admin/config.yml` format, so switching to Decap only means changing the script in `admin/index.html`. Sveltia was chosen because:

- it can sign in to GitHub with a personal access token, so no OAuth server or Netlify hosting is needed (the site runs on our own nginx server);
- its **Work with Local Repository** mode edits local files without an extra proxy server;
- it is faster and has a more modern UI.

A "Sign in with GitHub" button would need a small OAuth server (e.g. on our nginx server).

## Deployment (production)

1. The server must pull **this** repository. On the server: `git pull`.
2. Open `https://revival27.hu/admin/` and sign in with a GitHub token:
   GitHub → Settings → Developer settings → *Fine-grained personal access token*, limited to this repository, with *Contents: Read and write*.
3. Each save in the CMS is a commit to `main`. The **Build site** GitHub Action (`.github/workflows/build.yml`) regenerates `index.html` and commits it if it changed.
4. Run `git pull` on the server again (unless it runs automatically) to publish the change.

Note: `content/`, `templates/` and `scripts/` are publicly reachable on the server. They contain no secrets, but can be hidden with an nginx rule if desired.

## Local development

Install dependencies and build `index.html`:

```sh
npm install
npm run build
```

Serve the site locally:

```sh
npx http-server . -p 8080 -c-1
```

- Site: http://localhost:8080/
- CMS: http://localhost:8080/admin/

Stop the server with `Ctrl+C`.

### Using the CMS locally (Chrome or Edge)

1. Open http://localhost:8080/admin/.
2. Click **Work with Local Repository** and select the repository folder. No GitHub token is needed; the CMS writes directly to `content/*.json` and does not commit or push anything.
3. After saving, run `npm run build` to regenerate `index.html`.
4. Reload http://localhost:8080/ to see the change.
