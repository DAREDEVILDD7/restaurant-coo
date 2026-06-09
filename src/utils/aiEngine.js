// ============================================================
// AI COO ENGINE
// A rule-based NLP engine that analyses restaurant data and
// produces structured, human-quality management responses.
// No external API needed — runs entirely in the browser.
// ============================================================

import {
  BRANCHES, SALES_DATA, INVENTORY_DATA, STAFF_DATA,
  COMPLAINTS_DATA, PRODUCTS_DATA, RATINGS_DATA, ALERTS
} from "../data/restaurantData";

// ---- Intent detection ----------------------------------------
const INTENTS = [
  {
    id: "performance",
    patterns: [/underperform/i, /perform/i, /worst/i, /best branch/i, /top branch/i, /which branch/i, /branch comparison/i, /branch.*today/i],
  },
  {
    id: "sales_drop",
    patterns: [/sales drop/i, /drop/i, /decline/i, /fell/i, /why.*sales/i, /revenue drop/i, /less.*yesterday/i, /yesterday/i],
  },
  {
    id: "promotion",
    patterns: [/promot/i, /market/i, /push/i, /recommend.*product/i, /which product/i, /upsell/i, /feature/i, /sell more/i],
  },
  {
    id: "inventory",
    patterns: [/inventor/i, /stock/i, /supply/i, /running out/i, /shortage/i, /ingredient/i, /low.*stock/i, /risk/i],
  },
  {
    id: "executive",
    patterns: [/executive/i, /briefing/i, /summary/i, /overview/i, /full report/i, /everything/i, /status/i, /morning/i, /daily/i],
  },
  {
    id: "staff",
    patterns: [/staff/i, /schedul/i, /employee/i, /absent/i, /cover/i, /team/i, /workforce/i, /headcount/i],
  },
  {
    id: "complaints",
    patterns: [/complaint/i, /feedback/i, /review/i, /rating/i, /customer/i, /service/i, /issue/i, /problem/i, /fix/i],
  },
];

function detectIntent(message) {
  const lower = message.toLowerCase();
  for (const intent of INTENTS) {
    if (intent.patterns.some((p) => p.test(lower))) return intent.id;
  }
  return "general";
}

// ---- Data helpers --------------------------------------------
function salesVsTarget(branch) {
  const today = SALES_DATA.today[branch];
  const target = SALES_DATA.targets[branch];
  return Math.round(((today - target) / target) * 100);
}

function inventoryRisk(branch) {
  const inv = INVENTORY_DATA[branch];
  const critical = Object.entries(inv).filter(([, v]) => v < 30).map(([k]) => k);
  const low = Object.entries(inv).filter(([, v]) => v >= 30 && v < 50).map(([k]) => k);
  return { critical, low };
}

function rankBranches(metric) {
  return [...BRANCHES].sort((a, b) => metric(b) - metric(a));
}

function salesChange(branch) {
  const t = SALES_DATA.today[branch];
  const y = SALES_DATA.yesterday[branch];
  return { diff: t - y, pct: Math.round(((t - y) / y) * 100) };
}

function staffGap(branch) {
  return STAFF_DATA.scheduled[branch] - STAFF_DATA.present[branch];
}

// ---- Response builders ---------------------------------------
function buildPerformanceResponse() {
  const ranked = rankBranches((b) => SALES_DATA.today[b]);
  const best = ranked[0];
  const worst = ranked[ranked.length - 1];
  const worstVsTarget = salesVsTarget(worst);
  // const worstRisk = inventoryRisk(worst);
  const worstComplaints = COMPLAINTS_DATA[worst].total;

  const rows = BRANCHES.map((b) => {
    const pct = salesVsTarget(b);
    const change = salesChange(b);
    return {
      branch: b,
      today: SALES_DATA.today[b],
      target: SALES_DATA.targets[b],
      targetPct: pct,
      dayChange: change.pct,
      rating: RATINGS_DATA[b],
      complaints: COMPLAINTS_DATA[b].total,
    };
  }).sort((a, b) => a.today - b.today);

  return {
    type: "performance",
    headline: `${worst} is your biggest concern today`,
    summary: `${worst} is generating KD ${SALES_DATA.today[worst].toLocaleString()} — ${Math.abs(worstVsTarget)}% below target. Combined with ${worstComplaints} complaints this week and a ${RATINGS_DATA[worst]} rating, it needs immediate attention. ${best} is your standout at KD ${SALES_DATA.today[best].toLocaleString()}.`,
    tableData: rows,
    actions: [
      `Dispatch a senior manager to ${worst} today — review floor operations and customer touchpoints`,
      `Cross-train 1–2 staff from ${best} to cover ${worst}'s peak hours this weekend`,
      `Audit ${worst}'s order-to-table time; complaints suggest slow service is the root cause`,
    ],
  };
}

