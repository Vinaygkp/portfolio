import { useEffect, useRef, useState, type ReactNode } from "react";
import { Award, Code2, Github, Trophy, Zap } from "lucide-react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { dayTextColor } from "../../utils/themeColors";
import { useTheme } from "../../theme";

function useCounter(target: number, dur: number, run: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let start: number;
    const fn = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      setVal(Math.round(p * target));
      if (p < 1) requestAnimationFrame(fn);
    };
    requestAnimationFrame(fn);
  }, [target, dur, run]);
  return val;
}

function StatCard({ label, value, suffix, icon, color, run }: { label: string; value: number; suffix: string; icon: ReactNode; color: string; run: boolean }) {
  const { isDay } = useTheme();
  const count = useCounter(value, 2000, run);
  const [hov, setHov] = useState(false);
  const accent = dayTextColor(color, isDay);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        textAlign: "center",
        padding: "clamp(22px, 3vw, 32px) clamp(16px, 2vw, 24px)",
        borderRadius: 20,
        background: isDay ? "rgba(255,255,255,0.84)" : hov ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
        backdropFilter: isDay ? "blur(20px)" : undefined,
        border: `1px solid ${isDay ? (hov ? accent : "#E7E1F5") : hov ? accent + "28" : "rgba(255,255,255,0.055)"}`,
        cursor: "pointer",
        transition: "all 0.3s ease",
        transform: hov ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isDay
          ? hov ? `0 16px 36px ${accent}22` : "0 8px 24px rgba(128,101,232,0.07)"
          : hov ? `0 20px 44px ${accent}12` : "none",
      }}
    >
      <div style={{ width: 46, height: 46, background: `${accent}14`, border: `1px solid ${accent}28`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: accent }}>{icon}</div>
      <div style={{ fontSize: "clamp(36px, 6vw, 50px)", fontWeight: 900, fontFamily: "Outfit,sans-serif", lineHeight: 1, marginBottom: 8, backgroundImage: `linear-gradient(135deg,${accent},${isDay ? "#211B35" : "#ffffff"})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{count}{suffix}</div>
      <div style={{ color: "var(--text-muted)", fontSize: 13, fontFamily: "Inter,sans-serif" }}>{label}</div>
    </div>
  );
}

export default function Achievements() {
  const { isDay } = useTheme();
  const [run, setRun] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) setRun(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { label: "Projects Completed", value: 10, suffix: "+", icon: <Code2 size={20} />, color: "#00F5FF" },
    { label: "GitHub Contributions", value: 100, suffix: "+", icon: <Github size={20} />, color: "#8B5CF6" },
    { label: "Health ID Users", value: 100, suffix: "+", icon: <Award size={20} />, color: "#3B82F6" },
    { label: "Hackathons Joined", value: 7, suffix: "+", icon: <Trophy size={20} />, color: "#10B981" },
    { label: "Leetcode", value: 40, suffix: "+", icon: <Trophy size={20} />, color: "#FF0000" },
  ];

  const trainingHighlights = [
    {
      title: "FPGA & Digital Logic Design (Vivado)",
      desc: "Applied FPGA design concepts using Vivado to develop and simulate digital logic circuits through schematic and HDL-based workflows.",
      color: "#00F5FF",
      icon: <Zap size={20} />,
    },
    {
      title: "Hackathons & Rapid Prototyping",
      desc: "Participated in 7+ hackathons, collaborating with teams to develop functional prototypes under time constraints.",
      color: "#10B981",
      icon: <Trophy size={20} />,
    },
  ];

  return (
    <Section id="achievements">
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)" }}>
        <SectionHeader num="05" eyebrow="Achievements & Technical Training" title="Numbers That" accent="Matter" />
        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%, 190px),1fr))", gap: "clamp(14px, 2vw, 22px)" }}>
          {stats.map((s, i) => (
            <StatCard key={i} {...s} run={run} />
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%, 320px),1fr))", gap: "clamp(14px, 2vw, 22px)", marginTop: "clamp(18px, 3vw, 28px)" }}>
          {trainingHighlights.map((item, i) => {
            const accent = dayTextColor(item.color, isDay);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  padding: "clamp(20px, 3vw, 26px)",
                  borderRadius: 20,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  boxShadow: isDay ? "var(--shadow-card)" : "none",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{ width: 44, height: 44, flexShrink: 0, background: `${accent}14`, border: `1px solid ${accent}28`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: accent }}>
                  {item.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", fontFamily: "Outfit,sans-serif", margin: "0 0 6px" }}>{item.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.7, fontFamily: "Inter,sans-serif", margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
