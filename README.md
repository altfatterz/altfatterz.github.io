# altfatterz.github.io

Source of my blog at [zoltanaltfatter.com](http://zoltanaltfatter.com), built with [Jekyll](https://jekyllrb.com) and hosted on GitHub Pages.

## Run locally

### 1. Install Ruby

The macOS system Ruby is too old. Install a current one with Homebrew:

```sh
brew install ruby
```

Check with `ruby -v`: it should print 3.x or newer.

### 2. Create the Gemfile

The `Gemfile` is not committed (it is listed in `.gitignore`), so create it in the repository root:

```ruby
source "https://rubygems.org"

gem "jekyll", "~> 4.3"
gem "webrick"

# Default gems removed from newer Ruby versions
gem "csv"
gem "base64"
gem "bigdecimal"
gem "logger"

group :jekyll_plugins do
  gem "jekyll-sitemap"
  gem "jekyll-feed"
  gem "jekyll-seo-tag"
  gem "jekyll-paginate"
end
```

### 3. Install the gems

Install them into `vendor/bundle` inside the project (also ignored by git), so nothing touches your global Ruby:

```sh
bundle config set --local path vendor/bundle
bundle install
```

### 4. Start the server

```sh
bundle exec jekyll serve --livereload
```

Open <http://localhost:4000>. Pages reload automatically when you save a file.

Useful options:

- `--drafts` also shows the posts in `_drafts/`
- `--future` shows posts with a date in the future
- `--port 4001` if port 4000 is already in use

Changes to `_config.yml` are not picked up while the server runs: stop it with `Ctrl+C` and start it again.

## Writing a post

Add a Markdown file to `_posts/` named `YYYY-MM-DD-title.md`:

```markdown
---
layout: post
title: My new post
tags: [kubernetes, springboot]
---

The first paragraph is used as the excerpt on the homepage.
```

Drafts go in `_drafts/` without a date in the file name.

## Notes on the GitHub Pages build

GitHub Pages builds the site itself, using its own older versions (Jekyll 3.10 and Ruby Sass 3.7), not the Gemfile above. Keep this in mind when changing the styles:

- Use `@import` in the Sass files, not `@use`: the older Sass does not support it. The local deprecation warning for `@import` is silenced in `_config.yml`.
- Only the plugins listed in `_config.yml` that GitHub Pages supports will work.

To check a change against GitHub's build before pushing, run the same image GitHub uses with Docker, on a clean copy of the files git would push:

```sh
mkdir -p /tmp/ghtest
git ls-files -co --exclude-standard -z | rsync -a --from0 --files-from=- ./ /tmp/ghtest/
docker run --rm --platform linux/amd64 \
  -v /tmp/ghtest:/github/workspace -w /github/workspace \
  -e GITHUB_WORKSPACE=/github/workspace \
  -e INPUT_SOURCE=. -e INPUT_DESTINATION=./_site \
  -e INPUT_FUTURE=false -e INPUT_VERBOSE=false \
  -e INPUT_BUILD_REVISION=local -e INPUT_TOKEN= \
  -e GITHUB_REPOSITORY=altfatterz/altfatterz.github.io \
  ghcr.io/actions/jekyll-build-pages:v1.0.13
```