function buildSalesDropResponse() {
  const drops = BRANCHES
    .map((b) => ({ branch: b, ...salesChange(b) }))
    .filter((b) => b.diff < 0)
    .sort((a, b) => a.diff - b.diff);

  const gains = BRANCHES
    .map((b) => ({ branch: b, ...salesChange(b) }))
    .filter((b) => b.diff >= 0);

  const worstDrop = drops[0];
  const reasons = [];
  if (worstDrop) {
    const b = worstDrop.branch;
    if (STAFF_DATA.coverage[b] === "understaffed") reasons.push("understaffing during peak hours reduced table turnover");
    const risk = inventoryRisk(b);
    if (risk.critical.length) reasons.push(`critical shortage of ${risk.critical.join(", ")} likely caused menu 86s`);
    if (COMPLAINTS_DATA[b].total > 10) reasons.push(`high complaint volume (${COMPLAINTS_DATA[b].total}) suggests service failures drove customers away`);
  }

  return {
    type: "sales_drop",
    headline: drops.length > 0
      ? `${drops.length} branch${drops.length > 1 ? "es" : ""} recorded a sales decline from yesterday`
      : "Overall sales are up from yesterday — no significant drops",
    drops,
    gains,
    reasons: worstDrop ? { branch: worstDrop.branch, reasons } : null,
    actions: drops.length > 0
      ? [
          `Priority: investigate ${worstDrop?.branch} — ${reasons[0] || "audit operations immediately"}`,
          "Run a flash promotion for lunch/dinner today at underperforming branches to recover volume",
          "Check if any menu items were unavailable yesterday — stockouts directly suppress sales",
        ]
      : [
          "Maintain momentum — identify what drove today's gains and replicate across branches",
          "Set higher targets for branches already exceeding plan",
        ],
  };
}

function buildPromotionResponse() {
  const allProducts = BRANCHES.flatMap((b) =>
    PRODUCTS_DATA[b].map((p) => ({ ...p, branch: b }))
  );

  const byName = {};
  allProducts.forEach(({ name, sales, margin, branch }) => {
    if (!byName[name]) byName[name] = { name, totalSales: 0, avgMargin: 0, branches: [], count: 0 };
    byName[name].totalSales += sales;
    byName[name].avgMargin += margin;
    byName[name].branches.push(branch);
    byName[name].count++;
  });

  const products = Object.values(byName).map((p) => ({
    ...p,
    avgMargin: Math.round(p.avgMargin / p.count),
    score: Math.round((p.totalSales * 0.6) + (p.avgMargin * 0.4) * 3),
  })).sort((a, b) => b.score - a.score);

  const highMarginLowSales = allProducts
    .filter((p) => p.margin >= 40 && p.sales < 70)
    .sort((a, b) => b.margin - a.margin)
    .slice(0, 3);

  return {
    type: "promotion",
    headline: "Lamb Ouzi is your highest-margin product — it's being undersold",
    products: products.slice(0, 5),
    highMarginLowSales,
    actions: [
      "Feature Lamb Ouzi as 'Chef's Special' at Fintas and Kuwait City — it's absent from their menus entirely",
      "Bundle Chicken Machboos (high volume) with a side upgrade — increases average ticket by ~KD 1.5",
      "Run a weekend Mixed Grill combo at Hawalli where sales are already declining — gives staff an easy upsell script",
    ],
  };
}

function buildInventoryResponse() {
  const risks = BRANCHES.map((b) => {
    const { critical, low } = inventoryRisk(b);
    return { branch: b, critical, low, totalRisk: critical.length * 2 + low.length };
  }).sort((a, b) => b.totalRisk - a.totalRisk);

  const criticalBranches = risks.filter((r) => r.critical.length > 0);

  return {
    type: "inventory",
    headline: criticalBranches.length > 0
      ? `${criticalBranches.length} branch${criticalBranches.length > 1 ? "es have" : " has"} critical stock levels — order today`
      : "No critical inventory shortages right now",
    risks,
    inventoryByBranch: INVENTORY_DATA,
    actions: [
      criticalBranches.length > 0
        ? `Emergency order for Kuwait City: chicken and beef are below 30% — risk of menu 86s tonight`
        : "Run standard weekly reorder cycle",
      "Redistribute excess rice from Salmiya/Farwaniya to Hawalli (currently at 35%)",
      "Implement a daily 6AM inventory check system — current gaps suggest ad-hoc monitoring only",
    ],
  };
}

