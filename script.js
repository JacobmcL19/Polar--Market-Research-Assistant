const pipelineSteps = [
  { status: "done", text: "Ingesting SEC 10-K", eta: "02s" },
  { status: "done", text: "Scraping GitHub commits", eta: "04s" },
  { status: "done", text: "Normalizing earnings call transcript chunks", eta: "07s" },
  { status: "run", text: "Running sentiment analysis via LLM", eta: "live" },
  { status: "run", text: "Writing lineage graph to SQL database", eta: "live" },
  { status: "run", text: "Publishing catalyst scorecards to analyst feed", eta: "live" },
];

const heatmapData = [
  { sector: "Semis", score: 88 },
  { sector: "Energy", score: 41 },
  { sector: "Healthcare", score: 57 },
  { sector: "Financials", score: 48 },
  { sector: "Cloud", score: 81 },
  { sector: "Industrials", score: 62 },
  { sector: "EV", score: 36 },
  { sector: "Defense", score: 74 },
];

const mentionSeries = [18, 22, 24, 19, 28, 35, 31, 39, 43, 47, 52, 48, 56, 64];

const lineageItems = [
  {
    id: "nvda-1",
    source: "Earnings Call Transcript",
    timestamp: "07:21 ET",
    raw: "We are no longer talking about isolated proof-of-concept demand. Enterprise customers are now planning capacity with production deployments in mind, and that is changing the visibility profile for the next two quarters.",
    ticker: "NVDA",
    catalyst: "Enterprise Demand",
    confidence: 91,
    tldr: "Bullish continuation if volume confirms enterprise deployment demand.",
    summary:
      "Transcript tone implies demand has shifted from experimentation to committed deployment, supporting a bullish continuation setup if price confirms with volume.",
  },
  {
    id: "amd-1",
    source: "GitHub Commit Feed",
    timestamp: "06:54 ET",
    raw: "{ \"repo\": \"gpu-stack\", \"commits\": 38, \"featureFlags\": [\"inference-batching\", \"deployment-profile-v3\"], \"comment\": \"staging enablement for broader launch configurations\" }",
    ticker: "AMD",
    catalyst: "Product Readiness",
    confidence: 84,
    tldr: "Positive setup on relative-strength confirmation versus semi peers.",
    summary:
      "Commit activity suggests launch plumbing is advancing faster than headline coverage indicates, creating a positive catalyst if peer relative strength follows.",
  },
  {
    id: "pltr-1",
    source: "Government Procurement Digest",
    timestamp: "07:03 ET",
    raw: "Updated solicitation language referenced accelerated field deployment timelines and integration support requirements, signaling that implementation urgency may be increasing ahead of prior expectations.",
    ticker: "PLTR",
    catalyst: "Deployment Acceleration",
    confidence: 86,
    tldr: "Pullback-buy candidate tied to concrete deployment urgency.",
    summary:
      "Procurement language points to a real implementation catalyst rather than brand momentum, favoring a pullback-buy thesis with multi-session durability.",
  },
  {
    id: "tsla-1",
    source: "Supply Chain Manifest Payload",
    timestamp: "07:39 ET",
    raw: "{ \"supplierRegion\": \"APAC\", \"component\": \"battery cooling assembly\", \"status\": \"partial\", \"variancePct\": -11.2, \"note\": \"delivery cadence inconsistent across two consecutive shipping windows\" }",
    ticker: "TSLA",
    catalyst: "Supply Shortage",
    confidence: 78,
    tldr: "Wait for failed squeeze or confirmed weakness before acting.",
    summary:
      "Supply inconsistency increases narrative fragility; the better setup is to wait for either a failed squeeze or confirmed breakdown rather than chase social momentum.",
  },
];

const terminalList = document.querySelector("#terminal-list");
const heatmap = document.querySelector("#heatmap");
const chart = document.querySelector("#mention-chart");
const rawFeed = document.querySelector("#raw-feed");
const outputFeed = document.querySelector("#output-feed");
const lineageBoard = document.querySelector("#lineage-board");
const overlay = document.querySelector("#lineage-overlay");

function renderTerminal() {
  terminalList.innerHTML = pipelineSteps
    .map(
      (step) => `
        <li class="terminal-line">
          <span class="${step.status === "done" ? "status-done" : "status-run"}">
            ${step.status === "done" ? "✓" : "⟳"}
          </span>
          <strong>${step.text}</strong>
          <span>${step.eta}</span>
        </li>
      `,
    )
    .join("");
}

function sentimentColor(score) {
  if (score >= 75) return "rgba(62, 220, 113, 0.82)";
  if (score >= 60) return "rgba(111, 221, 142, 0.58)";
  if (score >= 45) return "rgba(255, 209, 102, 0.45)";
  return "rgba(255, 107, 129, 0.7)";
}

function renderHeatmap() {
  heatmap.innerHTML = heatmapData
    .map(
      (item) => `
        <article class="heat-cell" style="background:${sentimentColor(item.score)}">
          <strong>${item.sector}</strong>
          <span>${item.score > 50 ? "Bullish" : "Bearish"} ${item.score}</span>
        </article>
      `,
    )
    .join("");
}

