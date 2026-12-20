import { useRef, useCallback, type ReactNode } from "react";
import { useTheme } from "../../theme";

interface MagBtnProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  download?: string;
  variant?: "primary" | "outline" | "ghost";
}

export default function MagBtn({ children, onClick, href, download, variant = "primary" }: MagBtnProps) {
  const { isDay } = useTheme();
  const ref = useRef<HTMLElement>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  }, []);

  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  }, []);

  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "clamp(10px, 2.5vw, 13px) clamp(18px, 4vw, 30px)",
    borderRadius: 100,
    fontSize: "clamp(12px, 2vw, 14px)",
    fontFamily: "Outfit,sans-serif",
    fontWeight: 500,
    letterSpacing: "0.4px",
    cursor: "pointer",
    transition: "box-shadow 0.3s ease,background 0.3s ease,color 0.3s ease,border-color 0.3s ease",
    border: "none",
    position: "relative",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textDecoration: "none",
  };

  const vars: Record<string, React.CSSProperties> = {
    primary: isDay
      ? { background: "linear-gradient(135deg,#8065E8,#68A9F5)", color: "#FFFFFF", boxShadow: "0 6px 22px rgba(128,101,232,0.28)" }
      : { background: "linear-gradient(135deg,#00F5FF,#3B82F6)", color: "#000", boxShadow: "0 0 28px rgba(0,245,255,0.3)" },
    outline: isDay
      ? { background: "rgba(255,255,255,0.72)", color: "#28243D", border: "1px solid #E7E1F5", backdropFilter: "blur(12px)", boxShadow: "0 2px 10px rgba(128,101,232,0.06)" }
      : { background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" },
    ghost: isDay
      ? { background: "#F0EEFF", color: "#28243D", border: "1px solid #E7E1F5" }
      : { background: "rgba(255,255,255,0.055)", color: "rgba(255,255,255,0.72)" },
  };

  const sharedProps = {
    style: { ...base, ...vars[variant] },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      if (variant === "primary") e.currentTarget.style.boxShadow = isDay ? "0 10px 30px rgba(128,101,232,0.42)" : "0 0 50px rgba(0,245,255,0.55)";
      if (variant === "outline") {
        e.currentTarget.style.borderColor = isDay ? "#8065E8" : "rgba(0,245,255,0.5)";
        e.currentTarget.style.color = isDay ? "#8065E8" : "#00F5FF";
      }
    },
  };

  if (href) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} download={download} {...sharedProps}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" ref={ref as React.RefObject<HTMLButtonElement>} onClick={onClick} {...sharedProps}>
      {children}
    </button>
  );
}
