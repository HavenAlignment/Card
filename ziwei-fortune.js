/**
 * Zi Wei Dou Shu Life Fortune Engine & Interactive SVG Curve Chart
 *
 * Calculates a lifespan fortune curve (year by year) driven primarily by
 * each 10-year Decadal Palace (大限/大運) quality (major star brightness,
 * Sanfang helpers/malefics, natal & decadal Four Transformations), with
 * subtle annual (流年) harmonic modulation so every single Gregorian year
 * on the X-axis reflects both the macro decadal tide and yearly rhythm.
 */

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

// Ten Heavenly Stems -> [化祿, 化權, 化科, 化忌] (Zhongzhou / standard iztro table)
export const STEM_SIHUA = {
  "甲": ["廉貞", "破軍", "武曲", "太陽"],
  "乙": ["天機", "天梁", "紫微", "太陰"],
  "丙": ["天同", "天機", "文昌", "廉貞"],
  "丁": ["太陰", "天同", "天機", "巨門"],
  "戊": ["貪狼", "太陰", "右弼", "天機"],
  "己": ["武曲", "貪狼", "天梁", "文曲"],
  "庚": ["太陽", "武曲", "太陰", "天同"],
  "辛": ["巨門", "太陽", "文曲", "文昌"],
  "壬": ["天梁", "紫微", "左輔", "武曲"],
  "癸": ["破軍", "巨門", "太陰", "貪狼"]
};

const BRIGHTNESS_SCORE = {
  "廟": 10,
  "旺": 7.5,
  "得": 4,
  "利": 2,
  "平": 0,
  "不": -3.5,
  "陷": -7.5
};

const MAJOR_BASE = {
  "紫微": 5, "天府": 4.5, "太陽": 3.5, "太陰": 3.5,
  "天梁": 3.5, "天同": 3, "天相": 3, "武曲": 2.5,
  "天機": 2, "貪狼": 2, "七殺": 1, "廉貞": 0.5,
  "巨門": 0, "破軍": 0
};

const AUSPICIOUS_STARS = new Set(["左輔", "右弼", "文昌", "文曲", "天魁", "天鉞", "祿存", "天馬"]);
const MALEFIC_STARS = new Set(["擎羊", "陀羅", "火星", "鈴星", "地空", "地劫"]);

export function getYearGanZhi(year) {
  const stem = STEMS[((year - 4) % 10 + 10) % 10];
  const branch = BRANCHES[((year - 4) % 12 + 12) % 12];
  return { stem, branch, label: `${stem}${branch}` };
}

/**
 * Returns the birth year in the Lunar calendar (used by Zi Wei Dou Shu for nominal age & decadals).
 * Falls back to the solar birth year if rawDates is unavailable.
 */
export function getBirthLunarYear(chart) {
  const rawLunar = chart?.rawDates?.lunarDate?.lunarYear;
  if (Number.isInteger(rawLunar)) return rawLunar;
  const solarYear = Number.parseInt(String(chart?.solarDate || "").split("-")[0], 10);
  return Number.isInteger(solarYear) ? solarYear : null;
}

const lunarNewYearCache = new Map();

