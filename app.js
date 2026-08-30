const stocks = [
  {
    code: "300308.SZ", rawCode: "300308", name: "中际旭创", market: "cy", sector: "光通信", price: 138.56, change: 5.72,
    trend: "strong", trendLabel: "强势上行", volume: 1.84, score: 94, flow: "+8.4亿", evidence: ["多头排列", "放量突破"],
    prices: [112,114,113,116,118,117,121,120,124,126,125,129,131,130,134,133,137,135,139,138.56],
    risk: { score: 71, level: "较高风险", conclusion: "短期涨幅和估值压力偏高，波动可能放大。趋势仍强，但需要控制追高和回撤风险。", dimensions: [82,78,44,38,67,61], events: [
      ["high","短期波动显著放大","近 20 日波动率位于样本高分位，追涨回撤风险上升。","08-29"],
      ["mid","估值处于历史偏高区间","当前估值高于近三年中位数，需依赖盈利持续兑现。","08-28"],
      ["mid","单日成交快速放大","量比达到 1.84，需区分趋势强化与短线过热。","08-29"]
    ]}
  },
  {
    code: "002230.SZ", rawCode: "002230", name: "科大讯飞", market: "sz", sector: "软件服务", price: 49.82, change: 2.14,
    trend: "breakout", trendLabel: "突破确认", volume: 1.52, score: 91, flow: "+3.2亿", evidence: ["站上均线", "温和放量"],
    prices: [43,43.8,43.3,44.6,45.2,44.8,45.7,46.3,45.9,47.1,46.7,47.8,47.3,48.4,48.1,49,48.6,49.4,49.1,49.82],
    risk: { score: 64, level: "中等风险", conclusion: "波动与估值压力较明显，财务质量稳定。适合继续观察，但不宜忽略回撤风险。", dimensions: [66,74,43,31,58,49], events: [
      ["high","估值高于行业中位数","估值维度处于偏高区间，需要后续业绩增长消化。","08-28"],
      ["mid","股价波动有所放大","近 20 日年化波动率高于自身长期均值。","08-29"],
      ["low","财务质量暂无明显异常","现金流与负债结构在当前演示指标中保持稳定。","08-27"]
    ]}
  },
  {
    code: "300750.SZ", rawCode: "300750", name: "宁德时代", market: "cy", sector: "电池", price: 282.40, change: 1.36,
    trend: "strong", trendLabel: "强势上行", volume: 1.26, score: 88, flow: "+5.7亿", evidence: ["趋势抬升", "量价健康"],
    prices: [253,255,252,258,260,259,263,266,264,269,271,268,273,275,274,278,276,280,279,282.4],
    risk: { score: 48, level: "中低风险", conclusion: "综合指标相对均衡，财务与流动性风险较低。主要关注行业景气变化和估值波动。", dimensions: [45,58,30,24,46,31], events: [
      ["mid","行业价格竞争持续","产业链价格变化可能影响盈利预期与市场定价。","08-29"],
      ["mid","海外政策存在不确定性","外部市场政策变化可能影响长期业务预期。","08-26"],
      ["low","流动性风险较低","成交活跃度与市场容量暂未出现明显异常。","08-29"]
    ]}
  },
  {
    code: "600519.SH", rawCode: "600519", name: "贵州茅台", market: "sh", sector: "白酒", price: 1588.20, change: -0.42,
    trend: "watch", trendLabel: "蓄势观察", volume: 0.86, score: 82, flow: "-1.1亿", evidence: ["区间震荡", "缩量整理"],
    prices: [1610,1602,1608,1598,1605,1592,1589,1596,1584,1591,1582,1588,1579,1585,1590,1586,1592,1587,1590,1588.2],
    risk: { score: 39, level: "较低风险", conclusion: "财务质量与流动性表现稳健，综合风险较低。仍需关注消费景气和估值中枢变化。", dimensions: [33,51,21,18,39,22], events: [
      ["mid","消费景气仍需验证","终端需求和渠道库存变化会影响短期预期。","08-28"],
      ["low","财务质量保持稳定","盈利与现金流指标在演示模型中维持较好水平。","08-27"],
      ["low","交易流动性充足","当前成交与持仓结构未显示流动性压力。","08-29"]
    ]}
  },
  {
    code: "300059.SZ", rawCode: "300059", name: "东方财富", market: "cy", sector: "证券服务", price: 22.68, change: 3.68,
    trend: "breakout", trendLabel: "突破确认", volume: 1.71, score: 86, flow: "+6.9亿", evidence: ["平台突破", "资金增强"],
    prices: [19.3,19.5,19.4,19.8,20.1,19.9,20.3,20.5,20.2,20.8,20.6,21,20.9,21.3,21.2,21.7,21.5,22,21.9,22.68],
    risk: { score: 57, level: "中等风险", conclusion: "行情敏感度较高，业绩与市场成交活跃度相关。当前主要风险来自波动和周期暴露。", dimensions: [68,55,42,25,51,48], events: [
      ["high","对市场成交高度敏感","市场活跃度变化可能快速影响收入预期和估值。","08-29"],
      ["mid","短期资金流入较快","快速流入会增强趋势，也可能加大分歧和日内波动。","08-29"],
      ["low","流动性保持充足","当前成交规模支持正常交易与风险退出。","08-28"]
    ]}
  },
  {
    code: "688256.SH", rawCode: "688256", name: "寒武纪", market: "sh", sector: "半导体", price: 812.60, change: 4.21,
    trend: "strong", trendLabel: "强势上行", volume: 1.93, score: 84, flow: "+4.1亿", evidence: ["加速上行", "高位放量"],
    prices: [690,702,698,711,720,716,734,742,738,754,765,758,777,784,779,795,788,803,798,812.6],
    risk: { score: 83, level: "高风险", conclusion: "估值、波动与盈利不确定性同时偏高。市场关注度高，但任何预期变化都可能引发较大波动。", dimensions: [88,94,79,27,76,72], events: [
      ["high","估值风险处于高位","当前定价包含较高成长预期，业绩兑现要求较强。","08-29"],
      ["high","盈利稳定性仍需观察","研发投入和商业化进度会显著影响财务表现。","08-28"],
      ["high","股价波动率偏高","历史波动和近期涨幅均提示较高回撤敏感度。","08-29"]
    ]}
  }
];

