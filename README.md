# Polar - Market Research Assistant

Polar is a portfolio-style market analyst interface for demonstrating autonomous research workflows over open-source financial data. The current build is a dense, dark-mode web application that shows how unstructured inputs like filings, transcripts, GitHub commits, and sentiment signals can be transformed into structured trade intelligence.

## What this project demonstrates

- A Bloomberg-terminal-inspired UI with a modern SaaS layout
- A left-side system console for BYOK controls and pipeline state
- A mocked Power BI integration zone with market sentiment visuals
- A raw-vs-synthesized feed that shows data lineage from source text to trade setup
- Hover-driven highlighting that connects structured outputs back to their source fragments
- A branded header using the Polar logo asset in `assets/polar-logo.png`

## Project Structure

- `index.html` - application shell and content layout
- `styles.css` - visual system, responsive grid, and interaction styling
- `script.js` - mock pipeline data, charts, live status console, and lineage interactions
- `assets/polar-logo.png` - Polar brand logo used in the sidebar header

## Run Locally

Open `index.html` in a browser.

If you want a local web server instead of opening the file directly, you can use any static server you prefer, for example:

```bash
npx serve .
```

## Key UI Areas

### System State and Controls

The left sidebar contains the Polar brand, a live status indicator, a BYOK input, a mock data toggle, and a terminal-style orchestration console that shows pipeline steps such as SEC ingestion, GitHub scraping, sentiment analysis, and SQL persistence.

### Visual Analytics

The top workspace area includes a mocked Power BI embed zone with a sector sentiment heatmap and a ticker-mention trend chart, plus a compact catalyst board for quick prioritization.

### Raw vs. Synthesized Feed

The lower section is the main portfolio feature. It presents raw unstructured snippets on one side and structured AI outputs on the other, with hover states that visually connect the output back to its originating text.

## Current Limitations

This repo is still a front-end prototype with simulated data and interactions. It does not yet include:

- real authentication
- secure BYOK storage
- live market data ingestion
- background job orchestration
- persistent storage for extracted entities and events
- websocket or server-sent pipeline updates
- production-grade analytics or model calls

## What Would Make It Production-Ready

To turn this into a real interactive website, the next layer would be:

- a React app shell with componentized state and routing
- a backend API for user settings, document ingestion, and briefing generation
- queue-based agents for crawling, chunking, extraction, scoring, and summarization
- a database for raw documents, normalized events, and analyst outputs
- secure secret handling for user-provided API keys
- deployment, observability, and CI checks

## Suggested Next Steps

1. Convert the current UI into a React/Tailwind app.
2. Add an API server with streaming job status.
3. Persist source documents and synthesized signals in SQL.
4. Replace mock chart data with live ingest pipelines.
5. Add authentication and encrypted secret storage.
