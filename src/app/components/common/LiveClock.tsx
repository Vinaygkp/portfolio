import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { useTheme } from "../../theme";

interface KolkataClockParts {
  timeString: string;
  dateString: string;
}

function getKolkataClockParts(now: Date): KolkataClockParts {
  const timeParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(now);

  const dateParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).formatToParts(now);

  const tMap = Object.fromEntries(timeParts.map((p) => [p.type, p.value]));
  const dMap = Object.fromEntries(dateParts.map((p) => [p.type, p.value]));

  const timeString = `${tMap.hour ?? "12"}:${tMap.minute ?? "00"}:${tMap.second ?? "00"} ${(tMap.dayPeriod ?? "AM").toUpperCase()}`;
  const dateString = `${dMap.weekday ?? ""}, ${dMap.day ?? ""} ${dMap.month ?? ""} ${dMap.year ?? ""}`.trim();

  return { timeString, dateString };
}

export default function LiveClock() {
  const { isDay } = useTheme();
  const [now, setNow] = useState<Date>(() => new Date());
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(iv);
  }, []);

  const { timeString, dateString } = getKolkataClockParts(now);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Live IST clock: ${timeString}, ${dateString}, IST (UTC+5:30)`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 9,
        padding: "5px 12px",
        borderRadius: 9999,
        background: isDay
          ? hovered ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.75)"
          : hovered ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.03)",
        border: `1px solid ${
          isDay
            ? hovered ? "#8065E8" : "#E7E1F5"
            : hovered ? "rgba(139, 92, 246, 0.5)" : "rgba(255, 255, 255, 0.12)"
        }`,
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        boxShadow: isDay
          ? hovered ? "0 6px 20px rgba(128, 101, 232, 0.16)" : "0 2px 12px rgba(128, 101, 232, 0.06)"
          : hovered ? "0 4px 20px rgba(0, 0, 0, 0.45), 0 0 18px rgba(139, 92, 246, 0.18)" : "0 2px 12px rgba(0, 0, 0, 0.3)",
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
        userSelect: "none",
      }}
    >
      {/* Live Digital Clock (HH:MM:SS AM/PM) */}
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 12,
          fontWeight: 700,
          fontVariantNumeric: "tabular-nums",
          whiteSpace: "nowrap",
          backgroundImage: "var(--grad-accent)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        <Clock size={12} style={{ color: isDay ? "#6045CF" : "#00F5FF", flexShrink: 0 }} />
        {timeString}
      </span>

      <span
        aria-hidden="true"
        style={{
          width: 1,
          height: 12,
          background: isDay ? "#E7E1F5" : "rgba(255, 255, 255, 0.18)",
        }}
      />

      {/* Current Date */}
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 11,
          fontWeight: 500,
          color: isDay ? "#353047" : "rgba(255, 255, 255, 0.82)",
          whiteSpace: "nowrap",
        }}
      >
        {dateString}
      </span>

      <span
        aria-hidden="true"
        style={{
          width: 1,
          height: 12,
          background: isDay ? "#E7E1F5" : "rgba(255, 255, 255, 0.18)",
        }}
      />

      {/* Timezone */}
      <span
        style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.4px",
          color: isDay ? "#5136BD" : "#00F5FF",
          whiteSpace: "nowrap",
        }}
      >
        IST (UTC+5:30)
      </span>
    </div>
  );
}
