# kevintarus.github.io

Source for my personal site, [kevintarus.github.io](https://kevintarus.github.io): cyber security labs, homelab projects and networking notes.

Built with [Jekyll](https://jekyllrb.com) and the [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) theme (installed as a gem, so the theme code isn't in this repo).

## Writing a post — the easy way (site editor)

1. Go to <https://kevintarus.github.io>, scroll to the footer and **tap the year ("© 2026") 5 times quickly**.
   (Or go straight to <https://kevintarus.github.io/admin/>.)
2. Click **Sign In Using Access Token** and paste your GitHub token (see below).
   Don't use "Sign In with GitHub"; that button needs a login server this site doesn't have.
3. **Articles → New**, fill in the title, summary, categories, tags and text, add images with the image button
   (they're converted to small WebP files automatically), then **Save**.
4. Each save is a commit to `master`; the site updates in about 1–2 minutes.

To edit or delete an article, open it from the list. To hide an article without deleting it, switch off **Published**.
The About page is under **Pages**.

### Getting the token (once)

GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token:

- Repository access: **Only select repositories** → `kevintarus.github.io`
- Permissions → Repository → **Contents: Read and write**
- Pick an expiry date (you'll repeat this when it expires)

The editor keeps the token in that browser only. Sign out from the account menu on shared computers.
Anyone who finds `/admin/` still can't change anything without a token for this repository.

## Writing a post by hand

1. Create `_posts/YYYY-MM-DD-short-slug.md` (keep the slug short; it becomes the URL `/posts/short-slug/`).
2. Start it with:

   ```yaml
   ---
   title: My Post Title
   date: 2026-01-31 18:00:00 +0300
   categories: [Labs]
   tags: [linux, networking]
   description: One-sentence summary shown in previews and link cards.
   ---
   ```

3. Put images in `assets/<post-slug>/` and reference them as `/assets/<post-slug>/image.png`.

Unfinished posts can live in `_drafts/` (no date in the filename) and won't be published.

## Previewing locally

Easiest: open the repo in VS Code and choose **Reopen in Container** (or open it in GitHub Codespaces). Everything is preinstalled.

On Windows with [Ruby + DevKit](https://rubyinstaller.org) installed:

```powershell
bundle install
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000>.

## Publishing

Push to `master`. The **Build and Deploy** GitHub Actions workflow builds the site, checks for broken links and deploys it to GitHub Pages.

## Updating the theme

Bump the version of `jekyll-theme-chirpy` in `Gemfile` and check the [Chirpy release notes](https://github.com/cotes2020/jekyll-theme-chirpy/releases) for config changes.
