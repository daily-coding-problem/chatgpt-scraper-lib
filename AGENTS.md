# ChatGPT Scraper Library

## Checks

There are no hosted workflows. Run the checks locally with Bellows, inside the Flox environment in `.flox/`.

- Before each push, after committing:
  `bellows verify --repository daily-coding-problem/chatgpt-scraper-lib --base origin/main --profile local`
  (Poetry 1.8.5 install on uv's Python 3.9, then the pytest tests).
