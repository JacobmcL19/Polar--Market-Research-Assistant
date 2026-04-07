# Polar - Market Research Assistant 

Polar is a concept build for an autonomous research platform that crawls open-source market data and turns it into daily catalyst briefings for retail traders.

## What is in this repo

- `index.html`: Product landing page and briefing UI
- `styles.css`: Visual system, responsive layout, and motion
- `script.js`: Sample multi-agent briefing data and UI interactions

## Product concept

The platform is designed around a small swarm of specialized AI agents:

- Ingestion agents crawl SEC filings, earnings transcripts, social platforms, GitHub activity, and news.
- Structuring agents extract entities, timeline changes, management tone, and narrative drift.
- Catalyst agents score which developments are actually tradable.
- Debate agents challenge the thesis and generate a final briefing with setups and invalidation logic.

## Running locally

Open `index.html` in a browser.

## Natural next steps

- Replace mock data in `script.js` with live ingestion pipelines
- Add a backend scheduler for pre-market briefing generation
- Store normalized events in a database for backtesting and retrieval
- Add source-level drilldowns so users can inspect the evidence behind each setup
