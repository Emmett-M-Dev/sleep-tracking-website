# Sleep.io

A sleep tracking web app built for my dissertation project — log sleep sessions, view a predicted sleep-stage hypnogram, track streaks/consistency, and keep a dream journal.

**Live demo:** https://emmett-m-dev.github.io/sleep-tracking-website/
*(static, runs on sample data only — see [Demo vs. full version](#demo-vs-full-version) below)*

## Demo vs. full version

This repo has two parts:

- **[`docs/`](docs)** — a static HTML/JS demo deployed to GitHub Pages. GitHub Pages can't run PHP or a database, so this reimplements the core screens (dashboard, tracker, history, profile, dream journal) as plain client-side pages, with the sleep-scoring/streak/consistency math ported to JS and running against a small hardcoded sample dataset instead of MySQL. It's for showing the UI and logic without needing any setup.
- **[`php-app/`](php-app)** — the original full-stack app: PHP + MySQL, with real accounts, persistent sleep logs, and server-rendered charts. This is what the [dissertation](dissertation) documents and is meant to be run locally.

## Running the full version locally

1. Install [XAMPP](https://www.apachefriends.org/download.html).
2. Copy the `php-app` folder into your XAMPP `htdocs` directory (e.g. `C:\xampp\htdocs\sleep-tracking-website`).
3. Start the Apache and MySQL services from the XAMPP Control Panel.
4. Open `http://localhost/phpmyadmin`, create a database named `emurray46`, and import [`dissertation/emurray46.sql`](dissertation/emurray46.sql) into it.
   - Default XAMPP MySQL credentials: username `root`, no password.
5. Visit `http://localhost/sleep-tracking-website/pages/registration.php` to register an account and start tracking.

## Dissertation

The full writeup covering the design, implementation, and evaluation of this project is in [`dissertation/`](dissertation).

## Tech

- Full app: PHP, MySQL, Tailwind CSS, Chart.js
- Static demo: plain HTML/CSS/JS, Tailwind (CDN), Chart.js (CDN) — no build step