function formatYmd(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Finds the exact Gregorian date (YYYY-MM-DD) of Lunar New Year (農曆正月初一)
 * for `ziweiYear` by binary-searching iztro's own horoscope calendar boundary.
 */
export function findLunarNewYearDate(chart, ziweiYear) {
  if (lunarNewYearCache.has(ziweiYear)) {
    return lunarNewYearCache.get(ziweiYear);
  }
  if (!chart?.horoscope || !Number.isInteger(ziweiYear)) return null;

  const targetBranch = getYearGanZhi(ziweiYear).branch;
  // Lunar New Year always falls between Jan 20 and Feb 22 (use integer day offset to avoid DST drift)
  let lo = 0;
  let hi = 33;
  let foundDate = null;

  try {
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const dt = new Date(ziweiYear, 0, 20 + mid);
      const dateStr = `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
      const h = chart.horoscope(dateStr);
      if (h?.yearly?.earthlyBranch === targetBranch) {
        foundDate = dt;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
  } catch {
    return null;
  }

  const result = foundDate ? formatYmd(foundDate) : null;
  if (result) lunarNewYearCache.set(ziweiYear, result);
  return result;
}

/**
 * Returns { startDate, endDate } (YYYY-MM-DD) for a Zi Wei lunar year (正月初一 ~ 除夕).
 */
export function getZiweiYearRange(chart, ziweiYear) {
  const startDate = findLunarNewYearDate(chart, ziweiYear);
  const nextStart = findLunarNewYearDate(chart, ziweiYear + 1);
  let endDate = null;
  if (nextStart) {
    const [y, m, d] = nextStart.split("-").map(Number);
    const eve = new Date(y, m - 1, d - 1);
    endDate = formatYmd(eve);
  }
  return { startDate, endDate, nextStart };
}

/**
 * Computes the true real-time Zi Wei Dou Shu year, nominal age, and lunar boundary
 * for `now` (respecting 農曆正月初一 rather than Gregorian Jan 1).
 */
export function getActualZiweiTimeContext(chart, now = new Date()) {
  const gregorianYear = now.getFullYear();
  const todayIso = formatYmd(now);
  const birthLunarYear = getBirthLunarYear(chart);

  let actualZiweiYear = gregorianYear;
  let todayHoroscope = null;

  if (chart?.horoscope) {
    try {
      const todayQuery = `${gregorianYear}-${now.getMonth() + 1}-${now.getDate()}`;
      todayHoroscope = chart.horoscope(todayQuery);
      const expectedBranch = getYearGanZhi(gregorianYear).branch;
      if (todayHoroscope?.yearly?.earthlyBranch && todayHoroscope.yearly.earthlyBranch !== expectedBranch) {
        // Before Lunar New Year (農曆正月初一): still in the previous lunar year!
        actualZiweiYear = gregorianYear - 1;
      }
    } catch {
      actualZiweiYear = gregorianYear;
    }
  }

  const nextZiweiYear = actualZiweiYear + 1;
  const actualNominalAge =
    Number.isInteger(birthLunarYear) ? actualZiweiYear - birthLunarYear + 1 : null;
  const { startDate: currentStartDate, endDate: currentEndDate, nextStart: nextStartDate } =
    getZiweiYearRange(chart, actualZiweiYear);

  return {
    todayIso,
    gregorianYear,
    birthLunarYear,
    actualZiweiYear,
    actualGanZhi: getYearGanZhi(actualZiweiYear),
    nextZiweiYear,
    nextGanZhi: getYearGanZhi(nextZiweiYear),
    actualNominalAge,
    isPreLunarNewYear: actualZiweiYear < gregorianYear,
    currentStartDate,
    currentEndDate,
    nextStartDate,
    todayHoroscope
  };
}

export function getFortuneTier(score) {
  if (score >= 80) return { label: "鼎盛順流", tone: "peak", color: "#3d8b5e" };
  if (score >= 66) return { label: "順暢向上", tone: "good", color: "#5f9668" };
  if (score >= 52) return { label: "平穩蓄勢", tone: "steady", color: "#b69148" };
  if (score >= 38) return { label: "磨合轉折", tone: "caution", color: "#c97a40" };
  return { label: "沉潛修煉", tone: "low", color: "#bf5649" };
}

function getPalaceByBranch(chart, branch) {
  return chart.palaces.find((p) => p.earthlyBranch === branch) || null;
}

function getSanfangPalaces(chart, palace) {
  const idx = BRANCHES.indexOf(palace.earthlyBranch);
  if (idx === -1) return { self: palace, opp: null, tri1: null, tri2: null };
  return {
    self: palace,
    opp: getPalaceByBranch(chart, BRANCHES[(idx + 6) % 12]),
    tri1: getPalaceByBranch(chart, BRANCHES[(idx + 4) % 12]),
    tri2: getPalaceByBranch(chart, BRANCHES[(idx + 8) % 12])
  };
}

function scoreSinglePalaceCore(palace) {
  if (!palace) return 0;
  let score = 0;

  if (palace.majorStars.length > 0) {
    let majorSum = 0;
    palace.majorStars.forEach((s) => {
      const b = BRIGHTNESS_SCORE[s.brightness] ?? 0;
      const base = MAJOR_BASE[s.name] ?? 1;
      majorSum += b + base;
    });
    score += majorSum / Math.sqrt(palace.majorStars.length);
  }

  let hasFireOrBell = false;
  let hasTanLang = palace.majorStars.some((s) => s.name === "貪狼");

  palace.minorStars.forEach((s) => {
    if (AUSPICIOUS_STARS.has(s.name)) {
      score += 4.2;
    } else if (MALEFIC_STARS.has(s.name)) {
      if (s.name === "火星" || s.name === "鈴星") hasFireOrBell = true;
      const penalty = s.brightness === "廟" || s.brightness === "旺" ? -2.2 : -4.8;
      score += penalty;
    }
    if (s.mutagen === "祿") score += 4.5;
    if (s.mutagen === "權") score += 2.5;
    if (s.mutagen === "科") score += 3.5;
    if (s.mutagen === "忌") score -= 4.5;
  });

  palace.majorStars.forEach((s) => {
    if (s.mutagen === "祿") score += 6;
    if (s.mutagen === "權") score += 3.5;
    if (s.mutagen === "科") score += 4.5;
    if (s.mutagen === "忌") score -= 6;
  });

  // 火貪格 / 鈴貪格爆發加分
  if (hasTanLang && hasFireOrBell) {
    score += 7;
  }

  return score;
}

function scoreStemMutagensInSanfang(stem, sanfangList) {
  const mutagens = STEM_SIHUA[stem];
  if (!mutagens) return { delta: 0, hits: [] };
  const weights = [8.5, 4.5, 5.5, -8.5];
  const labels = ["祿", "權", "科", "忌"];
  let delta = 0;
  const hits = [];

  sanfangList.forEach(({ palace, weight }) => {
    if (!palace) return;
    const allStars = [...palace.majorStars, ...palace.minorStars];
    mutagens.forEach((starName, idx) => {
      if (allStars.some((s) => s.name === starName)) {
        delta += weights[idx] * weight;
        hits.push(`${starName}化${labels[idx]}`);
      }
    });
  });

  return { delta, hits };
}

/**
 * Computes decadal rankings and year-by-year fortune points across lifespan.
 */
export function computeLifeFortune(chart) {
  const birthYear = getBirthLunarYear(chart);
  if (!Number.isInteger(birthYear)) return null;

  // Sort palaces by decadal starting age
  const decadalPalaces = chart.palaces
    .filter((p) => Array.isArray(p.decadal?.range) && p.decadal.range.length === 2)
    .sort((a, b) => a.decadal.range[0] - b.decadal.range[0]);

  if (decadalPalaces.length === 0) return null;

  // Evaluate raw scores for each 10-year Decadal Palace
  const rawDecadals = decadalPalaces.map((palace) => {
    const sf = getSanfangPalaces(chart, palace);
    const isEmptySelf = palace.majorStars.length === 0;

    const selfScore = scoreSinglePalaceCore(sf.self);
    const oppScore = scoreSinglePalaceCore(sf.opp) * (isEmptySelf ? 0.85 : 0.45);
    const tri1Score = scoreSinglePalaceCore(sf.tri1) * 0.32;
    const tri2Score = scoreSinglePalaceCore(sf.tri2) * 0.32;

    const sfList = [
      { palace: sf.self, weight: 1.0 },
      { palace: sf.opp, weight: 0.65 },
      { palace: sf.tri1, weight: 0.45 },
      { palace: sf.tri2, weight: 0.45 }
    ];
    const decSihua = scoreStemMutagensInSanfang(palace.heavenlyStem, sfList);

    const raw = selfScore + oppScore + tri1Score + tri2Score + decSihua.delta;

    const effectiveMajors = isEmptySelf
      ? (sf.opp?.majorStars || []).map((s) => `${s.name}(借)`)
      : palace.majorStars.map((s) => s.name);

    return {
      palace,
      startAge: palace.decadal.range[0],
      endAge: palace.decadal.range[1],
      startYear: birthYear + palace.decadal.range[0] - 1,
      endYear: birthYear + palace.decadal.range[1] - 1,
      raw,
      majorSummary: effectiveMajors.join("、") || "空宮",
      sihuaHits: decSihua.hits.slice(0, 3)
    };
  });

  // Use first 9 decadals (up to ~85-95 years old) for the lifespan view
  const lifeDecadals = rawDecadals.slice(0, 9);
  const rawValues = lifeDecadals.map((d) => d.raw);
  const minRaw = Math.min(...rawValues);
  const maxRaw = Math.max(...rawValues);
  const span = Math.max(12, maxRaw - minRaw);

  // Normalize decadal scores smoothly to 32..88 while preserving relative strength
  lifeDecadals.forEach((d) => {
    const norm = (d.raw - minRaw) / span; // 0..1
    const absoluteAnchor = Math.max(25, Math.min(92, 58 + d.raw * 0.75));
    const relativeScore = 34 + norm * 52;
    d.score = Math.round(relativeScore * 0.68 + absoluteAnchor * 0.32);
    d.tier = getFortuneTier(d.score);
  });

  // Pre-compute palace static scores for subtle annual modulation
  const palaceQuickScore = new Map();
  chart.palaces.forEach((p) => {
    palaceQuickScore.set(p.earthlyBranch, scoreSinglePalaceCore(p));
  });
  const pScores = [...palaceQuickScore.values()];
  const pAvg = pScores.reduce((a, b) => a + b, 0) / Math.max(1, pScores.length);

  // Build yearly series from birthYear to end of 9th decadal (cap at 90 years span)
  const firstYear = birthYear;
  const lastYear = Math.min(birthYear + 89, lifeDecadals[lifeDecadals.length - 1].endYear);
  const yearlyPoints = [];

  for (let year = firstYear; year <= lastYear; year++) {
    const age = year - birthYear + 1;
    // Find decadal covering this age (childhood years before 1st decadal anchor to 1st decadal / 命宮)
    let decIdx = lifeDecadals.findIndex((d) => age >= d.startAge && age <= d.endAge);
    if (decIdx === -1) {
      decIdx = age < lifeDecadals[0].startAge ? 0 : lifeDecadals.length - 1;
    }
    const dec = lifeDecadals[decIdx];

    // Smooth boundary blending on the 1st and last year of a decadal so transitions feel organic
    let baseScore = dec.score;
    if (age === dec.startAge && decIdx > 0) {
      baseScore = dec.score * 0.78 + lifeDecadals[decIdx - 1].score * 0.22;
    } else if (age === dec.endAge && decIdx < lifeDecadals.length - 1) {
      baseScore = dec.score * 0.78 + lifeDecadals[decIdx + 1].score * 0.22;
    }

    // Annual stem/branch modulation (kept subtle: ~ ±7 pts so decadal trend clearly leads)
    const gz = getYearGanZhi(year);
    const yrPalace = getPalaceByBranch(chart, gz.branch);
    const yrPalaceDelta = ((palaceQuickScore.get(gz.branch) ?? pAvg) - pAvg) * 0.22;

    const yrSihua = scoreStemMutagensInSanfang(gz.stem, [
      { palace: dec.palace, weight: 0.35 },
      { palace: yrPalace, weight: 0.4 }
    ]);
    const yearlyDelta = Math.max(-8, Math.min(8, yrPalaceDelta + yrSihua.delta * 0.55));
    const finalScore = Math.max(16, Math.min(96, Math.round(baseScore + yearlyDelta)));

    yearlyPoints.push({
      year,
      age,
      gz: gz.label,
      stem: gz.stem,
      branch: gz.branch,
      decadal: dec,
      decadalScore: dec.score,
      yearlyDelta: Math.round(yearlyDelta),
      score: finalScore,
      tier: getFortuneTier(finalScore),
      yrPalaceName: yrPalace?.name || gz.branch
    });
  }

  // Identify Peak & Challenge decadals for summary highlights
  const sortedByScore = [...lifeDecadals].sort((a, b) => b.score - a.score);
  const peakDecadal = sortedByScore[0];
  const challengeDecadal = sortedByScore[sortedByScore.length - 1];

  return {
    birthYear,
    firstYear,
    lastYear,
    decadals: lifeDecadals,
    points: yearlyPoints,
    peakDecadal,
    challengeDecadal
  };
}

/**
 * Generates a smooth Catmull-Rom cubic Bezier SVG path through data points.
 */
function buildSmoothPath(coords) {
  if (coords.length === 0) return "";
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/**
 * Renders the interactive lifespan fortune curve SVG + summary highlights + year inspector.
 */
export function renderLifeFortuneChart(
  mountEl,
  fortuneData,
  {
    selectedYear = new Date().getFullYear(),
    actualZiweiYear = new Date().getFullYear(),
    zoomMode = "fit", // "fit" | "expanded"
    onSelectYear = null
  } = {}
) {
  if (!mountEl || !fortuneData) return;
  mountEl.replaceChildren();

  const { points, decadals, peakDecadal, challengeDecadal } = fortuneData;
  const currentZiweiYr = actualZiweiYear;
  const nextZiweiYr = actualZiweiYear + 1;

  // 1. Top Highlight Summary Pills
  const summaryRow = document.createElement("div");
  summaryRow.className = "zw-fortune-highlights";

  const makeStat = (kicker, main, sub, toneClass = "") => {
    const box = document.createElement("div");
    box.className = `zw-fortune-stat ${toneClass}`;
    box.innerHTML = `<span class="zw-stat-kicker">${kicker}</span><strong class="zw-stat-main">${main}</strong><span class="zw-stat-sub">${sub}</span>`;
    return box;
  };

  const pCurr = points.find((p) => p.year === currentZiweiYr);
  const pNext = points.find((p) => p.year === nextZiweiYr);

  summaryRow.appendChild(
    makeStat(
      "黃金高峰大運",
      `${peakDecadal.startYear}–${peakDecadal.endYear} 年（${peakDecadal.palace.name}）`,
      `大運指數 ${peakDecadal.score} 分 · ${peakDecadal.tier.label} · 主星 ${peakDecadal.majorSummary}`,
      "is-peak"
    )
  );
  summaryRow.appendChild(
    makeStat(
      "關鍵修煉大運",
      `${challengeDecadal.startYear}–${challengeDecadal.endYear} 年（${challengeDecadal.palace.name}）`,
      `大運指數 ${challengeDecadal.score} 分 · ${challengeDecadal.tier.label} · 宜沉潛累積`,
      "is-caution"
    )
  );
  if (pCurr || pNext) {
    const compareBits = [];
    if (pCurr) compareBits.push(`${pCurr.year} ${pCurr.gz}(目前)：${pCurr.score}分(${pCurr.tier.label})`);
    if (pNext) compareBits.push(`${pNext.year} ${pNext.gz}：${pNext.score}分(${pNext.tier.label})`);
    const focusPt = pCurr || pNext;
    summaryRow.appendChild(
      makeStat(
        "當下與次年流年對照",
        `${focusPt.year} ${focusPt.gz}年 · ${focusPt.score} 分`,
        compareBits.join(" ｜ "),
        "is-now"
      )
    );
  }
  mountEl.appendChild(summaryRow);

  // 2. Interactive Inspector Bar (updates on hover/click for exact year)
  const inspector = document.createElement("div");
  inspector.className = "zw-fortune-inspector";
  mountEl.appendChild(inspector);

  function updateInspector(pt) {
    if (!pt) return;
    inspector.replaceChildren();

    const left = document.createElement("div");
    left.className = "zw-insp-left";

    const yrTitle = document.createElement("span");
    yrTitle.className = "zw-insp-year";
    yrTitle.textContent = `${pt.year} 年（${pt.gz}年 · 虛歲 ${pt.age} 歲）`;

    const badge = document.createElement("span");
    badge.className = `zw-insp-badge tone--${pt.tier.tone}`;
    badge.textContent = `${pt.score} 分 · ${pt.tier.label}`;

    left.append(yrTitle, badge);

    const detail = document.createElement("span");
    detail.className = "zw-insp-detail";
    const deltaStr = pt.yearlyDelta > 0 ? `+${pt.yearlyDelta}` : `${pt.yearlyDelta}`;
    detail.textContent = `所屬大運：${pt.decadal.startYear}–${pt.decadal.endYear}「${pt.decadal.palace.name}」(大運 ${pt.decadalScore} 分，流年微調 ${deltaStr}) ｜ 流年命宮「${pt.yrPalaceName}」`;

    inspector.append(left, detail);
  }

  // 3. SVG Chart Container
  const scrollWrap = document.createElement("div");
  scrollWrap.className = "zw-fortune-scroll";

  const n = points.length;
  const padLeft = 64;
  const padRight = 24;
  const padTop = 36;
  const padBottom = 68;
  const yearSpacing = zoomMode === "expanded" ? 24 : 9.0;
  const plotWidth = Math.max(640, (n - 1) * yearSpacing);
  const svgWidth = padLeft + plotWidth + padRight;
  const plotHeight = 220;
  const svgHeight = padTop + plotHeight + padBottom;

  const xForIndex = (i) => padLeft + (n > 1 ? (i / (n - 1)) * plotWidth : 0);
  const yForScore = (score) => padTop + ((100 - score) / 100) * plotHeight;

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", zoomMode === "fit" ? "zw-fortune-svg is-fit" : "zw-fortune-svg is-expanded");
  svg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);
  if (zoomMode === "expanded") {
    svg.setAttribute("width", String(svgWidth));
    svg.setAttribute("height", String(svgHeight));
  }
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "紫微斗數一生運勢起伏曲線圖（X軸為西元年，Y軸為運勢指數）");

  // Defs: gradient fill for area under curve
  const defs = document.createElementNS(ns, "defs");
  const grad = document.createElementNS(ns, "linearGradient");
  grad.setAttribute("id", "zwFortuneAreaGrad");
  grad.setAttribute("x1", "0");
  grad.setAttribute("y1", "0");
  grad.setAttribute("x2", "0");
  grad.setAttribute("y2", "1");
  grad.innerHTML =
    '<stop offset="0%" stop-color="#c9a55c" stop-opacity="0.42" />' +
    '<stop offset="55%" stop-color="#6f8470" stop-opacity="0.18" />' +
    '<stop offset="100%" stop-color="#6f8470" stop-opacity="0.02" />';
  defs.appendChild(grad);
  svg.appendChild(defs);

  // Decadal Alternating Bands & Top Labels
  const bandsGroup = document.createElementNS(ns, "g");
  decadals.forEach((dec, dIdx) => {
    const startIdx = Math.max(0, points.findIndex((p) => p.year >= dec.startYear));
    let endIdx = points.findIndex((p) => p.year === dec.endYear);
    if (endIdx === -1) endIdx = points.length - 1;
    if (startIdx > endIdx) return;

    const x1 = xForIndex(startIdx);
    const x2 = xForIndex(endIdx);
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", x1.toFixed(1));
    rect.setAttribute("y", String(padTop));
    rect.setAttribute("width", Math.max(4, x2 - x1).toFixed(1));
    rect.setAttribute("height", String(plotHeight));
    rect.setAttribute("class", dIdx % 2 === 0 ? "zw-dec-band is-even" : "zw-dec-band is-odd");
    bandsGroup.appendChild(rect);

    // Decadal palace label at top of band
    if (x2 - x1 >= 34) {
      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", ((x1 + x2) / 2).toFixed(1));
      label.setAttribute("y", String(padTop - 10));
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("class", "zw-dec-band-label");
      label.textContent = `${dec.palace.name.replace(/宮$/, "")}(${dec.startAge}-${dec.endAge})`;
      bandsGroup.appendChild(label);
    }

    // Subtle vertical separator at decadal boundary
    if (dIdx > 0) {
      const sep = document.createElementNS(ns, "line");
      sep.setAttribute("x1", x1.toFixed(1));
      sep.setAttribute("y1", String(padTop));
      sep.setAttribute("x2", x1.toFixed(1));
      sep.setAttribute("y2", String(padTop + plotHeight));
      sep.setAttribute("class", "zw-dec-sep");
      bandsGroup.appendChild(sep);
    }
  });
  svg.appendChild(bandsGroup);

  // Y-axis Gridlines & Labels (運勢好壞分級)
  const yTicks = [
    { val: 90, text: "鼎盛 90" },
    { val: 75, text: "順暢 75" },
    { val: 60, text: "平穩 60" },
    { val: 45, text: "轉折 45" },
    { val: 30, text: "沉潛 30" }
  ];
  const gridGroup = document.createElementNS(ns, "g");
  yTicks.forEach(({ val, text }) => {
    const y = yForScore(val);
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", String(padLeft));
    line.setAttribute("y1", y.toFixed(1));
    line.setAttribute("x2", String(padLeft + plotWidth));
    line.setAttribute("y2", y.toFixed(1));
    line.setAttribute("class", val === 60 ? "zw-y-grid is-baseline" : "zw-y-grid");
    gridGroup.appendChild(line);

    const txt = document.createElementNS(ns, "text");
    txt.setAttribute("x", String(padLeft - 8));
    txt.setAttribute("y", (y + 3.5).toFixed(1));
    txt.setAttribute("text-anchor", "end");
    txt.setAttribute("class", "zw-axis-label");
    txt.textContent = text;
    gridGroup.appendChild(txt);
  });
  svg.appendChild(gridGroup);

  // X-axis Baseline & 1-Year Unit Ticks (刻度以年為單位)
  const xAxisY = padTop + plotHeight;
  const xAxisGroup = document.createElementNS(ns, "g");

  const xBase = document.createElementNS(ns, "line");
  xBase.setAttribute("x1", String(padLeft));
  xBase.setAttribute("y1", String(xAxisY));
  xBase.setAttribute("x2", String(padLeft + plotWidth));
  xBase.setAttribute("y2", String(xAxisY));
  xBase.setAttribute("class", "zw-axis-line");
  xAxisGroup.appendChild(xBase);

  const labelStep = zoomMode === "expanded" ? 2 : 5;
  points.forEach((pt, idx) => {
    const x = xForIndex(idx);
    const isDecadeYear = pt.year % 10 === 0;
    const isFiveYear = pt.year % 5 === 0;
    const isLabeled =
      idx === 0 ||
      idx === points.length - 1 ||
      (zoomMode === "expanded" ? pt.year % labelStep === 0 : isFiveYear);

    const tickLen = isDecadeYear ? 10 : isFiveYear ? 7 : 4;
    const tick = document.createElementNS(ns, "line");
    tick.setAttribute("x1", x.toFixed(1));
    tick.setAttribute("y1", String(xAxisY));
    tick.setAttribute("x2", x.toFixed(1));
    tick.setAttribute("y2", String(xAxisY + tickLen));
    tick.setAttribute("class", isFiveYear ? "zw-x-tick is-major" : "zw-x-tick");
    xAxisGroup.appendChild(tick);

    if (isLabeled) {
      const lbl = document.createElementNS(ns, "text");
      lbl.setAttribute("x", x.toFixed(1));
      lbl.setAttribute("y", String(xAxisY + 23));
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("class", isDecadeYear ? "zw-axis-label is-year-major" : "zw-axis-label");
      lbl.textContent = String(pt.year);
      xAxisGroup.appendChild(lbl);
    }
  });

  // X-axis Title
  const xTitle = document.createElementNS(ns, "text");
  xTitle.setAttribute("x", String(padLeft + plotWidth / 2));
  xTitle.setAttribute("y", String(svgHeight - 12));
  xTitle.setAttribute("text-anchor", "middle");
  xTitle.setAttribute("class", "zw-axis-title");
  xTitle.textContent = "西元年（刻度單位：每格 1 年 · 點擊任意年份切換該年流年盤）";
  xAxisGroup.appendChild(xTitle);
  svg.appendChild(xAxisGroup);

  // Decadal Reference Step Line (subtle dashed line showing pure decadal level)
  const decCoords = points.map((pt, idx) => ({ x: xForIndex(idx), y: yForScore(pt.decadalScore) }));
  const decStepPath = document.createElementNS(ns, "path");
  decStepPath.setAttribute(
    "d",
    decCoords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ")
  );
  decStepPath.setAttribute("class", "zw-decadal-baseline-path");
  svg.appendChild(decStepPath);

  // Main Smooth Fortune Curve & Area Fill
  const coords = points.map((pt, idx) => ({ x: xForIndex(idx), y: yForScore(pt.score) }));
  const curveD = buildSmoothPath(coords);

  const areaPath = document.createElementNS(ns, "path");
  const firstC = coords[0];
  const lastC = coords[coords.length - 1];
  areaPath.setAttribute(
    "d",
    `${curveD} L ${lastC.x.toFixed(1)} ${xAxisY} L ${firstC.x.toFixed(1)} ${xAxisY} Z`
  );
  areaPath.setAttribute("fill", "url(#zwFortuneAreaGrad)");
  svg.appendChild(areaPath);

  const linePath = document.createElementNS(ns, "path");
  linePath.setAttribute("d", curveD);
  linePath.setAttribute("class", "zw-fortune-curve");
  svg.appendChild(linePath);

  // Highlight Markers for current actual Zi Wei year, next year, and selected year (staggered)
  const markerYears = [...new Set([currentZiweiYr, nextZiweiYr, selectedYear])].sort((a, b) => a - b);
  const markersGroup = document.createElementNS(ns, "g");
  let lastLabelX = -999;

  markerYears.forEach((yr) => {
    const idx = points.findIndex((p) => p.year === yr);
    if (idx === -1) return;
    const c = coords[idx];
    const isSel = yr === selectedYear;

    const vLine = document.createElementNS(ns, "line");
    vLine.setAttribute("x1", c.x.toFixed(1));
    vLine.setAttribute("y1", String(padTop));
    vLine.setAttribute("x2", c.x.toFixed(1));
    vLine.setAttribute("y2", String(xAxisY));
    vLine.setAttribute("class", isSel ? "zw-marker-line is-selected" : "zw-marker-line");
    markersGroup.appendChild(vLine);

    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("cx", c.x.toFixed(1));
    dot.setAttribute("cy", c.y.toFixed(1));
    dot.setAttribute("r", isSel ? "5.5" : "4");
    dot.setAttribute("class", isSel ? "zw-marker-dot is-selected" : "zw-marker-dot");
    markersGroup.appendChild(dot);

    const tooClose = Math.abs(c.x - lastLabelX) < 34;
    let labelY = Math.max(padTop + 12, c.y - 10);
    let anchor = "middle";
    let labelX = c.x;
    if (tooClose) {
      labelY = Math.min(xAxisY - 8, c.y + 18);
      anchor = "start";
      labelX = c.x + 4;
    }
    lastLabelX = c.x;

    const tag = document.createElementNS(ns, "text");
    tag.setAttribute("x", labelX.toFixed(1));
    tag.setAttribute("y", labelY.toFixed(1));
    tag.setAttribute("text-anchor", anchor);
    tag.setAttribute("class", isSel ? "zw-marker-label is-selected" : "zw-marker-label");
    tag.textContent = String(yr);
    markersGroup.appendChild(tag);
  });
  svg.appendChild(markersGroup);

  // Dynamic Hover Crosshair + Active Dot
  const hoverLine = document.createElementNS(ns, "line");
  hoverLine.setAttribute("class", "zw-hover-line");
  hoverLine.setAttribute("y1", String(padTop));
  hoverLine.setAttribute("y2", String(xAxisY));
  hoverLine.style.display = "none";

  const hoverDot = document.createElementNS(ns, "circle");
  hoverDot.setAttribute("class", "zw-hover-dot");
  hoverDot.setAttribute("r", "5");
  hoverDot.style.display = "none";
  svg.append(hoverLine, hoverDot);

  // Invisible per-year interactive columns for crisp 1-year hover & click
  const hitGroup = document.createElementNS(ns, "g");
  const colW = n > 1 ? plotWidth / (n - 1) : plotWidth;
  points.forEach((pt, idx) => {
    const c = coords[idx];
    const hitRect = document.createElementNS(ns, "rect");
    hitRect.setAttribute("x", (c.x - colW / 2).toFixed(1));
    hitRect.setAttribute("y", String(padTop));
    hitRect.setAttribute("width", Math.max(4, colW).toFixed(1));
    hitRect.setAttribute("height", String(plotHeight + 24));
    hitRect.setAttribute("fill", "transparent");
    hitRect.style.cursor = "pointer";

    const titleEl = document.createElementNS(ns, "title");
    titleEl.textContent = `${pt.year}年(${pt.gz}) 虛歲${pt.age}歲｜運勢 ${pt.score}分(${pt.tier.label})｜大運：${pt.decadal.palace.name}`;
    hitRect.appendChild(titleEl);

    hitRect.addEventListener("mouseenter", () => {
      hoverLine.setAttribute("x1", c.x.toFixed(1));
      hoverLine.setAttribute("x2", c.x.toFixed(1));
      hoverLine.style.display = "";
      hoverDot.setAttribute("cx", c.x.toFixed(1));
      hoverDot.setAttribute("cy", c.y.toFixed(1));
      hoverDot.style.display = "";
      updateInspector(pt);
    });

    hitRect.addEventListener("click", () => {
      updateInspector(pt);
      onSelectYear?.(pt.year);
    });

    hitGroup.appendChild(hitRect);
  });

  svg.addEventListener("mouseleave", () => {
    hoverLine.style.display = "none";
    hoverDot.style.display = "none";
    const defaultPt =
      points.find((p) => p.year === selectedYear) ||
      points.find((p) => p.year === currentZiweiYr) ||
      points.find((p) => p.year === nextZiweiYr) ||
      points[0];
    updateInspector(defaultPt);
  });

  svg.appendChild(hitGroup);
  scrollWrap.appendChild(svg);
  mountEl.appendChild(scrollWrap);

  // Legend row
  const legend = document.createElement("div");
  legend.className = "zw-fortune-legend";
  legend.innerHTML =
    '<span class="zw-leg-item"><i class="zw-leg-swatch is-curve"></i>逐年運勢起伏（大運主軸＋流年波動）</span>' +
    '<span class="zw-leg-item"><i class="zw-leg-swatch is-decadal"></i>十年大運基準線</span>' +
    '<span class="zw-leg-item"><i class="zw-leg-swatch is-marker"></i>重點／目前檢視年份</span>';
  mountEl.appendChild(legend);

  // Initialize inspector with currently selected year
  const initialPt =
    points.find((p) => p.year === selectedYear) ||
    points.find((p) => p.year === currentZiweiYr) ||
    points[0];
  updateInspector(initialPt);

  // In expanded mode, gently center scroll near selectedYear
  if (zoomMode === "expanded") {
    const selIdx = points.findIndex((p) => p.year === selectedYear);
    if (selIdx !== -1) {
      requestAnimationFrame(() => {
        const targetX = xForIndex(selIdx);
        scrollWrap.scrollLeft = Math.max(0, targetX - scrollWrap.clientWidth / 2);
      });
    }
  }
}