const sectorData = [
  ["AI 算力", "+4.18%", "high", true], ["机器人", "+3.62%", "high", true], ["光通信", "+3.21%", "high", false],
  ["半导体", "+2.06%", "high", false], ["证券", "+1.58%", "mid", false], ["创新药", "+1.12%", "mid", false],
  ["消费电子", "+0.74%", "mid", false], ["电池", "+0.36%", "mid", false], ["白酒", "-0.42%", "low", false], ["房地产", "-1.27%", "low", false]
];

const dimensionMeta = [
  ["波动风险", "activity"], ["估值风险", "scale"], ["财务风险", "landmark"],
  ["质押风险", "link-2"], ["事件风险", "newspaper"], ["流动性风险", "droplets"]
];

let selectedStock = stocks[0];
let watchedCodes = new Set(["002230.SZ", "300750.SZ"]);
let highOnly = false;
let toastTimer;

const el = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));

function icons() {
  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
}

function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function trendClass(trend) {
  return trend === "strong" ? "strong" : trend === "breakout" ? "breakout" : "watch";
}

function filteredStocks() {
  const market = el("marketFilter").value;
  const trend = el("trendFilter").value;
  const score = Number(el("scoreFilter").value);
  return stocks.filter((stock) => (market === "all" || stock.market === market) && (trend === "all" || stock.trend === trend) && stock.score >= score);
}

