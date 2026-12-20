import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "../ThemeSwitcher";
import { NAV_LINKS } from "../../data/portfolio";
import { useTheme } from "../../theme";

function NavLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "4px 0",
        color: hov ? (isDay ? "#6045CF" : "var(--accent-primary)") : (isDay ? "#29233D" : "var(--text-muted)"),
        fontSize: 14,
        fontFamily: "Outfit,sans-serif",
        fontWeight: isDay ? 500 : 400,
        letterSpacing: "0.3px",
        transition: "color 0.2s",
        position: "relative",
      }}
    >
      {children}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "1px",
          width: hov ? "100%" : "0%",
          background: "var(--grad-accent)",
          transition: "width 0.25s ease",
        }}
      />
    </button>
  );
}

export default function Navigation() {
  const { isDay } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40 || document.documentElement.scrollTop > 40 || document.body.scrollTop > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", fn, { capture: true });
  }, []);

  const go = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 64,
        padding: "0 clamp(16px, 4vw, 32px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "var(--bg-nav)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-subtle)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      <a
        href="https://www.linkedin.com/in/vinay-kumar-5024aa263/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          textDecoration: "none",
          border: "none",
          padding: 0,
          fontFamily: "Outfit,sans-serif",
          fontSize: 22,
          fontWeight: 800,
          backgroundImage: "var(--grad-accent)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          cursor: "pointer",
          display: "inline-block",
        }}
      >
        VK
      </a>

      <div className="nav-desktop-links">
        {NAV_LINKS.map((l) => (
          <NavLink key={l} onClick={() => go(l)}>
            {l}
          </NavLink>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <ThemeSwitcher />

        <a
          href="https://leetcode.com/u/vinay55ti/"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-desktop-action"
          style={{
            textDecoration: "none",
            padding: "8px 18px",
            borderRadius: 100,
            background: isDay ? "rgba(245,158,11,0.16)" : "rgba(255,161,22,0.08)",
            border: isDay ? "1px solid rgba(180,83,9,0.35)" : "1px solid rgba(255,161,22,0.3)",
            color: isDay ? "#92400E" : "#FFA116",
            fontSize: 13,
            fontFamily: "Outfit,sans-serif",
            fontWeight: isDay ? 600 : 500,
            cursor: "pointer",
            transition: "all 0.25s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = isDay ? "rgba(245,158,11,0.24)" : "rgba(255,161,22,0.18)";
            e.currentTarget.style.boxShadow = isDay ? "0 4px 14px rgba(217,119,6,0.18)" : "0 0 20px rgba(255,161,22,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = isDay ? "rgba(245,158,11,0.16)" : "rgba(255,161,22,0.08)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          LeetCode
        </a>

        <button
          onClick={() => go("Contact")}
          className="nav-desktop-action"
          style={{
            padding: "8px 22px",
            borderRadius: 100,
            background: isDay ? "rgba(96,69,207,0.12)" : "rgba(0,245,255,0.08)",
            border: isDay ? "1px solid rgba(96,69,207,0.35)" : "1px solid rgba(0,245,255,0.28)",
            color: isDay ? "#5136BD" : "var(--accent-primary)",
            fontSize: 13,
            fontFamily: "Outfit,sans-serif",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.25s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = isDay ? "rgba(96,69,207,0.2)" : "rgba(0,245,255,0.18)";
            e.currentTarget.style.boxShadow = isDay ? "0 4px 16px rgba(112,85,232,0.2)" : "0 0 24px rgba(0,245,255,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = isDay ? "rgba(96,69,207,0.12)" : "rgba(0,245,255,0.08)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Hire Me
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="nav-mobile-toggle"
          aria-label="Toggle navigation menu"
          style={{ background: "none", border: "none", color: "var(--text-primary)", padding: 6, cursor: "pointer" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          style={{
            position: "fixed",
            top: 64,
            left: 0,
            right: 0,
            maxHeight: "calc(100vh - 64px)",
            overflowY: "auto",
            background: "var(--bg-mobile-menu)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderBottom: "1px solid var(--border-subtle)",
            padding: "24px clamp(16px, 4vw, 32px)",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            animation: "fade-up 0.3s ease",
          }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => go(l)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                fontSize: 18,
                fontFamily: "Outfit,sans-serif",
                textAlign: "left",
                cursor: "pointer",
                padding: "4px 0",
              }}
            >
              {l}
            </button>
          ))}
          <a
            href="https://leetcode.com/u/vinay55ti/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: isDay ? "#92400E" : "#FFA116",
              textDecoration: "none",
              fontSize: 18,
              fontFamily: "Outfit,sans-serif",
              padding: "4px 0",
            }}
          >
            LeetCode ↗
          </a>
          <button
            onClick={() => go("Contact")}
            style={{
              marginTop: 6,
              padding: "10px 20px",
              borderRadius: 100,
              background: isDay ? "rgba(96,69,207,0.14)" : "rgba(0,245,255,0.1)",
              border: isDay ? "1px solid rgba(96,69,207,0.35)" : "1px solid rgba(0,245,255,0.35)",
              color: isDay ? "#5136BD" : "var(--accent-primary)",
              fontSize: 15,
              fontFamily: "Outfit,sans-serif",
              fontWeight: 600,
              cursor: "pointer",
              textAlign: "center",
              width: "100%",
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  );
}
