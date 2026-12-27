# Banner source

`brand/banner.png` and `brand/banner.gif` are drawn from a fresh run of the library: its two-step code tests, the
snippets in `demo.py` with made-up accounts, and the lines in the two scrapers' `main` branches that depend on it.
Nothing signs in or opens ChatGPT. The build stops if a test fails or a scraper no longer depends on the library.

It needs Node 20 or later, `uv`, `ffmpeg`, a Chrome or `chrome-headless-shell` executable, and network access.

```sh
cd brand/source
npm ci
CHROME=/path/to/chrome npm run build
```

`avatar.png` is the organization's mark. Geist Mono comes from the `@fontsource-variable` package and Libre Franklin from `LibreFranklin.ttf`, both
under the SIL Open Font License 1.1; see `LibreFranklin-OFL.txt`.
