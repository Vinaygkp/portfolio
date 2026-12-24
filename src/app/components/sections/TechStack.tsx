import { useEffect, useRef, useState } from "react";
import { BookOpen, Code2, Cpu, ExternalLink, Lightbulb, Sparkles, Terminal, X } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import { ALL_SKILLS, type SkillDef } from "../../data/portfolio";
import { TOOL_NOTES } from "../../data/toolNotes";
import { useTheme } from "../../theme";

function ToolIconBox({ t, size = 28, boxSize = 48 }: { t: SkillDef; size?: number; boxSize?: number }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      style={{
        width: boxSize,
        height: boxSize,
        borderRadius: 12,
        background: t.bg,
        border: "1px solid rgba(255,255,255,0.16)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 6px 16px rgba(0,0,0,0.22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {failed ? (
        <Cpu size={size} color="#FFFFFF" />
      ) : (
        <img
          src={t.icon}
          alt={t.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          style={{ width: size, height: size, objectFit: "contain", display: "block" }}
        />
      )}
    </div>
  );
}

function TechCard({ t, onSelect }: { t: SkillDef; onSelect: (tool: SkillDef) => void }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(t)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={`Open notes for ${t.name}`}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        padding: "24px 16px",
        borderRadius: 16,
        background: isDay ? "rgba(255,255,255,0.74)" : hov ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
        backdropFilter: isDay ? "blur(16px)" : undefined,
        border: `1px solid ${isDay ? (hov ? "#8065E8" : "#E7E1F5") : hov ? t.bg + "44" : "rgba(255,255,255,0.055)"}`,
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hov ? "translateY(-8px)" : "translateY(0px)",
        boxShadow: isDay ? (hov ? "0 14px 28px rgba(128,101,232,0.16)" : "0 4px 14px rgba(128,101,232,0.05)") : hov ? "0 12px 24px rgba(0,0,0,0.3)" : "none",
        textAlign: "center",
      }}
    >
      <ToolIconBox t={t} size={26} boxSize={48} />
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          fontFamily: "sans-serif",
          color: hov ? "var(--text-primary)" : isDay ? "#29233D" : "var(--text-muted)",
          transition: "color 0.3s",
          textAlign: "center",
        }}
      >
        {t.name}
      </div>
    </button>
  );
}

