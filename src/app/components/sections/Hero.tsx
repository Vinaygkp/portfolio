import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import MagBtn from "../common/MagBtn";
import { HERO_BADGES, QUICK_STATS, ROLES } from "../../data/portfolio";
import { useTheme } from "../../theme";

function HeroTerminal() {
  const { isDay } = useTheme();
  const [lineIdx, setLineIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const lines = [
    { prefix: "const", name: " developer", eq: " = {", color: isDay ? "#514B63" : "rgba(255,255,255,0.5)" },
    { prefix: "  name:", value: ' "Vinay Kumar"', color: isDay ? "#5136BD" : "#00F5FF" },
    { prefix: "  role:", value: ' "Full-Stack Developer"', color: isDay ? "#B45309" : "orange" },
    { prefix: "}", value: "", color: isDay ? "#514B63" : "rgba(255,255,255,0.5)" },
    { prefix: "", value: "", color: isDay ? "#211B35" : "white" },
    { prefix: "public class", value: " Developer {", color: isDay ? "#C2410C" : "#F97316" },
    { prefix: "  public static void", value: " main(String[] args) {", color: isDay ? "#BE185D" : "red" },
    { prefix: "    String", value: ' name = "Vinay Kumar";', color: isDay ? "#211B35" : "white" },
    { prefix: "    System.out.println(", value: '"Hello, I\'m " + name);', color: isDay ? "#047857" : "#10B981" },
    { prefix: "  }", value: "", color: isDay ? "#514B63" : "rgba(255,255,255,0.5)" },
    { prefix: "}", value: "", color: isDay ? "#514B63" : "rgba(255,255,255,0.5)" },
  ];

  useEffect(() => {
    if (lineIdx >= lines.length) return;
    const t = setTimeout(() => setLineIdx((i) => i + 1), 350);
    return () => clearTimeout(t);
  }, [lineIdx, lines.length]);

  return (
    <div
      className="glass-strong"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: 20,
        overflow: "hidden",
        background: isDay ? "rgba(255,255,255,0.78)" : undefined,
        backdropFilter: isDay ? "blur(24px)" : undefined,
        transform: isHovered ? "translateY(-10px) translateX(10px)" : "translateY(10px) translateX(0px)",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        border: isHovered
          ? isDay ? "1px solid #8065E8" : "1px solid #00F5FF"
          : isDay ? "1px solid #E7E1F5" : "1px solid rgba(255,255,255,0.06)",
        boxShadow: isDay
          ? isHovered
            ? "0 20px 44px rgba(128,101,232,0.18), 0 0 24px rgba(104,169,245,0.14)"
            : "0 12px 32px rgba(128,101,232,0.09)"
          : isHovered
            ? "0 0 40px rgba(0,245,255,0.18), 0 40px 80px rgba(0,0,0,0.5)"
            : "0 0 60px rgba(0,245,255,0.08), 0 40px 80px rgba(0,0,0,0.4)",
      }}
    >
      <div style={{ padding: "12px 16px", background: isDay ? "rgba(240,238,255,0.85)" : "rgba(255,255,255,0.04)", borderBottom: `1px solid ${isDay ? "#E7E1F5" : "rgba(255,255,255,0.06)"}`, display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA42" }} />
        <span style={{ marginLeft: 8, fontSize: 11, color: "var(--text-subtle)", fontFamily: "JetBrains Mono,monospace" }}>developer.jsx</span>
      </div>

      <div style={{ padding: "clamp(16px, 3vw, 24px) clamp(14px, 3vw, 28px)", fontFamily: "JetBrains Mono,monospace", fontSize: "clamp(11px, 2.5vw, 13px)", lineHeight: 2, minHeight: 300, overflowX: "auto" }}>
        {lines.slice(0, lineIdx).map((l, i) => (
          <div key={i} style={{ animation: "fade-up 0.3s ease", display: "flex", alignItems: "center", gap: 0, whiteSpace: "nowrap" }}>
            <span style={{ color: isDay ? "#9C96B4" : "rgba(255,255,255,0.35)", marginRight: 16, fontSize: 10, userSelect: "none", width: 14, display: "inline-block", textAlign: "right" }}>{i + 1}</span>
            <span>
              <span style={{ color: isDay ? "#8065E8" : "rgba(139,92,246,0.9)" }}>{l.prefix}</span>
              {"name" in l && <span style={{ color: isDay ? "#28243D" : "rgba(255,255,255,0.6)" }}>{(l as { name: string }).name}</span>}
              {"eq" in l && <span style={{ color: isDay ? "#706B85" : "rgba(255,255,255,0.4)" }}>{(l as { eq: string }).eq}</span>}
              {"value" in l && (l as { value: string }).value && <span style={{ color: l.color }}>{(l as { value: string }).value}</span>}
            </span>
          </div>
        ))}
        {lineIdx < lines.length && (
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            <span style={{ color: isDay ? "#9C96B4" : "rgba(255,255,255,0.35)", marginRight: 16, fontSize: 10, width: 14, display: "inline-block", textAlign: "right" }}>{lineIdx + 1}</span>
            <span style={{ width: 8, height: 16, background: "var(--accent-primary)", animation: "blink-cursor 1s ease infinite", display: "inline-block", borderRadius: 1 }} />
          </div>
        )}
      </div>

      <div style={{ padding: "8px 16px", background: isDay ? "linear-gradient(90deg,rgba(128,101,232,0.1),rgba(104,169,245,0.12),rgba(244,114,182,0.08))" : "linear-gradient(90deg,rgba(0,245,255,0.1),rgba(139,92,246,0.1))", borderTop: `1px solid ${isDay ? "#E7E1F5" : "rgba(255,255,255,0.05)"}`, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", fontSize: 10, fontFamily: "JetBrains Mono,monospace" }}>
        <span style={{ color: isDay ? "#059669" : "#10B981", display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: isDay ? "#059669" : "#10B981", display: "inline-block" }} /> TypeScript
        </span>
        <span style={{ color: "var(--text-subtle)" }}>UTF-8</span>
        <span style={{ color: "var(--text-subtle)", marginLeft: "auto" }}>Ln 7, Col 2</span>
      </div>
    </div>
  );
}

function HeroSkillBadge({ text, delayIndex }: { text: string; delayIndex: number }) {
  const { isDay } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: "6px clamp(10px, 2vw, 14px)",
        borderRadius: 100,
        background: isDay ? "rgba(255,255,255,0.74)" : "rgba(255,255,255,0.04)",
        backdropFilter: isDay ? "blur(12px)" : undefined,
        fontSize: "clamp(10px, 2vw, 11px)",
        fontFamily: "JetBrains Mono,monospace",
        color: isHovered ? "var(--text-primary)" : isDay ? "#353047" : "var(--text-muted)",
        fontWeight: isDay ? 600 : 400,
        transition: "all 0.3s ease-in-out",
        border: isHovered
          ? isDay ? "1px solid #8065E8" : "1px solid #00F5FF"
          : isDay ? "1px solid #E7E1F5" : "1px solid rgba(255,255,255,0.08)",
        boxShadow: isHovered
          ? isDay ? "0 6px 16px rgba(128, 101, 232, 0.2)" : "0 0 15px rgba(0, 245, 255, 0.3)"
          : isDay ? "0 2px 8px rgba(128, 101, 232, 0.05)" : "none",
        transform: isHovered ? "translateY(-2px)" : "translateY(0)",
        cursor: "pointer",
        animation: `fade-up 0.5s ${0.8 + delayIndex * 0.1}s both`,
      }}
    >
      {text}
    </div>
  );
}

