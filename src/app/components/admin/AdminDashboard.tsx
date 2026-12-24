import { useCallback, useEffect, useState } from "react";
import {
  ArrowDownUp,
  ArrowLeft,
  BarChart2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Globe,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

type AdminSection = "overview" | "visitors" | "sources" | "settings";

interface BreakdownItem {
  name: string;
  count: number;
}

interface TrafficSourceItem {
  name: string;
  count: number;
  percentage: number;
  topDomains: BreakdownItem[];
  topLandingPages: BreakdownItem[];
}

interface ActivityRow {
  ts: string;
  date: string;
  vid: string;
  displayName?: string;
  device: string;
  deviceModel: string;
  os: string;
  osName: string;
  browser: string;
  browserName: string;
  screen: string;
  country: string;
  state: string;
  city: string;
  referrer: string;
  referrerDomain: string;
  landingPage: string;
  pagesVisited: string[];
  visitType: "New" | "Returning" | string;
  visitCount: number;
  sessionDurationSec: number;
  lastActivity: string;
  path: string;
}

interface VisitorProfile {
  vid: string;
  displayName?: string;
  firstVisit: string;
  lastVisit: string;
  visitCount: number;
  sessionsCount: number;
  pageViews: number;
  sessionDurationSec?: number;
  visitType: string;
  device: string;
  deviceModel?: string;
  os: string;
  browser: string;
  screen: string;
  country: string;
  state: string;
  city: string;
  source: string;
  referrerDomain: string;
  landingPage: string;
  pagesVisited: string[];
  history: Array<{
    ts: string;
    date: string;
    path: string;
    referrer: string;
    visitType: string;
  }>;
}

interface DailyPoint {
  date: string;
  views: number;
  sessions?: number;
  visitors: number;
  newVisitors: number;
  returningVisitors: number;
}

interface AnalyticsPayload {
  range: string;
  configured: boolean;
  overview: {
    totalVisits: number;
    totalUniqueVisitors: number;
    todayVisits: number;
    todayUniqueVisitors: number;
    activeVisitors: number;
    activeTimeoutSeconds?: number;
    returningVisitors: number;
    newVisitors?: number;
    totalPageViews: number;
  };
  dailySeries: DailyPoint[];
  breakdowns: {
    devices: BreakdownItem[];
    browsers: BreakdownItem[];
    os: BreakdownItem[];
    countries: BreakdownItem[];
    cities: BreakdownItem[];
    trafficSources: TrafficSourceItem[];
    pages: BreakdownItem[];
  };
  filterOptions: {
    devices: string[];
    os: string[];
    browsers: string[];
    countries: string[];
    sources: string[];
  };
  table: {
    rows: ActivityRow[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

const C = {
  bg: "#0D0D0D",
  card: "#151515",
  secondary: "#1B1B1B",
  text: "#F5F5F5",
  muted: "#A1A1AA",
  border: "#292929",
  accent: "#FFFFFF",
  success: "#4ADE80",
  successBg: "rgba(74, 222, 128, 0.12)",
  warning: "#FBBF24",
  warningBg: "rgba(251, 191, 36, 0.12)",
  error: "#F87171",
  errorBg: "rgba(248, 113, 113, 0.12)",
};

function formatIstFull(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatDuration(sec?: number) {
  const s = Math.max(0, Math.round(Number(sec || 0)));
  if (s === 0) return "—";
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
}

function formatLocation(city: string, state: string, country: string) {
  const parts = [city, state, country].filter((p) => p && p !== "Unknown");
  return parts.length > 0 ? parts.join(", ") : "Unknown";
}

function SummaryListCard({
  title,
  items,
  emptyText = "No recorded data yet.",
}: {
  title: string;
  items: BreakdownItem[];
  emptyText?: string;
}) {
  const total = items.reduce((s, i) => s + i.count, 0) || 1;
  return (
    <div style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }}>
      <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, color: "#E4E4E7", letterSpacing: "0.2px" }}>
        {title}
      </h3>
      {items.length === 0 ? (
        <div style={{ fontSize: 12, color: C.muted }}>{emptyText}</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {items.map((item, idx) => {
            const pillColors = ["#00F5FF", "#8B5CF6", "#10B981", "#F59E0B", "#EC4899", "#3B82F6"];
            const col = pillColors[idx % pillColors.length];
            return (
              <div
                key={item.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "7px 10px",
                  borderRadius: 8,
                  background: C.secondary,
                  borderLeft: `3px solid ${col}`,
                  fontSize: 12,
                }}
              >
                <span style={{ color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.name}
                </span>
                <span style={{ color: col, fontFamily: "JetBrains Mono, monospace", fontSize: 11, fontWeight: 600, flexShrink: 0 }}>
                  {item.count} ({Math.round((item.count / total) * 100)}%)
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ViewsGraphCard({
  series,
  range,
  onRangeChange,
}: {
  series: DailyPoint[];
  range: "today" | "yesterday" | "7d" | "14d" | "30d" | "custom";
  onRangeChange: (r: "7d" | "14d" | "30d") => void;
}) {
  const [metric, setMetric] = useState<"views" | "sessions" | "visitors">("views");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const getVal = (p: DailyPoint) => {
    if (metric === "sessions") return Number(p.sessions ?? p.visitors ?? 0);
    if (metric === "visitors") return Number(p.visitors ?? 0);
    return Number(p.views ?? 0);
  };

  const values = series.map(getVal);
  const max = Math.max(...values, 1);
  const total = values.reduce((a, b) => a + b, 0);
  const peak = Math.max(...values, 0);
  const activePoint = hoveredIdx !== null ? series[hoveredIdx] : null;

  const metricThemes = {
    views: {
      accent: "#00F5FF",
      bar: "linear-gradient(180deg, #00F5FF 0%, #3B82F6 100%)",
      barHover: "linear-gradient(180deg, #67E8F9 0%, #60A5FA 100%)",
      glow: "0 0 16px rgba(0, 245, 255, 0.25)",
    },
    sessions: {
      accent: "#A855F7",
      bar: "linear-gradient(180deg, #A855F7 0%, #EC4899 100%)",
      barHover: "linear-gradient(180deg, #C084FC 0%, #F472B6 100%)",
      glow: "0 0 16px rgba(168, 85, 247, 0.25)",
    },
    visitors: {
      accent: "#10B981",
      bar: "linear-gradient(180deg, #10B981 0%, #06B6D4 100%)",
      barHover: "linear-gradient(180deg, #34D399 0%, #22D3EE 100%)",
      glow: "0 0 16px rgba(16, 185, 129, 0.25)",
    },
  };
  const theme = metricThemes[metric];

  return (
    <div style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, backgroundImage: "linear-gradient(90deg, #00F5FF, #A855F7, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Views &amp; Visits Trend
          </h3>
          <div style={{ fontSize: 11, color: theme.accent, marginTop: 2, fontFamily: "JetBrains Mono, monospace" }}>
            {activePoint
              ? `${activePoint.date}: ${getVal(activePoint)} ${metric === "views" ? "page views" : metric === "sessions" ? "visits" : "unique visitors"}`
              : `Total: ${total.toLocaleString()} · Peak: ${peak.toLocaleString()} / day`}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div style={{ display: "inline-flex", background: C.secondary, borderRadius: 8, padding: 2, border: `1px solid ${C.border}` }}>
            {(
              [
                { id: "views", label: "Page Views" },
                { id: "sessions", label: "Visits" },
                { id: "visitors", label: "Unique" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetric(m.id)}
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "none",
                  fontSize: 11,
                  fontWeight: metric === m.id ? 700 : 500,
                  cursor: "pointer",
                  background: metric === m.id ? metricThemes[m.id].accent : "transparent",
                  color: metric === m.id ? "#050505" : C.muted,
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div style={{ display: "inline-flex", gap: 4 }}>
            {(["7d", "14d", "30d"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onRangeChange(r)}
                style={{
                  padding: "4px 9px",
                  borderRadius: 6,
                  fontSize: 11,
                  fontFamily: "JetBrains Mono, monospace",
                  fontWeight: 700,
                  cursor: "pointer",
                  background: range === r ? `${theme.accent}22` : C.secondary,
                  color: range === r ? theme.accent : C.muted,
                  border: `1px solid ${range === r ? theme.accent : C.border}`,
                }}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {series.length === 0 ? (
        <div style={{ padding: "32px 0", textAlign: "center", fontSize: 12, color: C.muted }}>
          No daily view data recorded for this range.
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 168, paddingTop: 14 }}>
          {series.map((point, idx) => {
            const val = getVal(point);
            const heightPct = val === 0 ? 4 : Math.max((val / max) * 100, 10);
            const isHov = hoveredIdx === idx;
            const shortDate = point.date.slice(5);
            return (
              <div
                key={point.date}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                title={`${point.date}: ${val}`}
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 6,
                  height: "100%",
                  cursor: "default",
                }}
              >
                <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", fontWeight: 700, color: val > 0 ? theme.accent : C.muted }}>
                  {val > 0 ? val : ""}
                </span>
                <div
                  style={{
                    width: "100%",
                    maxWidth: 28,
                    height: `${heightPct}%`,
                    borderRadius: "6px 6px 2px 2px",
                    background: val === 0 ? C.border : isHov ? theme.barHover : theme.bar,
                    boxShadow: val > 0 && isHov ? theme.glow : "none",
                    transition: "height 0.25s ease, background 0.15s ease, box-shadow 0.15s ease",
                  }}
                />
                <span style={{ fontSize: 9, fontFamily: "JetBrains Mono, monospace", color: isHov ? C.text : C.muted, whiteSpace: "nowrap" }}>
                  {series.length <= 14 ? shortDate : shortDate.slice(3)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [section, setSection] = useState<AdminSection>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [checkingSession, setCheckingSession] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Filters & table state
  const [range, setRange] = useState<"today" | "yesterday" | "7d" | "14d" | "30d" | "custom">("14d");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [deviceFilter, setDeviceFilter] = useState("");
  const [browserFilter, setBrowserFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [visitTypeFilter, setVisitTypeFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("ts");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [selectedVisitor, setSelectedVisitor] = useState<VisitorProfile | null>(null);
  const [loadingVisitor, setLoadingVisitor] = useState(false);

  const fetchAnalytics = useCallback(async () => {
    setLoadingData(true);
    setDataError(null);
    try {
      const params = new URLSearchParams({
        range,
        sortBy,
        sortDir,
        page: String(page),
        limit: String(limit),
      });
      if (range === "custom" && customFrom && customTo) {
        params.set("from", customFrom);
        params.set("to", customTo);
      }
      if (deviceFilter) params.set("device", deviceFilter);
      if (browserFilter) params.set("browser", browserFilter);
      if (locationFilter) params.set("country", locationFilter);
      if (sourceFilter) params.set("source", sourceFilter);
      if (visitTypeFilter) params.set("visitType", visitTypeFilter);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());

      const res = await fetch(`/api/admin/analytics?${params.toString()}`, {
        credentials: "include",
        headers: { Accept: "application/json" },
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.success) {
        setDataError(json.error || "Failed to load analytics.");
        return;
      }
      setAnalytics(json);
    } catch {
      setDataError("Unable to reach analytics API.");
    } finally {
      setLoadingData(false);
    }
  }, [
    range,
    customFrom,
    customTo,
    deviceFilter,
    browserFilter,
    locationFilter,
    sourceFilter,
    visitTypeFilter,
    searchQuery,
    sortBy,
    sortDir,
    page,
    limit,
  ]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { credentials: "include" });
        const json = await res.json();
        setConfigured(Boolean(json.configured));
        setAuthenticated(Boolean(json.authenticated));
      } catch {
        setDataError("Unable to verify admin session.");
      } finally {
        setCheckingSession(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchAnalytics();
    }
  }, [authenticated, fetchAnalytics]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!username.trim()) {
      setLoginError("Please enter your username.");
      return;
    }
    if (!password || password.length === 0) {
      setLoginError("Please enter the admin password.");
      return;
    }
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok || !json.authenticated) {
        if (res.status === 503) setConfigured(false);
        setLoginError(json.error || "Authentication failed.");
        return;
      }
      setUsername("");
      setPassword("");
      setAuthenticated(true);
    } catch {
      setLoginError("Network error during login.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "include" }).catch(() => {});
    setAuthenticated(false);
    setAnalytics(null);
    setSelectedVisitor(null);
  };

  const openVisitorDetail = async (row: ActivityRow) => {
    setLoadingVisitor(true);
    setSelectedVisitor({
      vid: row.vid,
      displayName: row.displayName,
      firstVisit: row.ts,
      lastVisit: row.lastActivity,
      visitCount: row.visitCount,
      sessionsCount: row.visitCount,
      pageViews: row.pagesVisited.length,
      sessionDurationSec: row.sessionDurationSec,
      visitType: row.visitType,
      device: row.device,
      deviceModel: row.deviceModel,
      os: row.os,
      browser: row.browser,
      screen: row.screen,
      country: row.country,
      state: row.state,
      city: row.city,
      source: row.referrer,
      referrerDomain: row.referrerDomain,
      landingPage: row.landingPage,
      pagesVisited: row.pagesVisited,
      history: [{ ts: row.ts, date: row.date, path: row.path, referrer: row.referrer, visitType: row.visitType }],
    });
    try {
      const res = await fetch(`/api/admin/analytics?visitorId=${encodeURIComponent(row.vid)}`, {
        credentials: "include",
      });
      if (res.ok) {
        const json = await res.json();
        if (json.visitor) setSelectedVisitor(json.visitor);
      }
    } catch {
      // Keep row fallback
    } finally {
      setLoadingVisitor(false);
    }
  };

  const copyId = async (vid: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await navigator.clipboard.writeText(vid);
      setCopiedId(vid);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  const exportCsv = () => {
    if (!analytics || analytics.table.rows.length === 0) return;
    const headers = [
      "Visitor Name",
      "Anonymous ID",
      "Date & Time (IST)",
      "Location",
      "Device",
      "Operating System",
      "Browser",
      "Traffic Source",
      "Landing Page",
      "Visitor Type",
      "Total Visits",
      "Last Seen (IST)",
    ];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csvRows = [
      headers.map(esc).join(","),
      ...analytics.table.rows.map((r) =>
        [
          r.displayName || "Anonymous Visitor",
          r.vid,
          formatIstFull(r.ts),
          formatLocation(r.city, r.state, r.country),
          r.device,
          r.os,
          r.browser,
          r.referrer,
          r.landingPage,
          r.visitType,
          r.visitCount,
          formatIstFull(r.lastActivity),
        ]
          .map(esc)
          .join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `visitors-${range}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSort = (col: string) => {
    if (sortBy === col) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(col);
      setSortDir("desc");
    }
    setPage(1);
  };

  const clearFilters = () => {
    setRange("14d");
    setCustomFrom("");
    setCustomTo("");
    setDeviceFilter("");
    setBrowserFilter("");
    setLocationFilter("");
    setSourceFilter("");
    setVisitTypeFilter("");
    setSearchQuery("");
    setPage(1);
  };

  const inputStyle: React.CSSProperties = {
    padding: "8px 11px",
    borderRadius: 8,
    background: C.secondary,
    border: `1px solid ${C.border}`,
    color: C.text,
    fontSize: 12,
    fontFamily: "Inter, sans-serif",
    outline: "none",
  };

  const navItems: Array<{ id: AdminSection; label: string; icon: typeof LayoutDashboard }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "visitors", label: "Visitors", icon: Users },
    { id: "sources", label: "Traffic Sources", icon: Globe },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Login / Session Check View
  if (checkingSession || !authenticated) {
    return (
      <div style={{ minHeight: "100vh", background: C.bg, color: C.text, padding: "24px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ maxWidth: 420, width: "100%", margin: "0 auto 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 8,
              background: C.card,
              border: `1px solid ${C.border}`,
              color: C.text,
              fontSize: 12,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={14} /> Portfolio
          </a>
        </div>

        {checkingSession ? (
          <div style={{ margin: "80px auto", color: C.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 13 }}>
            Verifying admin session...
          </div>
        ) : (
          <div style={{ maxWidth: 400, width: "100%", margin: "40px auto", padding: 28, borderRadius: 14, background: C.card, border: `1px solid ${C.border}` }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: C.secondary, border: `1px solid ${C.border}`, color: C.accent, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Lock size={18} />
            </div>
            <h1 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 700, fontFamily: "Outfit, sans-serif", color: C.text }}>
              Admin Login
            </h1>
            <p style={{ margin: "0 0 20px", fontSize: 13, color: C.muted, lineHeight: 1.5 }}>
              Sign in to access private portfolio visitor analytics.
            </p>

            {!configured && (
              <div role="alert" style={{ marginBottom: 16, padding: "10px 12px", borderRadius: 8, background: C.warningBg, border: `1px solid ${C.warning}40`, color: C.warning, fontSize: 12, lineHeight: 1.5 }}>
                Set <code>ADMIN_PASSWORD</code> in environment variables to enable admin login.
              </div>
            )}

            {loginError && (
              <div role="alert" style={{ marginBottom: 16, padding: "10px 12px", borderRadius: 8, background: C.errorBg, border: `1px solid ${C.error}40`, color: C.error, fontSize: 12 }}>
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <label htmlFor="admin-username" style={{ display: "block", fontSize: 11, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: C.muted, marginBottom: 8 }}>
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                autoComplete="username"
                style={{ ...inputStyle, width: "100%", padding: "11px 12px", fontSize: 14, marginBottom: 14 }}
              />
              <label htmlFor="admin-password" style={{ display: "block", fontSize: 11, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: C.muted, marginBottom: 8 }}>
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                autoComplete="current-password"
                style={{ ...inputStyle, width: "100%", padding: "11px 12px", fontSize: 14, marginBottom: 16 }}
              />
              <button
                type="submit"
                disabled={loggingIn || !configured}
                style={{
                  width: "100%",
                  padding: "11px 16px",
                  borderRadius: 8,
                  border: "none",
                  background: C.accent,
                  color: C.bg,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: loggingIn || !configured ? "not-allowed" : "pointer",
                  opacity: loggingIn || !configured ? 0.55 : 1,
                }}
              >
                {loggingIn ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, display: "flex", flexDirection: "column" }}>
      {/* Mobile Header */}
      <div
        className="admin-mobile-bar"
        style={{
          display: "none",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: C.card,
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "Outfit, sans-serif", color: C.text }}>
            Admin Panel
          </span>
          <span style={{ fontSize: 11, color: C.success, fontWeight: 600 }}>· Vinay Kumar</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-label="Toggle admin menu"
          style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 8, padding: 6, color: C.text, cursor: "pointer", display: "inline-flex" }}
        >
          {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        {/* Sidebar */}
        <aside
          className={`admin-sidebar ${mobileNavOpen ? "open" : ""}`}
          style={{
            width: 224,
            flexShrink: 0,
            background: C.card,
            borderRight: `1px solid ${C.border}`,
            padding: "20px 14px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ padding: "0 8px 18px", borderBottom: `1px solid ${C.border}`, marginBottom: 14 }}>
              <div style={{ fontSize: 16, fontWeight: 800, fontFamily: "Outfit, sans-serif", backgroundImage: "linear-gradient(135deg, #00F5FF, #8B5CF6, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Admin Panel
              </div>
              <div style={{ fontSize: 12, color: C.text, fontWeight: 600, marginTop: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.success, display: "inline-block" }} />
                Vinay Kumar
              </div>
              <div style={{ fontSize: 11, color: "#A78BFA", marginTop: 2 }}>Visitor Intelligence</div>
            </div>

            <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSection(item.id);
                      setMobileNavOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: "none",
                      background: active ? C.secondary : "transparent",
                      color: active ? C.accent : C.muted,
                      fontSize: 13,
                      fontWeight: active ? 600 : 500,
                      cursor: "pointer",
                      textAlign: "left",
                      width: "100%",
                    }}
                  >
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
            <a
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 8,
                color: C.muted,
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              <ArrowLeft size={15} /> Back to Portfolio
            </a>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 8,
                border: "none",
                background: "transparent",
                color: C.error,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
              }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, minWidth: 0, padding: "clamp(16px, 3vw, 28px)", overflowX: "hidden" }}>
          {/* Top Action Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, fontFamily: "Outfit, sans-serif", backgroundImage: "linear-gradient(90deg, #F5F5F5, #00F5FF, #A855F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {section === "overview" && "Overview"}
                {section === "visitors" && "Visitors"}
                {section === "sources" && "Traffic Sources"}
                {section === "settings" && "Settings"}
              </h1>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                Welcome, <span style={{ color: "#00F5FF", fontWeight: 600 }}>Vinay Kumar</span> · All timestamps in IST
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={exportCsv}
                disabled={!analytics || analytics.table.rows.length === 0}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 12px",
                  borderRadius: 8,
                  background: C.card,
                  border: `1px solid ${C.border}`,
                  color: C.text,
                  fontSize: 12,
                  cursor: !analytics || analytics.table.rows.length === 0 ? "not-allowed" : "pointer",
                  opacity: !analytics || analytics.table.rows.length === 0 ? 0.5 : 1,
                }}
              >
                <Download size={13} /> Export CSV
              </button>
              <button
                type="button"
                onClick={fetchAnalytics}
                disabled={loadingData}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 12px",
                  borderRadius: 8,
                  background: C.accent,
                  border: "none",
                  color: C.bg,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <RefreshCw size={13} /> {loadingData ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>

          {dataError && (
            <div role="alert" style={{ marginBottom: 16, padding: "12px 14px", borderRadius: 8, background: C.errorBg, border: `1px solid ${C.error}40`, color: C.error, fontSize: 13 }}>
              {dataError}
            </div>
          )}

          {loadingData && !analytics ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 12 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} style={{ height: 88, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }} />
              ))}
            </div>
          ) : analytics && (
            <>
              {/* OVERVIEW SECTION */}
              {section === "overview" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 175px), 1fr))", gap: 12 }}>
                    {[
                      { label: "Total Visits", value: analytics.overview.totalVisits.toLocaleString(), sub: "All genuine sessions", accent: "#00F5FF" },
                      { label: "Unique Visitors", value: analytics.overview.totalUniqueVisitors.toLocaleString(), sub: "Distinct anonymous IDs", accent: "#A855F7" },
                      { label: "Today's Visits", value: analytics.overview.todayVisits.toLocaleString(), sub: "Sessions today (IST)", accent: "#10B981" },
                      { label: "Today's Unique Visitors", value: analytics.overview.todayUniqueVisitors.toLocaleString(), sub: "Unique today (IST)", accent: "#38BDF8" },
                      { label: "Returning Visitors", value: analytics.overview.returningVisitors.toLocaleString(), sub: "Repeat visitors", accent: "#F59E0B" },
                      { label: "New Visitors", value: (analytics.overview.newVisitors ?? 0).toLocaleString(), sub: "First-time visitors", accent: "#EC4899" },
                      { label: "Total Page Views", value: analytics.overview.totalPageViews.toLocaleString(), sub: "Cumulative page views", accent: "#3B82F6" },
                      { label: "Active Visitors", value: analytics.overview.activeVisitors.toLocaleString(), sub: `${Math.round((analytics.overview.activeTimeoutSeconds || 300) / 60)}m activity timeout`, accent: "#34D399" },
                    ].map((card) => (
                      <div key={card.label} style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${card.accent}30`, borderTop: `2px solid ${card.accent}` }}>
                        <div style={{ fontSize: 12, color: card.accent, fontWeight: 600, marginBottom: 8 }}>{card.label}</div>
                        <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "Outfit, sans-serif", color: C.text, fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>
                          {card.value}
                        </div>
                        <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>{card.sub}</div>
                      </div>
                    ))}
                  </div>

                  <ViewsGraphCard
                    series={analytics.dailySeries || []}
                    range={range}
                    onRangeChange={(r) => {
                      setRange(r);
                      setPage(1);
                    }}
                  />

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 12 }}>
                    <SummaryListCard title="Top Countries" items={analytics.breakdowns.countries.slice(0, 6)} />
                    <SummaryListCard title="Top Cities" items={analytics.breakdowns.cities.slice(0, 6)} />
                    <SummaryListCard title="Devices & Browsers" items={[...analytics.breakdowns.devices.slice(0, 3), ...analytics.breakdowns.browsers.slice(0, 3)]} />
                    <SummaryListCard title="Most Visited Pages" items={analytics.breakdowns.pages.slice(0, 6)} />
                  </div>
                </div>
              )}

              {/* VISITORS SECTION (Filters + 12-Column Table) */}
              {(section === "visitors" || section === "overview") && (
                <div style={{ marginTop: section === "overview" ? 20 : 0, display: "flex", flexDirection: "column", gap: 14 }}>
                  {section === "visitors" && (
                    <div style={{ padding: 14, borderRadius: 12, background: C.card, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          {(
                            [
                              { id: "today", label: "Today" },
                              { id: "yesterday", label: "Yesterday" },
                              { id: "7d", label: "7D" },
                              { id: "14d", label: "14D" },
                              { id: "30d", label: "30D" },
                              { id: "custom", label: "Custom" },
                            ] as const
                          ).map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => { setRange(r.id); setPage(1); }}
                              style={{
                                padding: "5px 10px",
                                borderRadius: 6,
                                fontSize: 11,
                                fontWeight: 600,
                                cursor: "pointer",
                                background: range === r.id ? C.accent : C.secondary,
                                color: range === r.id ? C.bg : C.muted,
                                border: `1px solid ${range === r.id ? C.accent : C.border}`,
                              }}
                            >
                              {r.label}
                            </button>
                          ))}
                          {range === "custom" && (
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <input type="date" value={customFrom} onChange={(e) => { setCustomFrom(e.target.value); setPage(1); }} style={inputStyle} aria-label="From date" />
                              <span style={{ fontSize: 11, color: C.muted }}>to</span>
                              <input type="date" value={customTo} onChange={(e) => { setCustomTo(e.target.value); setPage(1); }} style={inputStyle} aria-label="To date" />
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={clearFilters}
                          style={{ padding: "5px 10px", borderRadius: 6, background: "transparent", border: `1px solid ${C.border}`, color: C.muted, fontSize: 11, cursor: "pointer" }}
                        >
                          Clear Filters
                        </button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: 8 }}>
                        <div style={{ position: "relative" }}>
                          <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.muted }} />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
                            placeholder="Search ID or name..."
                            aria-label="Search by visitor ID or display name"
                            style={{ ...inputStyle, width: "100%", paddingLeft: 30 }}
                          />
                        </div>
                        <select value={deviceFilter} onChange={(e) => { setDeviceFilter(e.target.value); setPage(1); }} style={inputStyle} aria-label="Filter by device">
                          <option value="">All Devices</option>
                          {analytics.filterOptions.devices.map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                        <select value={browserFilter} onChange={(e) => { setBrowserFilter(e.target.value); setPage(1); }} style={inputStyle} aria-label="Filter by browser">
                          <option value="">All Browsers</option>
                          {analytics.filterOptions.browsers.map((b) => <option key={b} value={b}>{b}</option>)}
                        </select>
                        <select value={locationFilter} onChange={(e) => { setLocationFilter(e.target.value); setPage(1); }} style={inputStyle} aria-label="Filter by location">
                          <option value="">All Locations</option>
                          {analytics.filterOptions.countries.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <select value={sourceFilter} onChange={(e) => { setSourceFilter(e.target.value); setPage(1); }} style={inputStyle} aria-label="Filter by traffic source">
                          <option value="">All Sources</option>
                          {analytics.filterOptions.sources.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <select value={visitTypeFilter} onChange={(e) => { setVisitTypeFilter(e.target.value); setPage(1); }} style={inputStyle} aria-label="Filter by visitor type">
                          <option value="">New &amp; Returning</option>
                          <option value="New">New Visitors</option>
                          <option value="Returning">Returning Visitors</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Detailed Visitor Table */}
                  <div style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
                      <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: C.text }}>
                        {section === "overview" ? `Recent Visitors (${analytics.table.total})` : `All Visitors (${analytics.table.total})`}
                      </h2>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                        {section === "overview" && (
                          <button
                            type="button"
                            onClick={() => setSection("visitors")}
                            style={{ padding: "5px 10px", borderRadius: 6, background: C.secondary, border: `1px solid ${C.border}`, color: C.text, fontSize: 11, cursor: "pointer" }}
                          >
                            Filter &amp; Search All →
                          </button>
                        )}
                        <select value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }} style={inputStyle} aria-label="Rows per page">
                          {[10, 25, 50].map((n) => <option key={n} value={n}>{n} / page</option>)}
                        </select>
                      </div>
                    </div>

                    {analytics.table.rows.length === 0 ? (
                      <div style={{ padding: "28px 12px", textAlign: "center", fontSize: 13, color: C.muted }}>
                        No visitor records match the selected filters.
                      </div>
                    ) : (
                      <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, textAlign: "left" }}>
                          <thead>
                            <tr style={{ borderBottom: `1px solid ${C.border}`, color: C.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10, textTransform: "uppercase" }}>
                              {[
                                { label: "Visitor Name", key: "" },
                                { label: "Anonymous ID", key: "vid" },
                                { label: "Date & Time (IST)", key: "ts" },
                                { label: "Location", key: "country" },
                                { label: "Device", key: "device" },
                                { label: "Operating System", key: "os" },
                                { label: "Browser", key: "browser" },
                                { label: "Traffic Source", key: "referrer" },
                                { label: "Landing Page", key: "" },
                                { label: "Visitor Type", key: "visitType" },
                                { label: "Total Visits", key: "visitCount" },
                                { label: "Last Seen", key: "lastActivity" },
                              ].map((col) => (
                                <th
                                  key={col.label}
                                  onClick={() => col.key && toggleSort(col.key)}
                                  style={{
                                    padding: "10px 10px",
                                    whiteSpace: "nowrap",
                                    cursor: col.key ? "pointer" : "default",
                                    userSelect: "none",
                                  }}
                                >
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                    {col.label}
                                    {col.key && <ArrowDownUp size={10} style={{ opacity: sortBy === col.key ? 1 : 0.35 }} />}
                                  </span>
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {analytics.table.rows.map((row, idx) => (
                              <tr
                                key={`${row.vid}-${row.ts}-${idx}`}
                                onClick={() => openVisitorDetail(row)}
                                style={{ borderBottom: `1px solid ${C.border}`, color: C.text, cursor: "pointer" }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = C.secondary; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                              >
                                <td style={{ padding: "10px", whiteSpace: "nowrap", color: row.displayName ? C.text : C.muted }}>
                                  {row.displayName || "Anonymous Visitor"}
                                </td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>
                                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                                    <span style={{ textDecoration: "underline", color: C.text }}>{row.vid.slice(0, 14)}…</span>
                                    <button
                                      type="button"
                                      aria-label={`Copy ${row.vid}`}
                                      onClick={(e) => copyId(row.vid, e)}
                                      style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", padding: 2, display: "inline-flex" }}
                                    >
                                      {copiedId === row.vid ? <Check size={12} style={{ color: C.success }} /> : <Copy size={12} />}
                                    </button>
                                  </span>
                                </td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: C.muted }}>
                                  {formatIstFull(row.ts)}
                                </td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>{formatLocation(row.city, row.state, row.country)}</td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>{row.device}</td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>{row.os}</td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>{row.browser}</td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>{row.referrer}</td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: C.muted }}>
                                  {row.landingPage}
                                </td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>
                                  <span
                                    style={{
                                      padding: "2px 8px",
                                      borderRadius: 999,
                                      fontSize: 10,
                                      fontFamily: "JetBrains Mono, monospace",
                                      fontWeight: 600,
                                      background: row.visitType === "Returning" ? C.warningBg : C.successBg,
                                      color: row.visitType === "Returning" ? C.warning : C.success,
                                    }}
                                  >
                                    {row.visitType}
                                  </span>
                                </td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace", fontWeight: 600 }}>
                                  {row.visitCount}
                                </td>
                                <td style={{ padding: "10px", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: C.muted }}>
                                  {formatIstFull(row.lastActivity)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Pagination */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
                      <span style={{ fontSize: 12, color: C.muted, fontFamily: "JetBrains Mono, monospace" }}>
                        Page {analytics.table.page} of {analytics.table.totalPages} ({analytics.table.total} records)
                      </span>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          disabled={analytics.table.page <= 1}
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "6px 10px",
                            borderRadius: 8,
                            border: `1px solid ${C.border}`,
                            background: C.secondary,
                            color: C.text,
                            fontSize: 12,
                            cursor: analytics.table.page <= 1 ? "not-allowed" : "pointer",
                            opacity: analytics.table.page <= 1 ? 0.45 : 1,
                          }}
                        >
                          <ChevronLeft size={14} /> Prev
                        </button>
                        <button
                          type="button"
                          disabled={analytics.table.page >= analytics.table.totalPages}
                          onClick={() => setPage((p) => Math.min(analytics.table.totalPages, p + 1))}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "6px 10px",
                            borderRadius: 8,
                            border: `1px solid ${C.border}`,
                            background: C.secondary,
                            color: C.text,
                            fontSize: 12,
                            cursor: analytics.table.page >= analytics.table.totalPages ? "not-allowed" : "pointer",
                            opacity: analytics.table.page >= analytics.table.totalPages ? 0.45 : 1,
                          }}
                        >
                          Next <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TRAFFIC SOURCES SECTION */}
              {section === "sources" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                      <BarChart2 size={15} style={{ color: C.text }} />
                      <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: C.text }}>
                        Traffic Source Breakdown
                      </h2>
                    </div>
                    {analytics.breakdowns.trafficSources.length === 0 ? (
                      <div style={{ fontSize: 12, color: C.muted }}>No traffic sources recorded yet.</div>
                    ) : (
                      <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, textAlign: "left" }}>
                          <thead>
                            <tr style={{ borderBottom: `1px solid ${C.border}`, color: C.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10, textTransform: "uppercase" }}>
                              <th style={{ padding: "8px 10px" }}>Source</th>
                              <th style={{ padding: "8px 10px" }}>Visitors</th>
                              <th style={{ padding: "8px 10px" }}>Share</th>
                              <th style={{ padding: "8px 10px" }}>Top Referring Domains</th>
                              <th style={{ padding: "8px 10px" }}>Top Landing Pages</th>
                            </tr>
                          </thead>
                          <tbody>
                            {analytics.breakdowns.trafficSources.map((src) => (
                              <tr key={src.name} style={{ borderBottom: `1px solid ${C.border}`, color: C.text }}>
                                <td style={{ padding: "10px", fontWeight: 600 }}>{src.name}</td>
                                <td style={{ padding: "10px", fontFamily: "JetBrains Mono, monospace" }}>{src.count}</td>
                                <td style={{ padding: "10px", fontFamily: "JetBrains Mono, monospace", color: C.muted }}>{src.percentage}%</td>
                                <td style={{ padding: "10px", color: C.muted }}>{src.topDomains.map((d) => d.name).join(", ") || "Direct"}</td>
                                <td style={{ padding: "10px", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: C.muted }}>
                                  {src.topLandingPages.map((p) => p.name).join(", ") || "/"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  <ViewsGraphCard
                    series={analytics.dailySeries || []}
                    range={range}
                    onRangeChange={(r) => {
                      setRange(r);
                      setPage(1);
                    }}
                  />

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 12 }}>
                    <SummaryListCard title="Most Visited Pages" items={analytics.breakdowns.pages} />
                    <SummaryListCard title="Operating Systems" items={analytics.breakdowns.os} />
                    <SummaryListCard title="Browsers" items={analytics.breakdowns.browsers} />
                  </div>
                </div>
              )}

              {/* SETTINGS SECTION */}
              {section === "settings" && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 14 }}>
                  <div style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <ShieldCheck size={16} style={{ color: C.success }} />
                      <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: C.text }}>Security &amp; Session Status</h2>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12, color: C.muted }}>
                      <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", borderRadius: 8, background: C.secondary }}>
                        <span>Admin Authentication</span>
                        <span style={{ color: C.success, fontWeight: 600 }}>Active (HttpOnly Cookie)</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", borderRadius: 8, background: C.secondary }}>
                        <span>Upstash Redis Persistence</span>
                        <span style={{ color: C.success, fontWeight: 600 }}>Connected</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", borderRadius: 8, background: C.secondary }}>
                        <span>Active Visitor Timeout</span>
                        <span style={{ color: C.text, fontFamily: "JetBrains Mono, monospace" }}>5 minutes</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: 18, borderRadius: 12, background: C.card, border: `1px solid ${C.border}` }}>
                    <h2 style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 600, color: C.text }}>Privacy Policy &amp; Data Scope</h2>
                    <p style={{ margin: "0 0 14px", fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
                      Visitors are tracked using persistent anonymous IDs stored in first-party browser storage. No raw IP addresses, passwords, or personal identities are stored or displayed.
                    </p>
                    <button
                      type="button"
                      onClick={handleLogout}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "8px 14px",
                        borderRadius: 8,
                        background: C.errorBg,
                        border: `1px solid ${C.error}40`,
                        color: C.error,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      <LogOut size={14} /> End Admin Session
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Visitor Detail Slide-Over Panel */}
      {selectedVisitor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visitor Details"
          onClick={() => setSelectedVisitor(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(480px, 100vw)",
              height: "100%",
              overflowY: "auto",
              padding: 24,
              background: C.card,
              borderLeft: `1px solid ${C.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, borderBottom: `1px solid ${C.border}` }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, fontFamily: "Outfit, sans-serif", color: C.text }}>
                Visitor Details
              </h2>
              <button
                type="button"
                aria-label="Close visitor detail panel"
                onClick={() => setSelectedVisitor(null)}
                style={{ background: C.secondary, border: `1px solid ${C.border}`, borderRadius: 8, padding: 6, color: C.text, cursor: "pointer", display: "inline-flex" }}
              >
                <X size={16} />
              </button>
            </div>

            {loadingVisitor && (
              <div style={{ fontSize: 12, color: C.muted }}>Loading complete visitor record...</div>
            )}

            {/* IDENTITY */}
            <div>
              <div style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: C.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                Identity
              </div>
              <div style={{ padding: 12, borderRadius: 10, background: C.secondary, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 8, fontSize: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: C.muted }}>Display Name</span>
                  <span style={{ color: C.text, fontWeight: 600 }}>{selectedVisitor.displayName || "Anonymous Visitor"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <span style={{ color: C.muted }}>Visitor ID</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <code style={{ color: C.text, fontSize: 11, wordBreak: "break-all" }}>{selectedVisitor.vid}</code>
                    <button
                      type="button"
                      onClick={() => copyId(selectedVisitor.vid)}
                      style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 6, padding: "3px 6px", color: C.text, fontSize: 10, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                    >
                      {copiedId === selectedVisitor.vid ? <Check size={11} style={{ color: C.success }} /> : <Copy size={11} />}
                      {copiedId === selectedVisitor.vid ? "Copied" : "Copy"}
                    </button>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: C.muted }}>Status</span>
                  <span style={{ color: selectedVisitor.visitType === "Returning" ? C.warning : C.success, fontWeight: 600 }}>{selectedVisitor.visitType}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: C.muted }}>First Visit (IST)</span>
                  <span style={{ color: C.text, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>{formatIstFull(selectedVisitor.firstVisit)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: C.muted }}>Last Visit (IST)</span>
                  <span style={{ color: C.text, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>{formatIstFull(selectedVisitor.lastVisit)}</span>
                </div>
              </div>
            </div>

            {/* DEVICE */}
            <div>
              <div style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: C.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                Device
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { label: "Device Type", val: `${selectedVisitor.device}${selectedVisitor.deviceModel && selectedVisitor.deviceModel !== "Unknown" ? ` (${selectedVisitor.deviceModel})` : ""}` },
                  { label: "Operating System", val: selectedVisitor.os },
                  { label: "Browser", val: selectedVisitor.browser },
                  { label: "Screen Resolution", val: selectedVisitor.screen || "Unknown" },
                ].map((item) => (
                  <div key={item.label} style={{ padding: 10, borderRadius: 8, background: C.secondary, border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 3 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: C.text, fontWeight: 500 }}>{item.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* LOCATION */}
            <div>
              <div style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: C.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                Location
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {[
                  { label: "Country", val: selectedVisitor.country || "Unknown" },
                  { label: "State", val: selectedVisitor.state || "Unknown" },
                  { label: "City", val: selectedVisitor.city || "Unknown" },
                ].map((item) => (
                  <div key={item.label} style={{ padding: 10, borderRadius: 8, background: C.secondary, border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 3 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: C.text, fontWeight: 500 }}>{item.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTIVITY */}
            <div>
              <div style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: C.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                Activity
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
                {[
                  { label: "Total Sessions", val: String(selectedVisitor.sessionsCount) },
                  { label: "Total Page Views", val: String(selectedVisitor.pageViews) },
                  { label: "Landing Page", val: selectedVisitor.landingPage },
                  { label: "Traffic Source", val: `${selectedVisitor.source} (${selectedVisitor.referrerDomain})` },
                  { label: "Session Duration", val: formatDuration(selectedVisitor.sessionDurationSec) },
                ].map((item) => (
                  <div key={item.label} style={{ padding: 10, borderRadius: 8, background: C.secondary, border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 3 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: C.text, fontWeight: 500, wordBreak: "break-word" }}>{item.val}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>Visited Pages ({selectedVisitor.pagesVisited.length})</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {selectedVisitor.pagesVisited.map((p) => (
                    <span key={p} style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontFamily: "JetBrains Mono, monospace", background: C.secondary, border: `1px solid ${C.border}`, color: C.text }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>Chronological Visit History (IST)</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {selectedVisitor.history.map((h, i) => (
                    <div key={`${h.ts}-${i}`} style={{ padding: "8px 10px", borderRadius: 8, background: C.secondary, border: `1px solid ${C.border}`, fontSize: 11 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", color: C.text, fontWeight: 500 }}>
                        <span>{h.path}</span>
                        <span style={{ color: h.visitType === "Returning" ? C.warning : C.success, fontFamily: "JetBrains Mono, monospace" }}>{h.visitType}</span>
                      </div>
                      <div style={{ color: C.muted, marginTop: 2 }}>
                        {formatIstFull(h.ts)} · {h.referrer}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .admin-mobile-bar { display: flex !important; }
          .admin-sidebar {
            position: fixed;
            top: 49px;
            left: 0;
            bottom: 0;
            z-index: 1200;
            transform: translateX(-100%);
            transition: transform 0.2s ease;
          }
          .admin-sidebar.open { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
