# revival27.hu

Static site with a Git-based CMS ([Sveltia CMS](https://github.com/sveltia/sveltia-cms), Decap-compatible).

## How it works

- Editable content lives in `content/*.json` (home page texts, team, references).
- `templates/index.njk` + `content/*.json` → `index.html` (`npm run build`).
- **Do not edit `index.html` directly**: it is generated. Edit the template or the content.
- The other pages (`szechenyi.html`, `heimdall-en.html`, `gpu-compute.html`, `CRM27-landing/`) are still plain HTML.

## Editing in the CMS

1. Open `https://<site>/admin/`.
2. Sign in with a GitHub personal access token (fine-grained, this repo only, *Contents: Read and write*).
3. Save → the CMS commits to `main` → the **Build site** GitHub Action regenerates `index.html` and commits it.
4. On the server, `git pull` publishes the change.

## Local development

```sh
npm install
npm run build
```