export default function Hero() {
  const { isDay } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      el.style.setProperty("--mx", String((e.clientX - innerWidth / 2) / innerWidth));
      el.style.setProperty("--my", String((e.clientY - innerHeight / 2) / innerHeight));
    };
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const resize = () => {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Star = { x: number; y: number; r: number; a: number; da: number; phase: number; vx: number; vy: number; c: string; sparkle: boolean };
    const stars: Star[] = Array.from({ length: isDay ? 110 : 250 }, (_, idx) => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: isDay ? Math.random() * 2.1 + 0.7 : Math.random() * 1.5 + 0.3,
      a: isDay ? Math.random() * 0.32 + 0.12 : Math.random() * 0.7 + 0.15,
      da: Math.random() * 0.018 + 0.005,
      phase: Math.random() * Math.PI * 2,
      vx: isDay ? (Math.random() - 0.5) * 0.22 : 0,
      vy: isDay ? (Math.random() - 0.5) * 0.22 : 0,
      c: isDay
        ? idx % 3 === 0 ? "128,101,232" : idx % 3 === 1 ? "104,169,245" : "244,114,182"
        : "255,255,255",
      sparkle: isDay && idx % 9 === 0,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isDay) {
        ctx.lineWidth = 0.7;
        for (let i = 0; i < stars.length; i += 2) {
          for (let j = i + 2; j < stars.length; j += 3) {
            const dx = stars[i].x - stars[j].x;
            const dy = stars[i].y - stars[j].y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 12100) {
              const alpha = 0.065 * (1 - Math.sqrt(d2) / 110);
              ctx.beginPath();
              ctx.moveTo(stars[i].x, stars[i].y);
              ctx.lineTo(stars[j].x, stars[j].y);
              ctx.strokeStyle = `rgba(128,101,232,${alpha})`;
              ctx.stroke();
            }
          }
        }
      }

      stars.forEach((s) => {
        s.phase += s.da;
        if (isDay) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = canvas.width;
          if (s.x > canvas.width) s.x = 0;
          if (s.y < 0) s.y = canvas.height;
          if (s.y > canvas.height) s.y = 0;
        }
        const twinkle = 0.4 + 0.6 * Math.sin(s.phase);
        const a = s.a * twinkle;

        if (isDay) {
          ctx.save();
          ctx.shadowBlur = s.sparkle ? 10 : 6;
          ctx.shadowColor = `rgba(${s.c},0.45)`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.c},${a})`;
          ctx.fill();

          if (s.sparkle && twinkle > 0.65) {
            const len = s.r * 3.4 * twinkle;
            ctx.strokeStyle = `rgba(${s.c},${a * 0.9})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(s.x - len, s.y);
            ctx.lineTo(s.x + len, s.y);
            ctx.moveTo(s.x, s.y - len);
            ctx.lineTo(s.x, s.y + len);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.c},${a})`;
          ctx.fill();
        }
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [isDay]);

  return (
    <section ref={sectionRef} id="hero" style={{ minHeight: "100vh", height: "auto", width: "100%", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", background: "transparent", boxSizing: "border-box", padding: "clamp(80px, 12vh, 120px) 0 clamp(40px, 6vh, 60px)" }}>
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />

      <div style={{ position: "absolute", top: "6%", left: "2%", width: 720, height: 720, borderRadius: "50%", background: isDay ? "radial-gradient(circle,rgba(128,101,232,0.16) 0%,rgba(229,243,255,0.22) 45%,transparent 72%)" : "radial-gradient(circle,rgba(0,245,255,0.06) 0%,transparent 70%)", filter: "blur(56px)", animation: "aurora 22s ease-in-out infinite", transform: "translate(calc(var(--mx, 0) * 28px), calc(var(--my, 0) * 28px))", transition: "transform 0.25s ease", pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "absolute", bottom: "8%", right: "2%", width: 640, height: 640, borderRadius: "50%", background: isDay ? "radial-gradient(circle,rgba(104,169,245,0.18) 0%,rgba(255,240,246,0.35) 50%,transparent 72%)" : "radial-gradient(circle,rgba(139,92,246,0.08) 0%,transparent 70%)", filter: "blur(56px)", animation: "aurora 28s ease-in-out infinite reverse", transform: "translate(calc(var(--mx, 0) * -18px), calc(var(--my, 0) * -18px))", transition: "transform 0.25s ease", pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "absolute", top: "45%", left: "50%", width: 1000, height: 1000, borderRadius: "50%", background: isDay ? "radial-gradient(circle,rgba(255,240,246,0.45) 0%,rgba(240,238,255,0.25) 45%,transparent 72%)" : "radial-gradient(circle,rgba(59,130,246,0.03) 0%,transparent 70%)", filter: "blur(80px)", transform: "translate(-50%,-50%) translate(calc(var(--mx, 0) * 10px), calc(var(--my, 0) * 10px))", transition: "transform 0.25s ease", pointerEvents: "none", zIndex: 1 }} />

      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "linear-gradient(var(--grid-line) 1px,transparent 1px),linear-gradient(90deg,var(--grid-line) 1px,transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 2, maxWidth: "min(92%, 1300px)", margin: "0 auto", padding: "0 clamp(16px, 3vw, 24px)", width: "100%", boxSizing: "border-box" }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(32px, 5vw, 64px)", alignItems: "center", minHeight: "auto", boxSizing: "border-box" }}>
          <div style={{ transform: "translate(calc(var(--mx, 0) * -10px), calc(var(--my, 0) * -10px))", transition: "transform 0.12s ease" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 8px", borderRadius: 100, background: isDay ? "rgba(16,185,129,0.16)" : "rgba(16,185,129,0.1)", border: isDay ? "1px solid rgba(4,120,87,0.3)" : "1px solid rgba(16,185,129,0.25)", marginBottom: 20, animation: "fade-up 0.8s 0.1s both" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: isDay ? "#047857" : "#10B981", boxShadow: "0 0 8px rgba(16,185,129,0.8)", display: "inline-block", animation: "glow-pulse 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 12, color: isDay ? "#065F46" : "rgba(16,185,129,0.9)", fontFamily: "JetBrains Mono,monospace", letterSpacing: "1px", fontWeight: isDay ? 600 : 400 }}>Available for opportunities</span>
            </div>

            <div style={{ fontSize: 12, letterSpacing: "7px", textTransform: "uppercase", fontFamily: "JetBrains Mono,monospace", color: isDay ? "#514477" : "rgba(0,245,255,0.65)", fontWeight: isDay ? 600 : 400, marginBottom: 12, animation: "fade-up 0.8s 0.2s both" }}>
              Portfolio 2026
            </div>

            <h1 style={{ fontSize: "clamp(36px,5vw,76px)", fontWeight: 900, color: "var(--text-primary)", lineHeight: 1.1, letterSpacing: "-2px", fontFamily: "Outfit,sans-serif", margin: "0 0 12px", animation: "fade-up 0.8s 0.3s both" }}>
              Hello, I'm<br />
              <span className="grad-text">Vinay Kumar</span>
            </h1>

            <div style={{ height: 44, overflow: "hidden", animation: "fade-up 0.8s 0.5s both", marginBottom: 16 }}>
              <div key={roleIdx} style={{ fontSize: "clamp(16px,2vw,24px)", color: isDay ? "#353047" : "rgba(255,255,255,0.52)", fontFamily: "Outfit,sans-serif", fontWeight: isDay ? 500 : 300, letterSpacing: "0.5px", animation: "fade-up 0.45s ease forwards" }}>
                {ROLES[roleIdx]}
              </div>
            </div>

            <p style={{ fontSize: 14, color: isDay ? "#514B63" : "rgba(255,255,255,0.36)", maxWidth: 460, lineHeight: 1.8, fontFamily: "Inter,sans-serif", animation: "fade-up 0.8s 0.7s both", marginBottom: 28 }}>
           B.Tech ECE undergraduate at ABES Engineering College (2024–2028), focused on full-stack web and mobile development, backend engineering, and REST APIs. Skilled in JavaScript, TypeScript, Python, React, Node.js, FastAPI, databases, and applied machine learning. Interested in building practical and scalable software solutions.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", animation: "fade-up 0.8s 0.9s both", marginBottom: 36 }}>
              <MagBtn onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                <Sparkles size={14} style={{ marginRight: 8 }} /> View Projects
              </MagBtn>
              <MagBtn variant="outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Hire Me <ArrowUpRight size={14} style={{ marginLeft: 6 }} />
              </MagBtn>
              <MagBtn
                variant="ghost"
                onClick={async () => {
                  try {
                    const res = await fetch("/Vinay_Kumar.pdf", { cache: "no-store" });
                    const contentType = res.headers.get("content-type") || "";
                    if (!res.ok || contentType.includes("text/html")) {
                      throw new Error(`HTTP ${res.status}`);
                    }
                    const blob = await res.blob();
                    const pdfBlob = new Blob([blob], { type: "application/pdf" });
                    const url = URL.createObjectURL(pdfBlob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = "Vinay_Kumar.pdf";
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 5000);
                  } catch {
                    window.open("/Vinay_Kumar.pdf", "_blank");
                  }
                }}
              >
                <Download size={14} style={{ marginRight: 8 }} /> Resume
              </MagBtn>
            </div>

            <div style={{ display: "flex", gap: 0, animation: "fade-up 0.8s 1.1s both", flexWrap: "wrap" }}>
              {QUICK_STATS.map((s, i) => (
                <div
                  key={i}
                  style={{
                    paddingRight: 24,
                    marginRight: 24,
                    marginBottom: 16,
                    borderRight: i !== QUICK_STATS.length - 1 ? "1px solid var(--border-subtle)" : "none",
                  }}
                >
                  <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "Outfit, sans-serif", lineHeight: 1, marginBottom: 6, backgroundImage: "var(--grad-accent)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "Inter, sans-serif", letterSpacing: "0.5px" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ transform: "translate(calc(var(--mx, 0) * 8px), calc(var(--my, 0) * 8px))", transition: "transform 0.12s ease", animation: "fade-up 0.8s 0.5s both" }}>
            <HeroTerminal />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16, justifyContent: "center" }}>
              {HERO_BADGES.map((badge, idx) => (
                <HeroSkillBadge key={badge} text={badge} delayIndex={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: isDay ? 0.9 : 0.6, animation: "fade-up 1s 1.6s both" }}>
        <div style={{ width: 1, height: 40, background: isDay ? "linear-gradient(to bottom,transparent,#6045CF)" : "linear-gradient(to bottom,transparent,rgba(0,245,255,0.6))", animation: "float 2.2s ease-in-out infinite" }} />
        <div style={{ fontSize: 9, letterSpacing: "4px", color: isDay ? "#514477" : "var(--text-subtle)", fontFamily: "JetBrains Mono,monospace", fontWeight: isDay ? 600 : 400, textTransform: "uppercase" }}>Scroll</div>
      </div>
    </section>
  );
}