function renderRadarRows() {
  const visible = filteredStocks();
  el("radarRows").innerHTML = visible.map((stock) => `
    <tr data-stock="${stock.code}" class="${stock.code === selectedStock.code ? "is-selected" : ""}">
      <td class="stock-cell"><strong>${stock.name}</strong><span>${stock.code}</span></td>
      <td>${stock.price.toFixed(2)}</td>
      <td class="${stock.change >= 0 ? "is-up" : "is-down"}">${stock.change >= 0 ? "+" : ""}${stock.change.toFixed(2)}%</td>
      <td><span class="trend-pill trend-pill--${trendClass(stock.trend)}">${stock.trendLabel}</span></td>
      <td>${stock.volume.toFixed(2)}</td>
      <td><span class="score-ring" style="--score:${stock.score}"><span>${stock.score}</span></span></td>
      <td><button class="row-action" type="button" data-risk="${stock.code}">体检</button></td>
    </tr>`).join("");
  el("radarEmpty").hidden = visible.length > 0;
  if (visible.length && !visible.some((stock) => stock.code === selectedStock.code)) selectStock(visible[0].code, false);
}

function movingAverage(values, windowSize) {
  return values.map((_, index) => {
    const start = Math.max(0, index - windowSize + 1);
    const chunk = values.slice(start, index + 1);
    return chunk.reduce((sum, value) => sum + value, 0) / chunk.length;
  });
}

function expandedPrices(source, range) {
  if (range <= source.length) return source.slice(-range);
  const result = [];
  const start = source[0] * .88;
  for (let i = 0; i < range - source.length; i += 1) {
    const progress = i / Math.max(1, range - source.length - 1);
    result.push(start + (source[0] - start) * progress + Math.sin(i * .7) * source[0] * .008);
  }
  return result.concat(source);
}

