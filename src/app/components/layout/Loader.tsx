import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../theme";

export default function Loader({ onDone }: { onDone: () => void }) {
  const { isDay } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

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

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; c: string };
    const particles: P[] = Array.from({ length: isDay ? 80 : 130 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 1.8 + 0.4,
      a: isDay ? Math.random() * 0.25 + 0.08 : Math.random() * 0.5 + 0.1,
      c: isDay
        ? Math.random() > 0.6 ? "#8065E8" : Math.random() > 0.5 ? "#68A9F5" : "#F472B6"
        : Math.random() > 0.55 ? "#00F5FF" : "#8B5CF6",
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();

    const t1 = setTimeout(() => setPhase(1), 1400);
    const t2 = setTimeout(() => setPhase(2), 2400);
    let prog = 0;
    const iv = setInterval(() => {
      prog = Math.min(prog + Math.random() * 3.5 + 0.8, 100);
      setProgress(Math.round(prog));
      if (prog >= 100) clearInterval(iv);
    }, 55);
    const t3 = setTimeout(() => setExiting(true), 4400);
    const t4 = setTimeout(onDone, 5000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearInterval(iv);
      window.removeEventListener("resize", resize);
    };
  }, [onDone, isDay]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 10000, background: "var(--bg-main)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: exiting ? 0 : 1, transform: exiting ? "scale(1.06)" : "scale(1)", transition: "opacity 0.6s ease,transform 0.6s ease" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--grid-line) 1px,transparent 1px),linear-gradient(90deg,var(--grid-line) 1px,transparent 1px)", backgroundSize: "64px 64px", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ position: "relative", width: 140, height: 90, margin: "0 auto" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 160, height: 160, borderRadius: "50%", border: isDay ? "1px solid rgba(112,85,232,0.22)" : "1px solid rgba(0,245,255,0.15)", animation: "glow-pulse 2.5s ease-in-out infinite" }} />
          <svg width="140" height="90" viewBox="0 0 140 90" fill="none">
            <defs>
              <linearGradient id="lgVK" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={isDay ? "#8065E8" : "#00F5FF"} />
                <stop offset="100%" stopColor={isDay ? "#68A9F5" : "#8B5CF6"} />
              </linearGradient>
            </defs>
            <polyline points="8,8 36,82 64,8" stroke="url(#lgVK)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="240" strokeDashoffset="240" style={{ animation: "draw-path 1.4s 0.1s ease forwards" }} />
            <line x1="82" y1="8" x2="82" y2="82" stroke="url(#lgVK)" strokeWidth="3" strokeLinecap="round" strokeDasharray="100" strokeDashoffset="100" style={{ animation: "draw-path 0.9s 0.4s ease forwards" }} />
            <polyline points="82,46 130,8" stroke="url(#lgVK)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="80" strokeDashoffset="80" style={{ animation: "draw-path 0.7s 0.7s ease forwards" }} />
            <polyline points="82,46 130,82" stroke="url(#lgVK)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="80" strokeDashoffset="80" style={{ animation: "draw-path 0.7s 0.9s ease forwards" }} />
          </svg>
        </div>
        {phase >= 1 && <div style={{ marginTop: 28, color: "var(--text-muted)", fontSize: 13, letterSpacing: "5px", textTransform: "uppercase", fontFamily: "Outfit,sans-serif", animation: "fade-up 0.7s ease forwards" }} />}
        {phase >= 2 && (
          <div style={{ marginTop: 50, animation: "fade-up 0.5s ease forwards" }}>
            <div style={{ color: "var(--text-muted)", fontSize: 11, letterSpacing: "3px", textTransform: "uppercase", fontFamily: "JetBrains Mono,monospace", marginBottom: 12 }}>Loading Portfolio...</div>
            <div style={{ width: "min(280px, 80vw)", height: 2, background: "var(--border-subtle)", borderRadius: 1, overflow: "hidden", margin: "0 auto" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "var(--grad-accent)", transition: "width 0.08s ease", boxShadow: isDay ? "0 0 10px rgba(112,85,232,0.45)" : "0 0 12px rgba(0,245,255,0.6)" }} />
            </div>
            <div style={{ marginTop: 8, color: "var(--text-subtle)", fontSize: 11, fontFamily: "JetBrains Mono,monospace" }}>{progress}%</div>
          </div>
        )}
      </div>
    </div>
  );
}
