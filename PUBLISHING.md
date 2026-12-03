# How to publish this plugin to the DSH plugin market (Themes tab)

The DSH plugin market (dshmarket) lists plugins from the curated
[awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
repository. Listing a plugin = hosting the source on GitHub + submitting one
YAML entry file via a pull request. The **theme** category lands in the
market's dedicated **Themes / 主题** tab.

## 1. Placeholders (already filled)

All placeholders are already filled with `liyake3-cell` / `liyake3@gmail.com`:

- `package.json` → `author`, `repository.url`
- `README.md` → install URLs
- `LICENSE` → copyright holder

## 2. Create the GitHub repo

1. Create a **public** repo named `dsh-bing-wallpaper-theme`.
2. Add the topic **`dsh-plugin`** (repo → ⚙️ → Topics).
3. Push this directory to it. The repo must be **at least 1 day old** before
   the PR is accepted (CI-enforced).

```sh
cd dsh-bing-wallpaper-theme
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/liyake3-cell/dsh-bing-wallpaper-theme.git
git push -u origin main
```

## 3. (Optional) publish to npm

```sh
npm login
npm publish --access public
```

Then check that `registry.npmjs.org/dsh-bing-wallpaper-theme` shows
`dist-tags.latest` = your version and that the tarball downloads.

## 4. Submit the listing PR

1. Fork https://github.com/awesome-dsh-plugin/awesome-dsh-plugin.
2. Add **one file**: `data/plugins/liyake3-cell__dsh-bing-wallpaper-theme.yml`
   with the content below.
3. Open a pull request with that single file.

```yaml
url: https://github.com/liyake3-cell/dsh-bing-wallpaper-theme
name: liyake3-cell/dsh-bing-wallpaper-theme
category: theme
description:
  en: Sets the DeepSeek Harness conversation background to Bing's wallpaper of the day and refreshes it automatically.
  zh: 将 DeepSeek Harness 对话页面背景设为必应每日壁纸，并每天自动更新。
icon: https://raw.githubusercontent.com/liyake3-cell/dsh-bing-wallpaper-theme/main/assets/icon.png
```

Notes:
- `category: theme` is what puts it under **Themes & Appearance → 主题 Tab**.
- `icon` must be a GitHub-hosted **raster** (png/jpg/webp) — `assets/icon.png`
  is already committed here.
- The READMEs are generated; only add the one YAML file.

After the PR merges, the market picks it up automatically (usually within a day).