function renderPriceChart(range = 20) {
  const values = expandedPrices(selectedStock.prices, range);
  const ma = movingAverage(values, Math.min(5, values.length));
  const width = 360, height = 190, left = 7, right = 45, top = 16, bottom = 22;
  const min = Math.min(...values, ...ma), max = Math.max(...values, ...ma);
  const pad = (max - min || 1) * .14;
  const low = min - pad, high = max + pad;
  const x = (i) => left + (i / Math.max(1, values.length - 1)) * (width - left - right);
  const y = (v) => top + ((high - v) / (high - low)) * (height - top - bottom);
  const line = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const pricePath = line(values);
  const areaPath = `${pricePath} L${x(values.length - 1).toFixed(1)},${height-bottom} L${x(0).toFixed(1)},${height-bottom} Z`;
  const labels = [high, (high + low) / 2, low];
  el("priceChart").innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d51f28" stop-opacity=".18"/><stop offset="1" stop-color="#d51f28" stop-opacity="0"/></linearGradient></defs>
      ${labels.map((label) => `<line class="chart-grid" x1="${left}" x2="${width-right}" y1="${y(label)}" y2="${y(label)}"/><text class="chart-label" x="${width-right+5}" y="${y(label)+3}">${label.toFixed(1)}</text>`).join("")}
      <path class="chart-area" d="${areaPath}"/><path class="chart-ma" d="${line(ma)}"/><path class="chart-price" d="${pricePath}"/>
      <circle class="chart-last" cx="${x(values.length-1)}" cy="${y(values.at(-1))}" r="3"/>
      <text class="chart-label" x="${left}" y="${height-5}">${range}个交易日前</text><text class="chart-label" x="${width-right}" y="${height-5}" text-anchor="end">今日</text>
    </svg>`;
  el("priceChart").setAttribute("aria-label", `${selectedStock.name}最近${range}日价格趋势，最新价${selectedStock.price.toFixed(2)}元`);
}

function selectStock(code, rerenderRows = true) {
  const next = stocks.find((stock) => stock.code === code);
  if (!next) return;
  selectedStock = next;
  el("detailCode").textContent = next.code;
  el("detailName").textContent = next.name;
  el("detailPrice").textContent = next.price.toFixed(2);
  el("detailChange").textContent = `${next.change >= 0 ? "+" : ""}${next.change.toFixed(2)}%`;
  el("detailChange").className = next.change >= 0 ? "is-up" : "is-down";
  el("evidenceTrend").textContent = next.evidence[0];
  el("evidenceVolume").textContent = next.evidence[1];
  el("evidenceFlow").textContent = next.flow;
  el("evidenceFlow").className = next.flow.startsWith("+") ? "is-up" : "is-down";
  updateWatchButton();
  const activeRange = document.querySelector(".range-switch button.is-active");
  renderPriceChart(Number(activeRange?.dataset.range || 20));
  if (rerenderRows) renderRadarRows();
}

function updateWatchButton() {
  const watched = watchedCodes.has(selectedStock.code);
  el("watchButton").classList.toggle("is-watched", watched);
  el("watchButton").setAttribute("aria-label", watched ? "移出自选" : "加入自选");
  el("watchCount").textContent = watchedCodes.size;
}

function renderSectors() {
  el("sectorGrid").innerHTML = sectorData.map(([name, change, level, large]) => `
    <button type="button" class="sector-tile sector-tile--${level} ${large ? "sector-tile--xl" : ""}" data-sector="${name}">
      <strong>${name}</strong><span>${change}</span>
    </button>`).join("");
}

function levelFor(score) { return score >= 70 ? "high" : score >= 45 ? "mid" : "low"; }
function levelText(score) { return score >= 70 ? "高" : score >= 45 ? "中" : "低"; }

function populateRiskSelect() {
  el("riskStockSelect").innerHTML = stocks.map((stock) => `<option value="${stock.code}">${stock.name} ${stock.rawCode}</option>`).join("");
}

function renderRisk(code = selectedStock.code) {
  const stock = stocks.find((item) => item.code === code) || stocks[1];
  selectedStock = stock;
  const risk = stock.risk;
  el("riskStockSelect").value = stock.code;
  el("riskAvatar").textContent = stock.name.slice(-1);
  el("riskName").textContent = stock.name;
  el("riskCode").textContent = `${stock.code} · ${stock.sector}`;
  el("riskPrice").textContent = stock.price.toFixed(2);
  el("riskChange").textContent = `${stock.change >= 0 ? "+" : ""}${stock.change.toFixed(2)}%`;
  el("riskChange").className = stock.change >= 0 ? "is-up" : "is-down";
  el("riskScore").textContent = risk.score;
  el("riskLevel").textContent = risk.level;
  el("riskConclusion").textContent = risk.conclusion;
  el("gaugeValue").style.strokeDashoffset = 100 - risk.score;
  const riskColor = risk.score >= 70 ? "var(--red)" : risk.score >= 45 ? "var(--amber)" : "var(--green)";
  el("gaugeValue").style.stroke = riskColor;
  el("riskLevel").style.color = riskColor;
  el("riskGauge").setAttribute("aria-label", `${stock.name}综合风险分${risk.score}分，${risk.level}`);
  el("riskDimensions").innerHTML = risk.dimensions.map((score, index) => {
    const level = levelFor(score);
    return `<div class="dimension-row"><span class="dimension-name"><i data-lucide="${dimensionMeta[index][1]}" aria-hidden="true"></i>${dimensionMeta[index][0]}</span><div class="dimension-track"><div class="dimension-bar bar-${level}" style="width:${score}%"></div></div><strong class="dimension-score level-${level}">${score}</strong><span class="dimension-level level-${level}">${levelText(score)}风险</span></div>`;
  }).join("");
  renderRiskEvents(stock);
  const evidence = [
    ["行情窗口", "最近 20 个交易日价格、成交量与波动结构"],
    ["财务口径", "最近一期财务指标与近三年相对区间"],
    ["事件范围", "公告、监管、质押、新闻及重大事项标签"],
    ["模型版本", "Risk Model Demo v0.2 · 2026-08-29"]
  ];
  el("riskEvidence").innerHTML = evidence.map(([term, detail]) => `<div><dt>${term}</dt><dd>${detail}</dd></div>`).join("");
  updateWatchButton();
  icons();
}

function renderRiskEvents(stock) {
  const events = highOnly ? stock.risk.events.filter((event) => event[0] === "high") : stock.risk.events;
  el("riskEvents").innerHTML = events.length ? events.map(([level, title, copy, date]) => `
    <article class="event-item"><span class="event-level event-level--${level}">${level === "high" ? "高风险" : level === "mid" ? "需关注" : "低风险"}</span><div class="event-copy"><strong>${title}</strong><span>${copy}</span></div><time class="event-date">${date}</time></article>`).join("") : `<div class="empty-state"><strong>暂无高风险事件</strong><span>可以切换为查看全部事件。</span></div>`;
}

function showPage(page) {
  document.querySelectorAll(".page").forEach((node) => node.classList.toggle("is-active", node.id === `page-${page}`));
  document.querySelectorAll(".side-nav__item[data-page]").forEach((node) => node.classList.toggle("is-active", node.dataset.page === page));
  closeSidebar();
  if (page === "risk") renderRisk(selectedStock.code);
  if (page === "watchlist") renderWatchlist();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderWatchlist() {
  const watched = stocks.filter((stock) => watchedCodes.has(stock.code));
  el("watchlistContent").innerHTML = watched.length ? `<table class="watch-table"><tbody>${watched.map((stock) => `<tr><td class="stock-cell"><strong>${stock.name}</strong><span>${stock.code} · ${stock.sector}</span></td><td>${stock.price.toFixed(2)}</td><td class="${stock.change >= 0 ? "is-up" : "is-down"}">${stock.change >= 0 ? "+" : ""}${stock.change.toFixed(2)}%</td><td><button class="row-action" type="button" data-watch-risk="${stock.code}">风险体检</button></td></tr>`).join("")}</tbody></table>` : `<div class="empty-state"><strong>自选列表还是空的</strong><span>在趋势雷达中点击星标即可收藏。</span></div>`;
}

function openSidebar() { el("sidebar").classList.add("is-open"); el("mobileBackdrop").classList.add("is-open"); }
function closeSidebar() { el("sidebar").classList.remove("is-open"); el("mobileBackdrop").classList.remove("is-open"); }

function searchStocks(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return stocks.filter((stock) => stock.name.includes(query.trim()) || stock.rawCode.includes(normalized) || stock.code.toLowerCase().includes(normalized)).slice(0, 5);
}

function renderSearchResults(query) {
  const results = searchStocks(query);
  const container = el("searchResults");
  container.innerHTML = results.length ? results.map((stock) => `<button class="search-result" type="button" role="option" data-search-stock="${stock.code}"><strong>${escapeHtml(stock.name)}</strong><b class="${stock.change >= 0 ? "is-up" : "is-down"}">${stock.change >= 0 ? "+" : ""}${stock.change.toFixed(2)}%</b><span>${stock.code} · ${stock.sector}</span><span>${stock.price.toFixed(2)}</span></button>`).join("") : `<div class="empty-state"><span>未找到匹配股票</span></div>`;
  container.classList.toggle("is-open", Boolean(query.trim()));
}

function pickSearchStock(code) {
  const stock = stocks.find((item) => item.code === code);
  if (!stock) return;
  selectedStock = stock;
  el("stockSearch").value = `${stock.name} ${stock.rawCode}`;
  el("searchResults").classList.remove("is-open");
  selectStock(code);
  showPage("radar");
  showToast(`已定位到 ${stock.name}`);
}

function exportRiskReport() {
  const risk = selectedStock.risk;
  const lines = [
    "智策雷达 · 股票风险体检（演示）", `股票：${selectedStock.name} ${selectedStock.code}`, `综合风险：${risk.score}/100 · ${risk.level}`, "",
    `结论：${risk.conclusion}`, "", "风险维度：",
    ...risk.dimensions.map((score, index) => `- ${dimensionMeta[index][0]}：${score}/100（${levelText(score)}风险）`), "", "风险事件：",
    ...risk.events.map((event) => `- [${event[1]}] ${event[2]}`), "", "声明：本报告使用演示数据，仅供产品原型展示，不构成投资建议。"
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${selectedStock.name}-风险体检-演示.txt`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("风险报告已导出");
}

