import { useState } from "react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { ABOUT_TIMELINE } from "../../data/portfolio";
import { useTheme } from "../../theme";

function AboutTimelineCard({ year, title, place, icon }: { year: string; title: string; place: string; icon: string }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 16px",
        borderRadius: 12,
        background: isDay ? "rgba(255,255,255,0.74)" : hov ? "rgba(0,245,255,0.035)" : "rgba(255,255,255,0.02)",
        backdropFilter: isDay ? "blur(18px)" : undefined,
        border: `1px solid ${
          isDay
            ? hov ? "#8065E8" : "#E7E1F5"
            : hov ? "rgba(0,245,255,0.16)" : "rgba(255,255,255,0.055)"
        }`,
        cursor: "pointer",
        transition: "all 0.3s ease",
        transform: hov ? "translateX(6px)" : "translateX(0)",
        boxShadow: isDay
          ? hov ? "0 10px 28px rgba(128,101,232,0.14)" : "0 4px 16px rgba(128,101,232,0.06)"
          : hov ? "0 0 20px rgba(0,245,255,0.05)" : "none",
      }}
    >
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: 13, fontFamily: "Outfit,sans-serif" }}>{title}</div>
        <div style={{ color: isDay ? "#514B63" : "var(--text-muted)", fontSize: 11, fontFamily: "Inter,sans-serif", marginTop: 1 }}>{place}</div>
      </div>
      <div style={{ color: isDay ? "#5136BD" : "var(--accent-primary)", fontSize: 11, fontFamily: "JetBrains Mono,monospace", fontWeight: isDay ? 600 : 400, opacity: isDay ? 1 : 0.7 }}>{year}</div>
    </div>
  );
}

