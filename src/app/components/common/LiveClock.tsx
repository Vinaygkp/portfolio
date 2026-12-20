import { useCallback, useEffect, useState } from "react";
import {
  Clock,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "../../theme";

interface KolkataClockParts {
  timeString: string;
  dateString: string;
}

interface WeatherData {
  tempC: number;
  condition: string;
  code: number;
  isDaytime: boolean;
  locationLabel: string;
}

const GHAZIABAD_COORDS = { lat: 28.6692, lon: 77.4538, label: "Ghaziabad" };
const WEATHER_REFRESH_MS = 15 * 60 * 1000;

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

function mapWeatherCode(code: number, isDaytime: boolean): { condition: string; Icon: typeof Sun } {
  if (code === 0) return { condition: "Clear", Icon: isDaytime ? Sun : Moon };
  if (code === 1 || code === 2) return { condition: "Partly Cloudy", Icon: isDaytime ? CloudSun : Cloud };
  if (code === 3) return { condition: "Cloudy", Icon: Cloud };
  if (code === 45 || code === 48) return { condition: "Foggy", Icon: CloudFog };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { condition: "Rainy", Icon: CloudRain };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { condition: "Snowy", Icon: CloudSnow };
  if (code >= 95 && code <= 99) return { condition: "Stormy", Icon: CloudLightning };
  return { condition: "Clear", Icon: isDaytime ? Sun : Moon };
}

export default function LiveClock() {
  const { isDay } = useTheme();
  const [now, setNow] = useState<Date>(() => new Date());
  const [hovered, setHovered] = useState(false);

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(iv);
  }, []);

  const fetchWeatherForCoords = useCallback(async (lat: number, lon: number, locationLabel: string) => {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m,weather_code,is_day`;
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const temp = data?.current?.temperature_2m;
      const code = data?.current?.weather_code;
      const isDaytime = data?.current?.is_day === 1;

      if (typeof temp !== "number" || typeof code !== "number") {
        throw new Error("Invalid weather payload");
      }

      const { condition } = mapWeatherCode(code, isDaytime);
      setWeather({
        tempC: Math.round(temp),
        condition,
        code,
        isDaytime,
        locationLabel,
      });
      setWeatherError(false);
    } catch {
      setWeatherError(true);
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    let activeCoords = GHAZIABAD_COORDS;

    const loadInitialWeather = () => {
      if (typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            activeCoords = {
              lat: pos.coords.latitude,
              lon: pos.coords.longitude,
              label: "Local",
            };
            fetchWeatherForCoords(activeCoords.lat, activeCoords.lon, activeCoords.label);
          },
          () => {
            fetchWeatherForCoords(GHAZIABAD_COORDS.lat, GHAZIABAD_COORDS.lon, GHAZIABAD_COORDS.label);
          },
          { timeout: 6000, maximumAge: 600000 }
        );
      } else {
        fetchWeatherForCoords(GHAZIABAD_COORDS.lat, GHAZIABAD_COORDS.lon, GHAZIABAD_COORDS.label);
      }
    };

    loadInitialWeather();
    const iv = setInterval(() => {
      fetchWeatherForCoords(activeCoords.lat, activeCoords.lon, activeCoords.label);
    }, WEATHER_REFRESH_MS);

    return () => clearInterval(iv);
  }, [fetchWeatherForCoords]);

  const { timeString, dateString } = getKolkataClockParts(now);
  const WeatherIcon = weather ? mapWeatherCode(weather.code, weather.isDaytime).Icon : Sun;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Live clock: ${timeString}, ${dateString}${weather ? `, ${weather.tempC}°C ${weather.condition}` : ""}`}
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

      {/* Live Weather & Temperature Badge */}
      <span
        title={weather ? `Live Weather (${weather.locationLabel})` : "Live Weather"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 10.5,
          fontWeight: 600,
          color: isDay ? "#5136BD" : "#00F5FF",
          whiteSpace: "nowrap",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: weatherError ? "#F59E0B" : isDay ? "#047857" : "#10B981",
            boxShadow: weatherError ? "none" : "0 0 6px rgba(16, 185, 129, 0.7)",
            display: "inline-block",
          }}
        />
        {weatherLoading && !weather ? (
          <span style={{ color: isDay ? "#625B73" : "rgba(255,255,255,0.6)" }}>Weather…</span>
        ) : weather ? (
          <>
            <WeatherIcon size={12} style={{ color: isDay ? "#6045CF" : "#00F5FF", flexShrink: 0 }} />
            <span>
              {weather.tempC}°C · {weather.condition}
            </span>
          </>
        ) : (
          <span style={{ color: isDay ? "#625B73" : "rgba(255,255,255,0.6)" }}>Weather N/A</span>
        )}
      </span>
    </div>
  );
}
