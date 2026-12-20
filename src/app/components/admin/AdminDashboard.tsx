import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Calendar,
  Eye,
  Globe,
  Lock,
  LogOut,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import ThemeSwitcher from "../ThemeSwitcher";
import { useTheme } from "../../theme";

interface BreakdownItem {
  name: string;
  count: number;
}

interface DailyPoint {
  date: string;
  views: number;
  visitors: number;
}

interface ActivityEvent {
  ts: string;
  date: string;
  vid: string;
  device: string;
  browser: string;
  os: string;
  country: string;
  city: string;
  referrer: string;
  path: string;
}

interface AnalyticsPayload {
  range: string;
  overview: {
    totalViews: number;
    uniqueVisitors: number;
    todayVisitors: number;
    weeklyVisitors: number;
    monthlyVisitors: number;
  };
  dailySeries: DailyPoint[];
  breakdowns: {
    devices: BreakdownItem[];
    browsers: BreakdownItem[];
    os: BreakdownItem[];
    countries: BreakdownItem[];
    cities: BreakdownItem[];
    referrers: BreakdownItem[];
    pages: BreakdownItem[];
  };
  recentActivity: ActivityEvent[];
}

function BreakdownCard({
  title,
  items,
  accent,
  isDay,
}: {
  title: string;
  items: BreakdownItem[];
  accent: string;
  isDay: boolean;
}) {
  const max = Math.max(...items.map((i) => i.count), 1);
  return (
    <div
      style={{
        padding: 20,
        borderRadius: 18,
        background: isDay ? "rgba(255,255,255,0.84)" : "rgba(255,255,255,0.03)",
        border: "1px solid var(--border-subtle)",
        backdropFilter: "blur(18px)",
        boxShadow: isDay ? "var(--shadow-card)" : "none",
      }}
    >
      <h3
        style={{
          margin: "0 0 14px",
          fontSize: 14,
          fontWeight: 700,
          fontFamily: "Outfit, sans-serif",
          color: "var(--text-primary)",
        }}
      >
        {title}
      </h3>
      {items.length === 0 ? (
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>No recorded data yet.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item) => (
            <div key={item.name}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>{item.name}</span>
                <span style={{ color: "var(--text-muted)", fontFamily: "JetBrains Mono, monospace", fontWeight: 600 }}>
                  {item.count}
                </span>
              </div>
              <div style={{ height: 6, borderRadius: 999, background: isDay ? "#EEF0F8" : "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${Math.max((item.count / max) * 100, 6)}%`,
                    borderRadius: 999,
                    background: accent,
                    transition: "width 0.4s ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SeriesChartCard({
  title,
  series,
  metric,
  color,
  isDay,
}: {
  title: string;
  series: DailyPoint[];
  metric: "views" | "visitors";
  color: string;
  isDay: boolean;
}) {
  const max = Math.max(...series.map((d) => d[metric]), 1);
  return (
    <div
      style={{
        padding: 20,
        borderRadius: 18,
        background: isDay ? "rgba(255,255,255,0.84)" : "rgba(255,255,255,0.03)",
        border: "1px solid var(--border-subtle)",
        backdropFilter: "blur(18px)",
        boxShadow: isDay ? "var(--shadow-card)" : "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, fontFamily: "Outfit, sans-serif", color: "var(--text-primary)" }}>
          {title}
        </h3>
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", color: "var(--text-muted)" }}>
          Peak: {Math.max(...series.map((d) => d[metric]), 0)}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 140, paddingTop: 12 }}>
        {series.map((point) => {
          const val = point[metric];
          const heightPct = val === 0 ? 4 : Math.max((val / max) * 100, 10);
          const shortDate = point.date.slice(5);
          return (
            <div
              key={point.date}
              title={`${point.date}: ${val} ${metric}`}
              style={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                height: "100%",
                justifyContent: "flex-end",
              }}
            >
              <span style={{ fontSize: 9, fontFamily: "JetBrains Mono, monospace", color: "var(--text-muted)" }}>
                {val > 0 ? val : ""}
              </span>
              <div
                style={{
                  width: "100%",
                  maxWidth: 26,
                  height: `${heightPct}%`,
                  borderRadius: "6px 6px 2px 2px",
                  background: val === 0 ? (isDay ? "#E7E1F5" : "rgba(255,255,255,0.08)") : color,
                  transition: "height 0.4s ease",
                }}
              />
              <span style={{ fontSize: 9, fontFamily: "JetBrains Mono, monospace", color: "var(--text-subtle)", whiteSpace: "nowrap" }}>
                {series.length <= 14 ? shortDate : shortDate.slice(3)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { isDay } = useTheme();
  const [checkingSession, setCheckingSession] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [range, setRange] = useState<"7d" | "14d" | "30d">("14d");
  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async (selectedRange: "7d" | "14d" | "30d") => {
    setLoadingData(true);
    setDataError(null);
    try {
      const res = await fetch(`/api/admin/analytics?range=${selectedRange}`, {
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
  }, []);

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
      fetchAnalytics(range);
    }
  }, [authenticated, range, fetchAnalytics]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok || !json.authenticated) {
        if (res.status === 503) setConfigured(false);
        setLoginError(json.error || "Authentication failed.");
        return;
      }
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
  };

  const formatIstTimestamp = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div style={{ minHeight: "100vh", padding: "clamp(18px, 3vw, 32px)", maxWidth: 1320, margin: "0 auto" }}>
      {/* Top Bar */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 14px",
              borderRadius: 999,
              background: isDay ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.04)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
              fontSize: 13,
              fontFamily: "Outfit, sans-serif",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={14} /> Portfolio
          </a>
          <h1 style={{ margin: 0, fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 800, fontFamily: "Outfit, sans-serif", color: "var(--text-primary)" }}>
            Admin{" "}
            <span style={{ backgroundImage: "var(--grad-accent)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Analytics
            </span>
          </h1>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ThemeSwitcher />
          {authenticated && (
            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: 999,
                background: isDay ? "rgba(185,28,28,0.08)" : "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: isDay ? "#B91C1C" : "#FCA5A5",
                fontSize: 12,
                fontFamily: "Outfit, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <LogOut size={14} /> Logout
            </button>
          )}
        </div>
      </header>

      {checkingSession ? (
        <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)", fontFamily: "JetBrains Mono, monospace", fontSize: 13 }}>
          Verifying admin session...
        </div>
      ) : !authenticated ? (
        <div style={{ maxWidth: 420, margin: "60px auto", padding: 28, borderRadius: 24, background: isDay ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.03)", border: "1px solid var(--border-strong)", backdropFilter: "blur(24px)", boxShadow: "var(--shadow-card)" }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: isDay ? "rgba(96,69,207,0.12)" : "rgba(0,245,255,0.1)", color: "var(--accent-primary)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <Lock size={20} />
          </div>
          <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 800, fontFamily: "Outfit, sans-serif", color: "var(--text-primary)" }}>
            Admin Login
          </h2>
          <p style={{ margin: "0 0 20px", fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
            Private visitor analytics protected by server-side session authentication.
          </p>

          {!configured && (
            <div role="alert" style={{ marginBottom: 16, padding: "10px 12px", borderRadius: 10, background: isDay ? "rgba(180,83,9,0.1)" : "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", color: isDay ? "#92400E" : "#FCD34D", fontSize: 12, lineHeight: 1.5 }}>
              Set <code>ADMIN_PASSWORD</code> in your environment variables (<code>.env</code> locally / Vercel Settings) to enable admin login.
            </div>
          )}

          {loginError && (
            <div role="alert" style={{ marginBottom: 16, padding: "10px 12px", borderRadius: 10, background: isDay ? "rgba(185,28,28,0.08)" : "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)", color: isDay ? "#B91C1C" : "#FCA5A5", fontSize: 12 }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label htmlFor="admin-password" style={{ display: "block", fontSize: 10, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "2px", color: "var(--text-label)", fontWeight: 600, marginBottom: 8 }}>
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
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 12,
                background: isDay ? "#F0EEFF" : "rgba(255,255,255,0.04)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                fontSize: 14,
                outline: "none",
                marginBottom: 16,
              }}
            />
            <button
              type="submit"
              disabled={loggingIn || !configured}
              style={{
                width: "100%",
                padding: 13,
                borderRadius: 12,
                border: "none",
                background: isDay ? "linear-gradient(135deg,#8065E8,#68A9F5)" : "linear-gradient(135deg,#00F5FF,#3B82F6)",
                color: isDay ? "#FFFFFF" : "#000000",
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "Outfit, sans-serif",
                cursor: loggingIn || !configured ? "not-allowed" : "pointer",
                opacity: loggingIn || !configured ? 0.65 : 1,
              }}
            >
              {loggingIn ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Privacy Notice + Controls */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, padding: "12px 16px", borderRadius: 14, background: isDay ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--text-muted)" }}>
              <ShieldCheck size={16} style={{ color: isDay ? "#047857" : "#10B981", flexShrink: 0 }} />
              <span>
                <strong style={{ color: "var(--text-primary)" }}>Privacy-first analytics:</strong> Anonymous IDs only. No personal identities, emails, phone numbers, raw IPs, or invasive fingerprinting are stored.
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {(["7d", "14d", "30d"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: 11,
                    fontFamily: "JetBrains Mono, monospace",
                    fontWeight: 600,
                    cursor: "pointer",
                    background: range === r ? (isDay ? "#6045CF" : "rgba(0,245,255,0.16)") : "transparent",
                    color: range === r ? (isDay ? "#FFFFFF" : "#00F5FF") : "var(--text-muted)",
                    border: `1px solid ${range === r ? (isDay ? "#6045CF" : "rgba(0,245,255,0.45)") : "var(--border-subtle)"}`,
                  }}
                >
                  {r.toUpperCase()}
                </button>
              ))}
              <button
                type="button"
                onClick={() => fetchAnalytics(range)}
                disabled={loadingData}
                aria-label="Refresh analytics"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontFamily: "JetBrains Mono, monospace",
                  cursor: "pointer",
                  background: isDay ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <RefreshCw size={12} /> {loadingData ? "..." : "Refresh"}
              </button>
            </div>
          </div>

          {dataError && (
            <div role="alert" style={{ padding: "12px 16px", borderRadius: 12, background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)", color: isDay ? "#B91C1C" : "#FCA5A5", fontSize: 13 }}>
              {dataError}
            </div>
          )}

          {analytics && (
            <>
              {/* Overview Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 16 }}>
                {[
                  { label: "Total Page Views", value: analytics.overview.totalViews, icon: <Eye size={18} />, color: isDay ? "#6045CF" : "#00F5FF" },
                  { label: "Unique Visitors", value: analytics.overview.uniqueVisitors, icon: <Users size={18} />, color: isDay ? "#5136BD" : "#8B5CF6" },
                  { label: "Today's Visitors", value: analytics.overview.todayVisitors, icon: <Activity size={18} />, color: isDay ? "#047857" : "#10B981" },
                  { label: "Weekly Visitors (7d)", value: analytics.overview.weeklyVisitors, icon: <Calendar size={18} />, color: isDay ? "#1D4ED8" : "#3B82F6" },
                  { label: "Monthly Visitors (30d)", value: analytics.overview.monthlyVisitors, icon: <Globe size={18} />, color: isDay ? "#B45309" : "#F59E0B" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      padding: 20,
                      borderRadius: 18,
                      background: isDay ? "rgba(255,255,255,0.84)" : "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border-subtle)",
                      backdropFilter: "blur(18px)",
                      boxShadow: isDay ? "var(--shadow-card)" : "none",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>{kpi.label}</span>
                      <span style={{ color: kpi.color }}>{kpi.icon}</span>
                    </div>
                    <div style={{ fontSize: 30, fontWeight: 900, fontFamily: "Outfit, sans-serif", color: "var(--text-primary)", fontVariantNumeric: "tabular-nums" }}>
                      {kpi.value.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Daily Graphs */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 16 }}>
                <SeriesChartCard
                  title={`Total Views (${analytics.range})`}
                  series={analytics.dailySeries}
                  metric="views"
                  color={isDay ? "linear-gradient(180deg, #6045CF, #68A9F5)" : "linear-gradient(180deg, #00F5FF, #3B82F6)"}
                  isDay={isDay}
                />
                <SeriesChartCard
                  title={`Daily Unique Visitors (${analytics.range})`}
                  series={analytics.dailySeries}
                  metric="visitors"
                  color={isDay ? "linear-gradient(180deg, #8065E8, #EC4899)" : "linear-gradient(180deg, #8B5CF6, #10B981)"}
                  isDay={isDay}
                />
              </div>

              {/* Breakdowns */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 16 }}>
                <BreakdownCard title="Device Breakdown" items={analytics.breakdowns.devices} accent={isDay ? "#6045CF" : "#00F5FF"} isDay={isDay} />
                <BreakdownCard title="Browsers" items={analytics.breakdowns.browsers} accent={isDay ? "#2563EB" : "#3B82F6"} isDay={isDay} />
                <BreakdownCard title="Operating Systems" items={analytics.breakdowns.os} accent={isDay ? "#8065E8" : "#8B5CF6"} isDay={isDay} />
                <BreakdownCard title="Countries" items={analytics.breakdowns.countries} accent={isDay ? "#047857" : "#10B981"} isDay={isDay} />
                <BreakdownCard title="Cities" items={analytics.breakdowns.cities} accent={isDay ? "#B45309" : "#F59E0B"} isDay={isDay} />
                <BreakdownCard title="Traffic Sources / Referrers" items={analytics.breakdowns.referrers} accent={isDay ? "#9D174D" : "#EC4899"} isDay={isDay} />
                <BreakdownCard title="Most Visited Pages" items={analytics.breakdowns.pages} accent={isDay ? "#5136BD" : "#06B6D4"} isDay={isDay} />
              </div>

              {/* Recent Anonymous Activity */}
              <div style={{ padding: 20, borderRadius: 18, background: isDay ? "rgba(255,255,255,0.84)" : "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)", backdropFilter: "blur(18px)", boxShadow: isDay ? "var(--shadow-card)" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <Monitor size={16} style={{ color: "var(--accent-primary)" }} />
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, fontFamily: "Outfit, sans-serif", color: "var(--text-primary)" }}>
                    Recent Anonymous Visitor Activity
                  </h3>
                </div>

                {analytics.recentActivity.length === 0 ? (
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>No recent visitor sessions recorded yet.</div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, textAlign: "left" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-label)", fontFamily: "JetBrains Mono, monospace", fontSize: 10, textTransform: "uppercase" }}>
                          <th style={{ padding: "8px 10px" }}>Time (IST)</th>
                          <th style={{ padding: "8px 10px" }}>Anon ID</th>
                          <th style={{ padding: "8px 10px" }}>Device / OS</th>
                          <th style={{ padding: "8px 10px" }}>Browser</th>
                          <th style={{ padding: "8px 10px" }}>Location</th>
                          <th style={{ padding: "8px 10px" }}>Referrer</th>
                          <th style={{ padding: "8px 10px" }}>Page</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.recentActivity.map((ev, idx) => (
                          <tr key={`${ev.ts}-${idx}`} style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>
                            <td style={{ padding: "9px 10px", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>{formatIstTimestamp(ev.ts)}</td>
                            <td style={{ padding: "9px 10px", fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--accent-primary)" }}>{ev.vid}…</td>
                            <td style={{ padding: "9px 10px", whiteSpace: "nowrap" }}>{ev.device} • {ev.os}</td>
                            <td style={{ padding: "9px 10px" }}>{ev.browser}</td>
                            <td style={{ padding: "9px 10px", whiteSpace: "nowrap" }}>{ev.city}</td>
                            <td style={{ padding: "9px 10px" }}>{ev.referrer}</td>
                            <td style={{ padding: "9px 10px", fontFamily: "JetBrains Mono, monospace", fontSize: 11 }}>{ev.path}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