function bindEvents() {
  document.querySelectorAll(".side-nav__item[data-page]").forEach((button) => button.addEventListener("click", () => showPage(button.dataset.page)));
  el("menuButton").addEventListener("click", openSidebar);
  el("mobileBackdrop").addEventListener("click", closeSidebar);
  el("applyFilters").addEventListener("click", () => { renderRadarRows(); showToast(`扫描完成，发现 ${filteredStocks().length} 只股票`); });
  el("resetFilters").addEventListener("click", () => { el("marketFilter").value = "all"; el("trendFilter").value = "all"; el("scoreFilter").value = "80"; renderRadarRows(); });
  el("radarRows").addEventListener("click", (event) => {
    const riskButton = event.target.closest("[data-risk]");
    if (riskButton) { selectStock(riskButton.dataset.risk); showPage("risk"); return; }
    const row = event.target.closest("tr[data-stock]");
    if (row) selectStock(row.dataset.stock);
  });
  document.querySelectorAll("[data-radar-tab]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-radar-tab]").forEach((item) => { item.classList.toggle("is-active", item === button); item.setAttribute("aria-selected", item === button ? "true" : "false"); });
    el("stocksRadar").hidden = button.dataset.radarTab !== "stocks";
    el("sectorsRadar").hidden = button.dataset.radarTab !== "sectors";
  }));
  document.querySelectorAll(".range-switch button").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll(".range-switch button").forEach((item) => item.classList.toggle("is-active", item === button));
    renderPriceChart(Number(button.dataset.range));
  }));
  el("watchButton").addEventListener("click", () => {
    if (watchedCodes.has(selectedStock.code)) { watchedCodes.delete(selectedStock.code); showToast(`${selectedStock.name} 已移出自选`); }
    else { watchedCodes.add(selectedStock.code); showToast(`${selectedStock.name} 已加入自选`); }
    updateWatchButton();
  });
  el("inspectRisk").addEventListener("click", () => showPage("risk"));
  el("riskStockSelect").addEventListener("change", (event) => renderRisk(event.target.value));
  el("eventFilter").addEventListener("click", () => { highOnly = !highOnly; el("eventFilter").textContent = highOnly ? "查看全部" : "只看高风险"; renderRiskEvents(selectedStock); });
  el("exportReport").addEventListener("click", exportRiskReport);
  el("compareButton").addEventListener("click", () => showToast(`${selectedStock.name} 已加入风险对比（演示）`));
  el("refreshButton").addEventListener("click", (event) => { event.currentTarget.classList.add("is-refreshing"); setTimeout(() => event.currentTarget.classList.remove("is-refreshing"), 450); showToast("演示数据已刷新"); });
  el("createAlert").addEventListener("click", () => { showPage("settings"); showToast("可在这里开启趋势与风险预警"); });
  el("radarHelp").addEventListener("click", () => el("helpDialog").showModal());
  document.querySelector("[data-close-dialog]").addEventListener("click", () => el("helpDialog").close());
  el("helpDialog").addEventListener("click", (event) => { if (event.target === el("helpDialog")) el("helpDialog").close(); });
  el("sectorGrid").addEventListener("click", (event) => { const tile = event.target.closest("[data-sector]"); if (tile) showToast(`已选择 ${tile.dataset.sector}，个股联动将在数据接口接入后启用`); });
  el("watchlistContent").addEventListener("click", (event) => { const button = event.target.closest("[data-watch-risk]"); if (button) { selectStock(button.dataset.watchRisk); showPage("risk"); } });
  el("stockSearch").addEventListener("input", (event) => renderSearchResults(event.target.value));
  el("stockSearch").addEventListener("keydown", (event) => { if (event.key === "Enter") { const result = searchStocks(event.currentTarget.value)[0]; if (result) pickSearchStock(result.code); } });
  el("searchResults").addEventListener("click", (event) => { const button = event.target.closest("[data-search-stock]"); if (button) pickSearchStock(button.dataset.searchStock); });
  document.addEventListener("click", (event) => { if (!event.target.closest(".stock-search")) el("searchResults").classList.remove("is-open"); });
}

function init() {
  renderRadarRows();
  renderSectors();
  populateRiskSelect();
  renderRisk("002230.SZ");
  selectStock("300308.SZ");
  renderWatchlist();
  bindEvents();
  icons();
}

init();
