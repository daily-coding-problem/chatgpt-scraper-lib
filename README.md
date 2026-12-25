<h1>
  <img src="brand/logo.svg" width="44" height="44" align="absmiddle" alt=""> Scraper Lib
</h1>

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.gif" width="800" alt="Scraper Lib, a Python library that drives ChatGPT with Selenium: two-step codes, sign-in choices, and the two scrapers that use it.">
  </picture>
</p>

<p>
  <a href="pyproject.toml"><img src="https://img.shields.io/badge/Python-code-DDD7F4?style=flat-square&labelColor=211B42&logo=python&logoColor=DDD7F4" alt="Written in Python"></a>
  <a href="chatgpt/browser.py"><img src="https://img.shields.io/badge/Selenium-browser-DDD7F4?style=flat-square&labelColor=211B42&logo=selenium&logoColor=DDD7F4" alt="Drives the browser with Selenium"></a>
  <a href="chatgpt/auth/generate_otp.py"><img src="https://img.shields.io/badge/PyOTP-two--step%20codes-DDD7F4?style=flat-square&labelColor=211B42" alt="Makes two-step codes with PyOTP"></a>
  <a href="tests"><img src="https://img.shields.io/badge/pytest-tests-DDD7F4?style=flat-square&labelColor=211B42&logo=pytest&logoColor=DDD7F4" alt="Tested with pytest"></a>
  <a href=".pre-commit-config.yaml"><img src="https://img.shields.io/badge/Black-pre--commit-DDD7F4?style=flat-square&labelColor=211B42" alt="Black is set up in pre-commit"></a>
  <a href=".flox/env/manifest.toml"><img src="https://img.shields.io/badge/Flox-dev%20env-DDD7F4?style=flat-square&labelColor=211B42" alt="Developed and checked with Flox"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/PolyForm%20Shield%201.0.0-license-DDD7F4?style=flat-square&labelColor=211B42" alt="PolyForm Shield 1.0.0 license"></a>
</p>

A Selenium-based ChatGPT interaction automation library. This library allows you to interact with ChatGPT using predefined prompts, automating conversations and fetching responses for testing or demonstration purposes. It can be easily integrated into any CLI application.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Learn More](#learn-more)
- [License](#license)

## Features

- Utilizes Selenium to automate and scrape ChatGPT conversations.
- Supports fetching responses for predefined prompts.
- Allows integration with multiple login methods (Basic and Google).
- Supports 2FA for secure login methods.
- Provides mechanisms to copy ChatGPT responses in Markdown or Plain Text format.
- Allows configuration of headless mode and temporary chat mode.

## Prerequisites

Before you begin, ensure you have met the following requirements:

- Python 3.12 or higher.

## Installation

**Clone the Repository**

```sh
git clone https://github.com/daily-coding-problem/chatgpt-scraper-lib.git
cd chatgpt-scraper-lib
```

**Setup Python Environment**

Use the following commands to set up the Python environment:

```sh
python -m venv .venv
source .venv/bin/activate
pip install poetry
poetry install --no-root
```

## Running Tests

Run the tests with the following command:

```sh
poetry run pytest
```

The merge check runs the same tests locally with [Bellows](https://github.com/cinderwood-labs/bellows), from the Flox environment in `.flox/`. Commit your changes first, then run:

```sh
bellows verify --repository daily-coding-problem/chatgpt-scraper-lib --base origin/main --profile local
```

## Learn More

For more comprehensive details about the library's architecture, module usage, API reference, and advanced examples, please refer to the [DOCUMENTATION.md](.github/DOCUMENTATION.md) file in this repository.

## License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/) -- see [LICENSE](LICENSE) for details.