function buildExecutiveResponse() {
  const totalToday = Object.values(SALES_DATA.today).reduce((a, b) => a + b, 0);
  const totalYesterday = Object.values(SALES_DATA.yesterday).reduce((a, b) => a + b, 0);
  const totalTarget = Object.values(SALES_DATA.targets).reduce((a, b) => a + b, 0);
  const totalComplaints = Object.values(COMPLAINTS_DATA).reduce((a, b) => a + b.total, 0);
  const avgRating = (Object.values(RATINGS_DATA).reduce((a, b) => a + b, 0) / BRANCHES.length).toFixed(1);

  return {
    type: "executive",
    headline: "Group is KD " + (totalToday - totalTarget < 0 ? Math.abs(totalToday - totalTarget).toLocaleString() + " short" : (totalToday - totalTarget).toLocaleString() + " ahead") + " of today's target",
    kpis: [
      { label: "Group revenue today", value: "KD " + totalToday.toLocaleString(), delta: Math.round(((totalToday - totalYesterday) / totalYesterday) * 100) + "% vs yesterday", positive: totalToday >= totalYesterday },
      { label: "vs daily target", value: Math.round(((totalToday - totalTarget) / totalTarget) * 100) + "%", delta: "KD " + totalTarget.toLocaleString() + " target", positive: totalToday >= totalTarget },
      { label: "Avg customer rating", value: avgRating + " / 5", delta: "Hawalli dragging average down", positive: parseFloat(avgRating) >= 4.0 },
      { label: "Total complaints", value: totalComplaints.toString(), delta: "Hawalli: 17 | KWC: 11", positive: totalComplaints < 20 },
    ],
    topRisks: [
      { severity: "high", text: "Hawalli: operational meltdown — low sales, understaffed, 17 complaints, 3.4 rating. Needs a manager on-site today." },
      { severity: "high", text: "Kuwait City: inventory critically low on chicken & beef — possible service gaps tonight." },
      { severity: "medium", text: "Group-wide complaint rate is rising. Kuwait City (11) and Fintas (7) both need service audits." },
    ],
    opportunities: [
      "Farwaniya is outperforming — document their operations as a playbook for other branches",
      "Lamb Ouzi has 45% margin but is only sold at 2 branches — expand availability",
      "Staff 2 absent from Hawalli — resolve scheduling or hire a reliable backup roster",
    ],
    alerts: ALERTS,
    actions: [
      "Dispatch a manager to Hawalli immediately — it is in operational crisis",
      "Place emergency inventory order for Kuwait City before close of business today",
      "Schedule a weekly ops review using Farwaniya as the benchmark for all branches",
    ],
  };
}

function buildStaffResponse() {
  const staffInfo = BRANCHES.map((b) => ({
    branch: b,
    scheduled: STAFF_DATA.scheduled[b],
    present: STAFF_DATA.present[b],
    absent: staffGap(b),
    coverage: STAFF_DATA.coverage[b],
    impact: COMPLAINTS_DATA[b].slowService,
  }));

  const understaffed = staffInfo.filter((s) => s.coverage === "understaffed");

  return {
    type: "staff",
    headline: understaffed.length > 0
      ? `${understaffed.map((s) => s.branch).join(", ")} ${understaffed.length > 1 ? "are" : "is"} critically understaffed right now`
      : "Staffing levels are adequate across all branches today",
    staffInfo,
    understaffed,
    actions: [
      "Call in backup staff for Hawalli for tonight's dinner service — 2 absent with peak hours approaching",
      "Implement a same-day standby roster across the group — 1 staff per branch on call",
      `Cross-reference complaint data: Hawalli's ${COMPLAINTS_DATA["Hawalli"].slowService} slow-service complaints directly correlate with its staffing gap`,
    ],
  };
}