function renderChart() {
  const width = 520;
  const height = 220;
  const padX = 24;
  const padY = 22;
  const max = Math.max(...mentionSeries);
  const min = Math.min(...mentionSeries);
  const xStep = (width - padX * 2) / (mentionSeries.length - 1);
  const scaleY = (value) =>
    height - padY - ((value - min) / Math.max(1, max - min)) * (height - padY * 2);

  const points = mentionSeries.map((value, index) => ({
    x: padX + index * xStep,
    y: scaleY(value),
  }));

  const pointString = points.map((point) => `${point.x},${point.y}`).join(" ");
  const areaString = `M ${points[0].x} ${height - padY} L ${pointString
    .split(" ")
    .join(" L ")} L ${points.at(-1).x} ${height - padY} Z`;

  const grid = [0.2, 0.4, 0.6, 0.8]
    .map((ratio) => {
      const y = padY + ratio * (height - padY * 2);
      return `<line class="chart-grid-line" x1="${padX}" y1="${y}" x2="${
        width - padX
      }" y2="${y}"></line>`;
    })
    .join("");

  const dots = points
    .map((point) => `<circle class="chart-dot" cx="${point.x}" cy="${point.y}" r="4"></circle>`)
    .join("");

  chart.innerHTML = `
    ${grid}
    <path class="chart-area" d="${areaString}"></path>
    <polyline class="chart-line" points="${pointString}"></polyline>
    ${dots}
  `;
}

function renderLineageFeeds() {
  rawFeed.innerHTML = lineageItems
    .map(
      (item) => `
        <article class="raw-card" data-lineage-id="${item.id}">
          <div class="raw-meta">
            <span class="tag">${item.source}</span>
            <span class="tag">${item.timestamp}</span>
          </div>
          <p>${item.raw}</p>
        </article>
      `,
    )
    .join("");

  outputFeed.innerHTML = lineageItems
    .map(
      (item) => `
        <article class="output-card" data-lineage-id="${item.id}">
          <div class="output-header">
            <div>
              <div class="output-meta">
                <span class="tag">Ticker: ${item.ticker}</span>
                <span class="tag ${item.confidence >= 80 ? "green" : "red"}">Catalyst: ${item.catalyst}</span>
              </div>
              <h5>${item.ticker} trade setup</h5>
            </div>
            <div class="confidence">Score ${item.confidence}</div>
          </div>
          <div class="output-body">
            <div class="detail-grid">
              <div>
                <span>Confidence</span>
                <strong>${item.confidence}/100</strong>
              </div>
              <div>
                <span>TL;DR</span>
                <strong>${item.tldr}</strong>
              </div>
            </div>
            <p>${item.summary}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function clearActiveState() {
  overlay.innerHTML = "";
  document
    .querySelectorAll(".raw-card.active, .output-card.active")
    .forEach((node) => node.classList.remove("active"));
}

function drawLineage(id) {
  if (window.innerWidth <= 1180) {
    return;
  }

  clearActiveState();

  const rawCard = rawFeed.querySelector(`[data-lineage-id="${id}"]`);
  const outputCard = outputFeed.querySelector(`[data-lineage-id="${id}"]`);
  if (!rawCard || !outputCard) return;

  rawCard.classList.add("active");
  outputCard.classList.add("active");

  const boardRect = lineageBoard.getBoundingClientRect();
  const rawRect = rawCard.getBoundingClientRect();
  const outputRect = outputCard.getBoundingClientRect();

  const startX = rawRect.right - boardRect.left;
  const startY = rawRect.top - boardRect.top + rawRect.height / 2;
  const endX = outputRect.left - boardRect.left;
  const endY = outputRect.top - boardRect.top + outputRect.height / 2;
  const curve = Math.max(60, (endX - startX) * 0.35);

  overlay.innerHTML = `
    <path
      class="lineage-path"
      d="M ${startX} ${startY} C ${startX + curve} ${startY}, ${endX - curve} ${endY}, ${endX} ${endY}"
    ></path>
  `;
}

function bindLineageHover() {
  outputFeed.addEventListener("mouseover", (event) => {
    const card = event.target.closest(".output-card");
    if (!card) return;
    drawLineage(card.dataset.lineageId);
  });

  outputFeed.addEventListener("mouseleave", () => {
    clearActiveState();
  });

  rawFeed.addEventListener("mouseover", (event) => {
    const card = event.target.closest(".raw-card");
    if (!card) return;
    drawLineage(card.dataset.lineageId);
  });

  rawFeed.addEventListener("mouseleave", () => {
    clearActiveState();
  });

  window.addEventListener("resize", () => {
    const activeCard = document.querySelector(".output-card.active, .raw-card.active");
    if (!activeCard) {
      clearActiveState();
      return;
    }
    drawLineage(activeCard.dataset.lineageId);
  });

  [rawFeed, outputFeed].forEach((feed) => {
    feed.addEventListener("scroll", () => {
      const activeCard = document.querySelector(".output-card.active, .raw-card.active");
      if (!activeCard) return;
      drawLineage(activeCard.dataset.lineageId);
    });
  });
}

renderTerminal();
renderHeatmap();
renderChart();
renderLineageFeeds();
bindLineageHover();