function ToolNotesModal({
  tool,
  onClose,
  onSelectRelated,
}: {
  tool: SkillDef;
  onClose: () => void;
  onSelectRelated: (name: string) => void;
}) {
  const { isDay } = useTheme();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const note = TOOL_NOTES[tool.name];
  // Neutral monochrome / violet accent for notes (never blue/cyan)
  const accent = isDay ? "#5136BD" : "#F5F5F5";

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, tool.name]);

  if (!note) return null;

  const surfaceBg = isDay ? "#FFFFFF" : "#111111";
  const subSurfaceBg = isDay ? "#F7F5FF" : "#1A1A1A";
  const borderCol = isDay ? "#E7E1F5" : "#292929";
  const headingCol = isDay ? "#211B35" : "#F5F5F5";
  const bodyCol = isDay ? "#353047" : "#D4D4D8";
  const mutedCol = isDay ? "#514B63" : "#A1A1AA";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-modal-title"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2500,
        background: isDay ? "rgba(33, 27, 53, 0.42)" : "rgba(0, 0, 0, 0.78)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 3vw, 24px)",
        animation: "fade-up 0.22s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(740px, 100%)",
          maxHeight: "min(88vh, 860px)",
          overflowY: "auto",
          borderRadius: 22,
          background: surfaceBg,
          border: `1px solid ${borderCol}`,
          boxShadow: isDay
            ? "0 24px 60px rgba(40, 36, 61, 0.22)"
            : "0 24px 80px rgba(0, 0, 0, 0.8)",
          padding: "clamp(20px, 4vw, 30px)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* Tool Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
            paddingBottom: 16,
            borderBottom: `1px solid ${borderCol}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14, minWidth: 0 }}>
            <ToolIconBox t={tool} size={28} boxSize={52} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                <h2
                  id="tool-modal-title"
                  style={{
                    margin: 0,
                    fontSize: "clamp(20px, 3vw, 24px)",
                    fontWeight: 800,
                    fontFamily: "Outfit, sans-serif",
                    color: headingCol,
                  }}
                >
                  {tool.name}
                </h2>
                <span
                  style={{
                    padding: "2px 10px",
                    borderRadius: 999,
                    fontSize: 10.5,
                    fontFamily: "JetBrains Mono, monospace",
                    fontWeight: 600,
                    background: `${accent}18`,
                    border: `1px solid ${accent}40`,
                    color: accent,
                  }}
                >
                  {tool.cat}
                </span>
              </div>
              <p style={{ margin: "0 0 8px", fontSize: 13.5, color: mutedCol, lineHeight: 1.55, fontFamily: "Inter, sans-serif" }}>
                {note.intro}
              </p>
              <a
                href={note.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  color: accent,
                  textDecoration: "none",
                }}
              >
                Official Website <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close tool notes"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: subSurfaceBg,
              border: `1px solid ${borderCol}`,
              color: headingCol,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* About This Tool */}
        <div>
          <h3 style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: accent, display: "flex", alignItems: "center", gap: 7 }}>
            <BookOpen size={14} /> About This Tool
          </h3>
          <p style={{ margin: 0, fontSize: 13.5, color: bodyCol, lineHeight: 1.7, fontFamily: "Inter, sans-serif" }}>
            {note.about}
          </p>
        </div>

        {/* Key Features */}
        <div>
          <h3 style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: accent, display: "flex", alignItems: "center", gap: 7 }}>
            <Sparkles size={14} /> Key Features
          </h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6, color: bodyCol, fontSize: 13.5, lineHeight: 1.6, fontFamily: "Inter, sans-serif" }}>
            {note.keyFeatures.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </div>

        {/* My Usage & Experience */}
        <div style={{ padding: 14, borderRadius: 14, background: subSurfaceBg, border: `1px solid ${borderCol}` }}>
          <h3 style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 700, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: accent, display: "flex", alignItems: "center", gap: 7 }}>
            <Code2 size={14} /> My Usage &amp; Experience
          </h3>
          <p style={{ margin: 0, fontSize: 13.5, color: bodyCol, lineHeight: 1.65, fontFamily: "Inter, sans-serif" }}>
            {note.myUsage}
          </p>
        </div>

        {/* Learning Notes */}
        <div>
          <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: accent, display: "flex", alignItems: "center", gap: 7 }}>
            <Terminal size={14} /> Learning Notes
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 10 }}>
            {note.learningNotes.concepts.map((c) => (
              <span
                key={c}
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontSize: 11.5,
                  fontFamily: "JetBrains Mono, monospace",
                  background: subSurfaceBg,
                  border: `1px solid ${borderCol}`,
                  color: headingCol,
                }}
              >
                {c}
              </span>
            ))}
          </div>
          {note.learningNotes.commands && (
            <pre
              style={{
                margin: "0 0 10px",
                padding: "10px 14px",
                borderRadius: 10,
                background: isDay ? "#211B35" : "#05070A",
                color: "#E2E8F0",
                fontSize: 12,
                fontFamily: "JetBrains Mono, monospace",
                overflowX: "auto",
              }}
            >
              <code>{note.learningNotes.commands}</code>
            </pre>
          )}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12.5, color: mutedCol, lineHeight: 1.6 }}>
            <Lightbulb size={15} style={{ color: accent, flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong style={{ color: headingCol }}>Practical tip:</strong> {note.learningNotes.tip}
            </span>
          </div>
        </div>

        {/* Related Technologies & Resources */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 14, paddingTop: 14, borderTop: `1px solid ${borderCol}` }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: mutedCol, marginBottom: 8 }}>
              Related Technologies
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {note.related.map((rel) => {
                const exists = ALL_SKILLS.some((s) => s.name === rel);
                return (
                  <button
                    key={rel}
                    type="button"
                    disabled={!exists}
                    onClick={() => exists && onSelectRelated(rel)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      fontSize: 11.5,
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 500,
                      background: subSurfaceBg,
                      border: `1px solid ${borderCol}`,
                      color: exists ? accent : mutedCol,
                      cursor: exists ? "pointer" : "default",
                    }}
                  >
                    {rel}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase", letterSpacing: "1px", color: mutedCol, marginBottom: 8 }}>
              Resources
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <a
                href={note.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: accent, fontWeight: 600, textDecoration: "none" }}
              >
                {note.docsLabel} <ExternalLink size={12} />
              </a>
              <a
                href={note.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: bodyCol, textDecoration: "none" }}
              >
                Official Website <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TechStack() {
  const [selectedTool, setSelectedTool] = useState<SkillDef | null>(null);

  const handleSelectRelated = (name: string) => {
    const found = ALL_SKILLS.find((s) => s.name === name);
    if (found) setSelectedTool(found);
  };

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)" }}>
      <SectionHeader num="06" eyebrow="Tech Stack" title="Tools I" accent="Love" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 110px), 1fr))", gap: "clamp(10px, 2vw, 16px)", marginTop: 24 }}>
        {ALL_SKILLS.map((t) => (
          <TechCard key={t.name} t={t} onSelect={setSelectedTool} />
        ))}
      </div>

      {selectedTool && (
        <ToolNotesModal
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
          onSelectRelated={handleSelectRelated}
        />
      )}
    </div>
  );
}