function buildComplaintsResponse() {
  const ranked = [...BRANCHES]
    .map((b) => ({ branch: b, ...COMPLAINTS_DATA[b], rating: RATINGS_DATA[b] }))
    .sort((a, b) => b.total - a.total);

  const topIssue = { type: "slowService", count: 0, branches: [] };
  BRANCHES.forEach((b) => {
    if (COMPLAINTS_DATA[b].slowService > topIssue.count) {
      topIssue.count = COMPLAINTS_DATA[b].slowService;
    }
    if (COMPLAINTS_DATA[b].slowService > 2) topIssue.branches.push(b);
  });

  const totalSlow = BRANCHES.reduce((s, b) => s + COMPLAINTS_DATA[b].slowService, 0);
  const totalWrong = BRANCHES.reduce((s, b) => s + COMPLAINTS_DATA[b].wrongOrder, 0);
  const totalCold = BRANCHES.reduce((s, b) => s + COMPLAINTS_DATA[b].coldFood, 0);
  const totalClean = BRANCHES.reduce((s, b) => s + COMPLAINTS_DATA[b].cleanliness, 0);

  return {
    type: "complaints",
    headline: "Slow service is the #1 complaint across the group",
    ranked,
    categories: [
      { label: "Slow service", count: totalSlow, pct: Math.round((totalSlow / 41) * 100) },
      { label: "Wrong order", count: totalWrong, pct: Math.round((totalWrong / 41) * 100) },
      { label: "Cold food", count: totalCold, pct: Math.round((totalCold / 41) * 100) },
      { label: "Cleanliness", count: totalClean, pct: Math.round((totalClean / 41) * 100) },
    ],
    actions: [
      `Fix Hawalli first — 17 complaints in one week signals a systemic operations failure, not isolated incidents`,
      "Introduce a 3-table-max rule per server during peak hours to reduce wrong orders at Kuwait City",
      "Install a food warming station at Hawalli — 4 cold food complaints suggest a kitchen-to-table delay problem",
    ],
  };
}

function buildGeneralResponse(message) {
  return {
    type: "general",
    headline: "Here's what I can analyse for you",
    message,
    summary:
      "I have full operational visibility across all 5 Al-Bayt branches. Ask me about branch performance, sales trends, inventory risks, staff scheduling, product promotions, or customer complaints — or request a full executive briefing.",
    quickOptions: [
      "Which branch is underperforming today?",
      "Why did sales drop yesterday?",
      "Which products should we promote?",
      "Which branches have inventory risks?",
    ],
    actions: [],
  };
}

// ---- Conversation memory & context awareness ----------------
function injectContext(response, conversationHistory) {
  // If the user asked a follow-up, reference the previous branch
  if (conversationHistory.length > 2) {
    const lastAI = [...conversationHistory].reverse().find((m) => m.role === "assistant");
    if (lastAI?.data?.branch && response.summary) {
      response.contextNote = `Following up on our ${lastAI.data.branch} discussion:`;
    }
  }
  return response;
}

// ---- Main entry point ----------------------------------------
export function getAIResponse(message, conversationHistory = []) {
  const intent = detectIntent(message);

  let response;
  switch (intent) {
    case "performance":  response = buildPerformanceResponse(); break;
    case "sales_drop":   response = buildSalesDropResponse(); break;
    case "promotion":    response = buildPromotionResponse(); break;
    case "inventory":    response = buildInventoryResponse(); break;
    case "executive":    response = buildExecutiveResponse(); break;
    case "staff":        response = buildStaffResponse(); break;
    case "complaints":   response = buildComplaintsResponse(); break;
    default:             response = buildGeneralResponse(message);
  }

  response.intent = intent;
  return injectContext(response, conversationHistory);
}

// Suggested follow-up questions per intent
export const FOLLOWUPS = {
  performance:  ["What's causing Hawalli's decline?", "How is Farwaniya outperforming?", "Show me inventory risks"],
  sales_drop:   ["Which staff issues are contributing?", "What should we promote today?", "Show me complaint analysis"],
  promotion:    ["Which products need better stock?", "Where is demand highest?", "Give me an executive briefing"],
  inventory:    ["Which branches need emergency orders?", "How does this affect tonight's service?", "Staff report"],
  executive:    ["Deep dive on Hawalli", "What should we promote this week?", "Show inventory risks"],
  staff:        ["How are complaints linked to staffing?", "Which branch is performing best?"],
  complaints:   ["What's causing slow service?", "How is Farwaniya keeping complaints low?"],
  general:      ["Which branch is underperforming today?", "Give me a full executive briefing"],
};
