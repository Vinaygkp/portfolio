import { useState, useEffect, useRef, useCallback } from "react";
import { Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../theme";

function getOrCreateVisitorId(): string {
  const KEY = "portfolio_vid";
  let vid: string | null = null;

  try {
    vid = localStorage.getItem(KEY);
  } catch {}

  if (!vid) {
    try {
      const match = document.cookie.match(new RegExp(`(?:^|; )${KEY}=([^;]*)`));
      if (match) vid = decodeURIComponent(match[1]);
    } catch {}
  }

  if (!vid || typeof vid !== "string" || vid.length < 10) {
    const randomPart =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
    vid = `usr_${randomPart}`;
  }

  try {
    localStorage.setItem(KEY, vid);
  } catch {}
  try {
    document.cookie = `${KEY}=${encodeURIComponent(vid)}; path=/; max-age=63072000; SameSite=Lax`;
  } catch {}

  return vid;
}

const SESSION_INACTIVITY_MS = 30 * 60 * 1000;

function getOrCreateSessionId(): { sessionId: string; sessionStartMs: number } {
  const SID_KEY = "portfolio_sid";
  const LAST_KEY = "portfolio_sid_last";
  const START_KEY = "portfolio_session_start";
  const now = Date.now();

  try {
    const existing = sessionStorage.getItem(SID_KEY);
    const last = Number(sessionStorage.getItem(LAST_KEY) || 0);
    const start = Number(sessionStorage.getItem(START_KEY) || 0);

    if (existing && existing.length >= 10 && last > 0 && now - last < SESSION_INACTIVITY_MS) {
      sessionStorage.setItem(LAST_KEY, String(now));
      return { sessionId: existing, sessionStartMs: start > 0 ? start : now };
    }

    const randomPart =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : Math.random().toString(36).substring(2, 12) + now.toString(36);
    const sid = `ses_${randomPart}`;
    sessionStorage.setItem(SID_KEY, sid);
    sessionStorage.setItem(LAST_KEY, String(now));
    sessionStorage.setItem(START_KEY, String(now));
    return { sessionId: sid, sessionStartMs: now };
  } catch {
    return { sessionId: `ses_${now.toString(36)}`, sessionStartMs: now };
  }
}

function useAnimatedCounter(targetValue: number | null, duration = 900): number | null {
  const [displayValue, setDisplayValue] = useState<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const displayRef = useRef<number | null>(null);

  useEffect(() => {
    if (targetValue === null) return;

    const start = displayRef.current ?? 0;
    const animDuration = displayRef.current === null ? duration : 500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / animDuration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (targetValue - start) * ease);
      displayRef.current = current;
      setDisplayValue(current);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        displayRef.current = targetValue;
        setDisplayValue(targetValue);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [targetValue, duration]);

  return displayValue;
}

export default function VisitorCounter() {
  const { isDay } = useTheme();
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const hasInitiatedRef = useRef(false);
  const animatedCount = useAnimatedCounter(count);

  const fetchCurrentCount = useCallback(async () => {
    try {
      const res = await fetch("/api/visits", {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (typeof data.totalVisits === "number") setCount(data.totalVisits);
    } catch {
      // Retain existing state gracefully on transient network failure
    } finally {
      setIsLoading(false);
    }
  }, []);

  const registerVisitorAndFetch = useCallback(async () => {
    try {
      if (typeof window !== "undefined" && window.location.pathname.replace(/\/+$/, "").startsWith("/admin")) {
        return;
      }
      const visitorId = getOrCreateVisitorId();
      const { sessionId, sessionStartMs } = getOrCreateSessionId();
      const screen =
        typeof window !== "undefined" && window.screen
          ? `${window.screen.width}x${window.screen.height}`
          : "";
      const res = await fetch("/api/visits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          visitorId,
          sessionId,
          sessionStartMs,
          screen,
          path: typeof window !== "undefined" ? `${window.location.pathname}${window.location.hash}` : "/",
          referrer: typeof document !== "undefined" ? document.referrer : "",
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (typeof data.totalVisits === "number") setCount(data.totalVisits);
    } catch {
      await fetchCurrentCount();
    } finally {
      setIsLoading(false);
    }
  }, [fetchCurrentCount]);

  useEffect(() => {
    if (!hasInitiatedRef.current) {
      hasInitiatedRef.current = true;
      registerVisitorAndFetch();
    }

    const sendHeartbeat = () => {
      try {
        if (typeof window === "undefined" || window.location.pathname.replace(/\/+$/, "").startsWith("/admin")) return;
        const visitorId = getOrCreateVisitorId();
        const sessionId = sessionStorage.getItem("portfolio_sid") || "";
        const sessionStartMs = Number(sessionStorage.getItem("portfolio_session_start") || 0);
        sessionStorage.setItem("portfolio_sid_last", String(Date.now()));
        fetch("/api/visits", {
          method: "POST",
          keepalive: true,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId, sessionId, heartbeat: true, sessionStartMs }),
        }).catch(() => {});
      } catch {}
    };

    const handleHashChange = () => {
      try {
        if (typeof window === "undefined" || window.location.pathname.replace(/\/+$/, "").startsWith("/admin")) return;
        const visitorId = getOrCreateVisitorId();
        const { sessionId } = getOrCreateSessionId();
        fetch("/api/visits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            visitorId,
            sessionId,
            pageViewOnly: true,
            path: `${window.location.pathname}${window.location.hash}`,
          }),
        }).catch(() => {});
      } catch {}
    };

    window.addEventListener("hashchange", handleHashChange);

    const intervalId = setInterval(() => {
      if (!document.hidden) fetchCurrentCount();
    }, 15000);

    const heartbeatId = setInterval(() => {
      if (!document.hidden) sendHeartbeat();
    }, 60000);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        sendHeartbeat();
      } else {
        fetchCurrentCount();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(intervalId);
      clearInterval(heartbeatId);
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [fetchCurrentCount, registerVisitorAndFetch]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        margin: 0,
      }}
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 9,
          padding: "5px 12px",
          borderRadius: 9999,
          whiteSpace: "nowrap",
          background: isDay
            ? isHovered ? "rgba(255, 255, 255, 0.88)" : "rgba(255, 255, 255, 0.72)"
            : isHovered ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.03)",
          border: `1px solid ${
            isDay
              ? isHovered ? "#8065E8" : "#E7E1F5"
              : isHovered ? "rgba(0, 245, 255, 0.4)" : "rgba(255, 255, 255, 0.12)"
          }`,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: isDay
            ? isHovered ? "0 8px 24px rgba(128, 101, 232, 0.16)" : "0 4px 14px rgba(128, 101, 232, 0.06)"
            : isHovered ? "0 4px 24px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 245, 255, 0.15)" : "0 2px 14px rgba(0, 0, 0, 0.3), 0 0 12px rgba(0, 245, 255, 0.05)",
          transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          transform: isHovered ? "translateY(-1px)" : "translateY(0)",
          userSelect: "none",
        }}
      >
        {/* Glowing Live Indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ position: "relative", display: "flex", width: 7, height: 7 }}>
            <span
              className="animate-ping"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "#10B981",
                opacity: 0.75,
              }}
            />
            <span
              style={{
                position: "relative",
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: isDay ? "#047857" : "#10B981",
                boxShadow: "0 0 8px #10B981, 0 0 14px rgba(16, 185, 129, 0.45)",
              }}
            />
          </span>
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "1.5px",
              color: isDay ? "#047857" : "#10B981",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            LIVE
          </span>
        </div>

        <div style={{ width: 1, height: 12, background: isDay ? "#E7E1F5" : "rgba(255, 255, 255, 0.18)" }} />

        {/* Eye Icon & Count Data */}
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <Eye
            size={14}
            style={{
              color: isDay ? "#6045CF" : "#00F5FF",
              filter: isDay
                ? "none"
                : isHovered
                ? "drop-shadow(0 0 6px rgba(0, 245, 255, 0.7))"
                : "drop-shadow(0 0 3px rgba(0, 245, 255, 0.3))",
              transition: "filter 0.3s ease, color 0.3s ease",
            }}
          />

          {isLoading ? (
            <div
              className="animate-pulse"
              style={{
                width: 38,
                height: 14,
                borderRadius: 4,
                background: isDay ? "#E7E1F5" : "rgba(255, 255, 255, 0.15)",
              }}
            />
          ) : typeof count === "number" ? (
            <span
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: isDay ? "#211B35" : "#ffffff",
                letterSpacing: "0.5px",
                fontVariantNumeric: "tabular-nums",
                display: "inline-block",
                textShadow: isDay
                  ? "none"
                  : isHovered
                  ? "0 0 12px rgba(0, 245, 255, 0.6), 0 0 20px rgba(0, 245, 255, 0.3)"
                  : "0 0 8px rgba(0, 245, 255, 0.25)",
                transition: "text-shadow 0.3s ease, color 0.3s ease",
              }}
            >
              {animatedCount !== null ? animatedCount.toLocaleString() : count.toLocaleString()}
            </span>
          ) : (
            <span
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11,
                fontWeight: 600,
                color: isDay ? "#514477" : "rgba(255, 255, 255, 0.55)",
              }}
            >
              Unavailable
            </span>
          )}

          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 11,
              fontWeight: 500,
              color: isDay
                ? isHovered ? "#211B35" : "#353047"
                : isHovered ? "#ffffff" : "rgba(255, 255, 255, 0.85)",
              letterSpacing: "0.3px",
              transition: "color 0.3s ease",
            }}
          >
            Total Portfolio Views
          </span>
        </div>
      </div>
    </motion.div>
  );
}
