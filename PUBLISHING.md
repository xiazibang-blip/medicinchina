# Publishing content (the publishing API)

Blog posts are plain Markdown files in [`content/posts/`](content/posts/).
Publishing a post means creating a `.md` file there; the deploy pipeline then
rebuilds and redeploys the site.

## File format (the schema)

Each post is one Markdown file `content/posts/<slug>.md` with YAML frontmatter:

```markdown
---
title: "Post title — include the target search keyword"
description: "One-sentence summary for search results (keep under ~160 chars)."
date: "2026-12-04"
category: "Cost | Cancer | Treatments | Fertility | Hospitals | Guide | Visa & travel | TCM | Check-ups"
---

Write the body in Markdown. Use H2 (`##`) and H3 (`###`) headings, short
paragraphs, lists and tables. Link internally to `/cost`, `/treatments`,
`/contact`, etc. Never claim a guaranteed outcome.
```

- The **slug** (filename) becomes the URL: `/blog/<slug>`.
- **date** controls sort order (newest first) and is used for the sitemap.

## How to publish via the GitHub Contents API

An AI tool (or script) creates or updates a post with a single REST call:

```
PUT https://api.github.com/repos/xiazibang-blip/medicinchina/contents/content/posts/<slug>.md
Authorization: Bearer <github-token>
Content-Type: application/json

{
  "message": "add post: <slug>",
  "content": "<base64-encoded markdown>",
  "branch": "main"
}
```

The commit lands on `main`, the GitHub Action (`.github/workflows/deploy.yml`)
rebuilds the site and deploys it to GitHub Pages automatically.

### curl example

```bash
curl -X PUT \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"add post\",\"content\":\"$(base64 < post.md | tr -d '\n')\",\"branch\":\"main\"}" \
  "https://api.github.com/repos/xiazibang-blip/medicinchina/contents/content/posts/my-post.md"
```

## Required token scopes

- **repo** (contents:write) — to create/edit the `.md` file.
- To push the auto-deploy workflow file itself, the token needs the
  **workflow** scope (or a fine-grained PAT with Workflows write).

## Local / manual alternative

Without the workflow, after the `.md` file is committed:

```bash
npm install
npm run build        # produces out/
# then push out/ to the gh-pages branch (see git history / deploy steps)
```
