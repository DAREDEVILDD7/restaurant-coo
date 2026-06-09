import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Cell } from "recharts";
import { Badge, StatCard, MiniBar, AlertBadge, SectionHead } from "./UIComponents";
import { SALES_DATA } from "../data/restaurantData";

const card = {
  background: "#fff",
  border: "0.5px solid rgba(0,0,0,0.1)",
  borderRadius: 12,
  padding: "14px 16px",
  marginBottom: 10,
};

// ---- Performance -------------------------------------------------
export function PerformanceResponse({ data }) {
  return (
    <div>
      <SectionHead icon="📊">Branch Performance</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.summary}</p>
      <div style={card}>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Sales vs Target — All Branches</div>
        {data.tableData.map((row) => (
          <div key={row.branch} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ width: 88, fontSize: 12, color: "#333", fontWeight: 500 }}>{row.branch}</span>
            <div style={{ flex: 1, height: 7, background: "#f0f0f0", borderRadius: 4, overflow: "hidden" }}>
              <div style={{
                width: `${Math.min(100, Math.round((row.today / row.target) * 100))}%`,
                height: "100%",
                background: row.today >= row.target ? "#1D9E75" : row.today >= row.target * 0.9 ? "#EF9F27" : "#D85A30",
                borderRadius: 4,
                transition: "width 0.8s ease",
              }} />
            </div>
            <span style={{ width: 60, fontSize: 12, color: "#555", textAlign: "right" }}>KD {row.today.toLocaleString()}</span>
            <Badge type={row.targetPct >= 0 ? "success" : row.targetPct >= -10 ? "warning" : "danger"}>
              {row.targetPct >= 0 ? "+" : ""}{row.targetPct}%
            </Badge>
          </div>
        ))}
      </div>
      <div style={card}>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>7-Day Revenue Trend</div>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={SALES_DATA.days.map((day, i) => ({
            day,
            Salmiya: SALES_DATA.trend7d.Salmiya[i],
            Hawalli: SALES_DATA.trend7d.Hawalli[i],
            Farwaniya: SALES_DATA.trend7d.Farwaniya[i],
          }))}>
            <XAxis dataKey="day" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} width={40} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="Salmiya" stroke="#1D9E75" dot={false} strokeWidth={2} />
            <Line type="monotone" dataKey="Hawalli" stroke="#D85A30" dot={false} strokeWidth={2} />
            <Line type="monotone" dataKey="Farwaniya" stroke="#534AB7" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- Sales Drop -------------------------------------------------