export default function About() {
  const { isDay } = useTheme();
  return (
    <Section id="about">
      <div style={{ width: "100%", maxWidth: 1350, margin: "0 auto", padding: "0 clamp(16px, 4vw, 50px)" }}>
        <SectionHeader num="01" eyebrow="About" title="Get To " accent="Know Me" />

        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "clamp(32px, 5vw, 64px)", alignItems: "stretch", marginTop: 48 }}>
          <div style={{ position: "relative", width: "100%", height: "100%", display: "flex" }}>
            <div
              className="glass-strong"
              style={{
                width: "100%",
                minHeight: "clamp(300px, 45vh, 520px)",
                borderRadius: 24,
                overflow: "hidden",
                position: "relative",
                flex: 1,
                border: isDay ? "1px solid #E3E5EF" : "1px solid rgba(255,255,255,0.15)",
                boxShadow: isDay ? "0 12px 32px rgba(23,21,43,0.08)" : "none",
                transition: "border-color 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = isDay ? "#7055E8" : "rgba(97, 218, 251, 0.8)";
                const img = e.currentTarget.querySelector("img");
                if (img) {
                  img.style.opacity = "0.95";
                  img.style.transform = "scale(1.08)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isDay ? "#E3E5EF" : "rgba(255,255,255,0.15)";
                const img = e.currentTarget.querySelector("img");
                if (img) {
                  img.style.opacity = isDay ? "0.92" : "0.75";
                  img.style.transform = "scale(1)";
                }
              }}
            >
              <img
                src="./Vinay.png"
                alt="Vinay Kumar"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: isDay ? 0.92 : 0.75,
                  transition: "opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
                  transform: "scale(1)",
                }}
              />
              <div style={{ position: "absolute", inset: 0, background: isDay ? "linear-gradient(to top, rgba(23,21,43,0.22) 0%, transparent 45%)" : "linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 50%)", pointerEvents: "none" }} />
            </div>

            <div className="glass-strong" style={{ position: "absolute", bottom: "clamp(12px, 2vw, 20px)", right: "clamp(12px, 2vw, 20px)", borderRadius: 16, padding: "12px 18px", boxShadow: isDay ? "0 10px 28px rgba(23,21,43,0.12)" : "0 0 32px rgba(0,245,255,0.1)", border: isDay ? "1px solid #E3E5EF" : "1px solid rgba(0,245,255,0.2)", background: isDay ? "rgba(255,255,255,0.95)" : "rgba(10,10,10,0.8)", zIndex: 5 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "var(--accent-primary)", fontFamily: "Outfit,sans-serif", lineHeight: 1 }}>6 Wks</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "Inter,sans-serif", marginTop: 3 }}>AI Intern</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div style={{ width: "24px", height: "1px", background: isDay ? "#514477" : "var(--accent-primary)", opacity: isDay ? 1 : 0.8 }} />
                <span style={{ color: isDay ? "#514477" : "var(--accent-primary)", fontSize: "12px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 600, opacity: isDay ? 1 : 0.9 }}>
                  01 . About Me
                </span>
              </div>

              <p style={{ fontSize: 15.5, color: "var(--text-secondary)", lineHeight: 1.9, fontFamily: "Inter, sans-serif", margin: 0, paddingBottom: 24 }}>
                👉 I'm{" "}
                <span style={{ color: "var(--text-primary)", fontWeight: 700 }}>Vinay Kumar</span>, a{" "}
                <span style={{ color: isDay ? "#1D4ED8" : "#3B82F6", fontWeight: 600 }}>B.Tech Electronics &amp; Communication Engineering</span> undergraduate (2024 – 2028) at{" "}
                <span style={{ color: isDay ? "#B45309" : "#F59E0B", fontWeight: 600 }}>ABES Engineering College, Ghaziabad</span>, focused on software engineering, full-stack web and mobile applications, backend services, and RESTful APIs.
                <br /><br />
                👉 Proficient in{" "}
                <span style={{ color: isDay ? "#047857" : "#10B981", fontWeight: 600 }}>JavaScript/TypeScript</span>,{" "}
                <span style={{ color: isDay ? "#047857" : "#10B981", fontWeight: 600 }}>Python</span>,{" "}
                <span style={{ color: isDay ? "#047857" : "#10B981", fontWeight: 600 }}>Node.js</span>, and{" "}
                <span style={{ color: isDay ? "#047857" : "#10B981", fontWeight: 600 }}>FastAPI</span>, with hands-on experience in{" "}
                <span style={{ color: isDay ? "#047857" : "#22C55E", fontWeight: 600 }}>React.js, React Native, PostgreSQL, MySQL, MongoDB</span>, and applied machine learning (<span style={{ color: isDay ? "#047857" : "#22C55E", fontWeight: 600 }}>scikit-learn</span>).
                <br /><br />
                👉 Strong foundation in{" "}
                <span style={{ color: isDay ? "#5136BD" : "#A855F7", fontWeight: 600 }}>Core Computer Science</span> (DSA, OOP, OS, DBMS, Time &amp; Space Complexity),{" "}
                <span style={{ color: isDay ? "#5136BD" : "#A855F7", fontWeight: 600 }}>Cybersecurity</span> (OWASP Top 10, Linux, Network &amp; Web Security), and engineering tools including{" "}
                <span style={{ color: isDay ? "#5136BD" : "#A855F7", fontWeight: 600 }}>Cadence Virtuoso, Vivado (FPGA), Arduino, MATLAB, and LTspice</span>.
                <br /><br />
                👉 Demonstrated strong problem-solving and analytical skills through practical projects, an AI automation internship at{" "}
                <span style={{ color: isDay ? "#9D174D" : "#EC4899", fontWeight: 600 }}>BharatCares®</span>, and{" "}
                <span style={{ color: isDay ? "#9D174D" : "#EC4899", fontWeight: 600 }}>7+ hackathons</span>.
                <br /><br />
                <span style={{ color: isDay ? "#B91C1C" : "#FF4D4F", fontWeight: 700, fontStyle: "italic", fontSize: "17px" }}>
                  "Building digital experiences that are modern, scalable, and crafted with purpose."<br /><br />
                </span>
                <span style={{ color: isDay ? "#B45309" : "orange", fontWeight: 700, fontStyle: "italic", fontSize: "17px" }}>
                  “Code is not just instructions for machines — it’s a way to turn imagination into reality, one bug at a time.”
                </span>
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
              {ABOUT_TIMELINE.map((item, i) => (
                <AboutTimelineCard key={i} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