export function SalesDropResponse({ data }) {
  const chartData = data.drops.concat(data.gains).map((b) => ({
    name: b.branch,
    change: b.pct,
  }));
  return (
    <div>
      <SectionHead icon="📉">Sales Change Analysis</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.headline}</p>
      <div style={card}>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Day-over-day change (%)</div>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart data={chartData} barSize={24}>
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} width={30} />
            <Tooltip formatter={(v) => [`${v}%`, "Change"]} contentStyle={{ fontSize: 12 }} />
            <Bar dataKey="change" radius={[4, 4, 0, 0]}>
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.change >= 0 ? "#1D9E75" : "#D85A30"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {data.reasons && (
        <div style={{ ...card, borderLeft: "3px solid #D85A30", background: "#FAECE7" }}>
          <div style={{ fontWeight: 600, fontSize: 12, color: "#993C1D", marginBottom: 6 }}>Root causes — {data.reasons.branch}</div>
          {data.reasons.reasons.map((r, i) => (
            <div key={i} style={{ fontSize: 12, color: "#7a3030", marginBottom: 4, paddingLeft: 10, borderLeft: "2px solid #F0997B" }}>
              {r}
            </div>
          ))}
        </div>
      )}
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- Promotion --------------------------------------------------
export function PromotionResponse({ data }) {
  return (
    <div>
      <SectionHead icon="🎯">Promotion Strategy</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.headline}</p>
      <div style={card}>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Top products by revenue score</div>
        {data.products.map((p, i) => (
          <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 9 }}>
            <span style={{ width: 18, fontSize: 11, color: "#aaa", fontWeight: 700 }}>{i + 1}</span>
            <span style={{ flex: 1, fontSize: 13, color: "#222", fontWeight: i === 0 ? 600 : 400 }}>{p.name}</span>
            <span style={{ fontSize: 11, color: "#666" }}>{p.count} branches</span>
            <Badge type={p.avgMargin >= 42 ? "success" : p.avgMargin >= 35 ? "info" : "neutral"}>{p.avgMargin}% margin</Badge>
          </div>
        ))}
      </div>
      {data.highMarginLowSales.length > 0 && (
        <div style={{ ...card, borderLeft: "3px solid #1D9E75" }}>
          <div style={{ fontWeight: 600, fontSize: 12, color: "#0F6E56", marginBottom: 6 }}>Hidden gems — high margin, underperforming sales</div>
          {data.highMarginLowSales.map((p) => (
            <div key={p.name + p.branch} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#444", marginBottom: 5 }}>
              <span>{p.name} <span style={{ color: "#888" }}>@ {p.branch}</span></span>
              <Badge type="success">{p.margin}% margin</Badge>
            </div>
          ))}
        </div>
      )}
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- Inventory --------------------------------------------------
export function InventoryResponse({ data }) {
  return (
    <div>
      <SectionHead icon="📦">Inventory Risk Report</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.headline}</p>
      {data.risks.map((r) => (
        <div key={r.branch} style={{ ...card, borderLeft: r.critical.length > 0 ? "3px solid #D85A30" : r.low.length > 0 ? "3px solid #EF9F27" : "3px solid #1D9E75", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>{r.branch}</span>
            {r.critical.length > 0 && <Badge type="danger">Critical</Badge>}
            {r.critical.length === 0 && r.low.length > 0 && <Badge type="warning">Low stock</Badge>}
            {r.critical.length === 0 && r.low.length === 0 && <Badge type="success">Adequate</Badge>}
          </div>
          {Object.entries(data.inventoryByBranch[r.branch]).map(([item, val]) => (
            <MiniBar key={item} label={item} value={val} />
          ))}
        </div>
      ))}
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- Executive --------------------------------------------------
export function ExecutiveResponse({ data }) {
  return (
    <div>
      <SectionHead icon="🏢">Executive Briefing</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.headline}</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
        {data.kpis.map((kpi) => (
          <StatCard key={kpi.label} label={kpi.label} value={kpi.value} delta={kpi.delta} positive={kpi.positive} />
        ))}
      </div>
      <div style={card}>
        <div style={{ fontWeight: 600, fontSize: 12, color: "#D85A30", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>🚨 Critical risks</div>
        {data.topRisks.map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
            <AlertBadge type={r.severity} />
            <span style={{ fontSize: 12, color: "#444", lineHeight: 1.5, flex: 1 }}>{r.text}</span>
          </div>
        ))}
      </div>
      <div style={card}>
        <div style={{ fontWeight: 600, fontSize: 12, color: "#1D9E75", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>✅ Opportunities</div>
        {data.opportunities.map((o, i) => (
          <div key={i} style={{ fontSize: 12, color: "#444", marginBottom: 6, paddingLeft: 10, borderLeft: "2px solid #5DCAA5", lineHeight: 1.5 }}>{o}</div>
        ))}
      </div>
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- Staff ------------------------------------------------------
export function StaffResponse({ data }) {
  return (
    <div>
      <SectionHead icon="👥">Staff & Scheduling</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.headline}</p>
      <div style={card}>
        {data.staffInfo.map((s) => (
          <div key={s.branch} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 9 }}>
            <span style={{ width: 88, fontSize: 12, fontWeight: 500, color: "#333" }}>{s.branch}</span>
            <div style={{ flex: 1, height: 7, background: "#f0f0f0", borderRadius: 4, overflow: "hidden" }}>
              <div style={{
                width: `${Math.round((s.present / s.scheduled) * 100)}%`,
                height: "100%",
                background: s.coverage === "understaffed" ? "#D85A30" : "#1D9E75",
                borderRadius: 4,
              }} />
            </div>
            <span style={{ fontSize: 11, color: "#666", minWidth: 48 }}>{s.present}/{s.scheduled}</span>
            <Badge type={s.coverage === "understaffed" ? "danger" : "success"}>
              {s.coverage}
            </Badge>
          </div>
        ))}
      </div>
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- Complaints -------------------------------------------------
export function ComplaintsResponse({ data }) {
  const max = Math.max(...data.categories.map((c) => c.count));
  return (
    <div>
      <SectionHead icon="💬">Customer Feedback Analysis</SectionHead>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.headline}</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
        {data.categories.map((c) => (
          <div key={c.label} style={{ background: "#fff", border: "0.5px solid rgba(0,0,0,0.1)", borderRadius: 10, padding: "10px 12px" }}>
            <div style={{ fontSize: 11, color: "#888" }}>{c.label}</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: "#111", margin: "2px 0" }}>{c.count}</div>
            <div style={{ height: 4, background: "#f0f0f0", borderRadius: 2 }}>
              <div style={{ width: `${Math.round((c.count / max) * 100)}%`, height: "100%", background: "#D85A30", borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>
      <div style={card}>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Complaints by branch</div>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={data.ranked.map((r) => ({ name: r.branch.split(" ")[0], total: r.total }))} barSize={22}>
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} width={25} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
            <Bar dataKey="total" radius={[4, 4, 0, 0]}>
              {data.ranked.map((r) => (
                <Cell key={r.branch} fill={r.total > 10 ? "#D85A30" : r.total > 5 ? "#EF9F27" : "#1D9E75"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ActionsBlock actions={data.actions} />
    </div>
  );
}

// ---- General ---------------------------------------------------
export function GeneralResponse({ data }) {
  return (
    <div>
      <p style={{ fontSize: 13, color: "#444", marginBottom: 12, lineHeight: 1.6 }}>{data.summary}</p>
    </div>
  );
}

// ---- Actions block (shared) ------------------------------------
function ActionsBlock({ actions }) {
  if (!actions?.length) return null;
  return (
    <div style={{ background: "#0a2a1a", borderRadius: 10, padding: "12px 14px", marginTop: 4 }}>
      <div style={{ fontSize: 11, color: "#5DCAA5", fontWeight: 700, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        ⚡ Recommended actions
      </div>
      {actions.map((a, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < actions.length - 1 ? 7 : 0 }}>
          <span style={{ fontSize: 11, color: "#5DCAA5", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}.</span>
          <span style={{ fontSize: 12, color: "#c8f0df", lineHeight: 1.55 }}>{a}</span>
        </div>
      ))}
    </div>
  );
}
