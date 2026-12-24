import { useState } from "react";
import { Code2, Github, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Zap } from "lucide-react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { useTheme } from "../../theme";

export default function Contact() {
  const { isDay } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFallbackUrl(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMsg = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedMsg.length < 5) {
      setErrorMsg("Please enter a short message (at least 5 characters).");
      return;
    }

    setLoading(true);
    const text = encodeURIComponent(`Name: ${trimmedName}\nEmail: ${trimmedEmail}\nMessage: ${trimmedMsg}`);
    const whatsappUrl = `https://wa.me/918601317580?text=${text}`;
    const popup = window.open(whatsappUrl, "_blank");
    if (popup) {
      popup.opener = null;
    }
    setLoading(false);
    setFallbackUrl(whatsappUrl);
    setDone(true);
    setTimeout(() => setDone(false), 4500);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle = (key: string): React.CSSProperties => ({
    width: "100%",
    background: isDay ? "#F0EEFF" : "rgba(255,255,255,0.025)",
    border: `1px solid ${focus === key ? (isDay ? "#8065E8" : "rgba(0,245,255,0.3)") : isDay ? "#E7E1F5" : "rgba(255,255,255,0.055)"}`,
    borderRadius: 12,
    padding: "13px 15px",
    color: "var(--text-primary)",
    fontSize: 14,
    fontFamily: "Inter,sans-serif",
    outline: "none",
    transition: "border-color 0.25s,box-shadow 0.25s,background 0.25s",
    boxSizing: "border-box",
    boxShadow: focus === key ? (isDay ? "0 0 0 3px rgba(128,101,232,0.14)" : "0 0 18px rgba(0,245,255,0.06)") : "none",
  });

  return (
    <Section id="contact">
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)" }}>
        <SectionHeader num="07" eyebrow="Contact" title="Let's Build" accent="Something Together" />
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "clamp(32px, 5vw, 56px)" }}>
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", fontFamily: "Outfit, sans-serif", marginBottom: 12, letterSpacing: "-0.5px" }}>
                Get in{" "}
                <span style={{ backgroundImage: isDay ? "linear-gradient(90deg, #5136BD, #2563EB)" : "linear-gradient(90deg, #00F5FF, #3B82F6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  touch
                </span>
              </h3>
              <div style={{ width: 60, height: 3, background: isDay ? "linear-gradient(90deg, #5136BD, transparent)" : "linear-gradient(90deg, #00F5FF, transparent)", borderRadius: 2 }} />
            </div>

            {[
              { icon: <Mail size={17} />, label: "Email", value: "vinay55ti@gmail.com", href: "mailto:vinay55ti@gmail.com", color: isDay ? "#6045CF" : "#00F5FF" },
              { icon: <Phone size={17} />, label: "Phone", value: "+91 8601317580", href: "tel:+918601317580", color: isDay ? "#5136BD" : "#8B5CF6" },
              { icon: <MapPin size={17} />, label: "Location", value: "Ghaziabad, Uttar Pradesh, India", href: "https://www.google.com/maps/search/?api=1&query=Ghaziabad,+Uttar+Pradesh,+India", color: isDay ? "#1D4ED8" : "#3B82F6" },
            ].map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 16px",
                  borderRadius: 12,
                  marginBottom: 20,
                  cursor: "pointer",
                  textDecoration: "none",
                  border: `1px solid ${isDay ? "#E7E1F5" : "transparent"}`,
                  background: isDay ? "rgba(255,255,255,0.82)" : "transparent",
                  backdropFilter: isDay ? "blur(16px)" : undefined,
                  boxShadow: isDay ? "0 4px 14px rgba(128,101,232,0.06)" : "none",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = isDay ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.028)";
                  e.currentTarget.style.borderColor = c.color;
                  e.currentTarget.style.transform = "translateX(8px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = isDay ? "rgba(255,255,255,0.82)" : "transparent";
                  e.currentTarget.style.borderColor = isDay ? "#E7E1F5" : "transparent";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{ color: c.color, opacity: isDay ? 1 : 0.8 }}>{c.icon}</div>
                <div>
                  <div style={{ color: isDay ? "#514477" : "var(--text-subtle)", fontSize: 10, fontFamily: "JetBrains Mono,monospace", textTransform: "uppercase", letterSpacing: "2px", fontWeight: isDay ? 600 : 400, marginBottom: 10 }}>{c.label}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: 14, fontFamily: "Inter,sans-serif", fontWeight: isDay ? 500 : 400 }}>{c.value}</div>
                </div>
              </a>
            ))}

            <div>
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: 20, fontWeight: 500, color: "var(--text-primary)", fontFamily: "Outfit, sans-serif", marginBottom: 10, letterSpacing: "-0.5px" }}>
                  Follow{" "}
                  <span style={{ backgroundImage: isDay ? "linear-gradient(90deg, #5136BD, #2563EB)" : "linear-gradient(90deg, #00F5FF, #3B82F6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    Me
                  </span>
                </h3>
                <div style={{ width: 60, height: 3, background: isDay ? "linear-gradient(90deg, #5136BD, transparent)" : "linear-gradient(90deg, #00F5FF, transparent)", borderRadius: 2 }} />
              </div>

              <div className="flex gap-4 flex-wrap">
                {[
                  { icon: Github, href: "https://github.com/Vinaygkp", color: isDay ? "#28243D" : "#ffffff", label: "GitHub Profile" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/vinay-kumar-5024aa263/", color: "#0A66C2", label: "LinkedIn Profile" },
                  { icon: Code2, href: "https://leetcode.com/u/vinay55ti/", color: "#FFA116", label: "LeetCode Profile" },
                  { icon: MessageCircle, href: "https://wa.me/918601317580", color: "#25D366", label: "Chat on WhatsApp" },
                ].map(({ icon: Icon, href, color, label }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:scale-110"
                    style={{
                      background: isDay ? "rgba(255,255,255,0.74)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${isDay ? "#E7E1F5" : "rgba(255,255,255,0.08)"}`,
                      boxShadow: isDay ? "0 2px 8px rgba(128,101,232,0.06)" : "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = color;
                      e.currentTarget.style.background = `${color}15`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = isDay ? "#E7E1F5" : "rgba(255,255,255,0.08)";
                      e.currentTarget.style.background = isDay ? "rgba(255,255,255,0.74)" : "rgba(255,255,255,0.03)";
                    }}
                  >
                    <Icon size={18} style={{ color: isDay ? "#28243D" : "rgba(255,255,255,0.6)" }} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={submit}>
            <div
              className="glass-strong"
              style={{
                borderRadius: 24,
                padding: "clamp(22px, 4vw, 36px) clamp(16px, 4vw, 34px)",
                background: isDay ? "rgba(255,255,255,0.76)" : undefined,
                border: isDay ? "1px solid #E7E1F5" : "1px solid rgba(255,255,255,0.1)",
                boxShadow: isDay ? "0 12px 32px rgba(128,101,232,0.08)" : "none",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = isDay ? "#8065E8" : "rgba(0,245,255,0.5)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = isDay ? "#E7E1F5" : "rgba(255,255,255,0.1)")}
            >
              {(["name", "email"] as const).map((key) => (
                <div key={key} style={{ marginBottom: 18 }}>
                  <label htmlFor={`contact-${key}`} style={{ display: "block", color: isDay ? "#514477" : "var(--text-subtle)", fontSize: 10, fontFamily: "JetBrains Mono,monospace", textTransform: "uppercase", letterSpacing: "2.5px", fontWeight: isDay ? 600 : 400, marginBottom: 8 }}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </label>
                  <input
                    id={`contact-${key}`}
                    type={key === "email" ? "email" : "text"}
                    placeholder={key === "name" ? "Your full name" : "your@email.com"}
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    onFocus={() => setFocus(key)}
                    onBlur={() => setFocus(null)}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = isDay ? "#6045CF" : "rgba(0,245,255,0.5)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = focus === key ? (isDay ? "#6045CF" : "rgba(0,245,255,0.3)") : isDay ? "#E7E1F5" : "rgba(255,255,255,0.055)")}
                    required
                    style={inputStyle(key)}
                  />
                </div>
              ))}
              <div style={{ marginBottom: 24 }}>
                <label htmlFor="contact-message" style={{ display: "block", color: isDay ? "#514477" : "var(--text-subtle)", fontSize: 10, fontFamily: "JetBrains Mono,monospace", textTransform: "uppercase", letterSpacing: "2.5px", fontWeight: isDay ? 600 : 400, marginBottom: 8 }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  onFocus={() => setFocus("message")}
                  onBlur={() => setFocus(null)}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = isDay ? "#8065E8" : "rgba(0,245,255,0.5)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = focus === "message" ? (isDay ? "#8065E8" : "rgba(0,245,255,0.3)") : isDay ? "#E7E1F5" : "rgba(255,255,255,0.055)")}
                  required
                  rows={5}
                  style={{ ...inputStyle("message"), resize: "none" as const }}
                />
              </div>
              {errorMsg && (
                <div role="alert" style={{ marginBottom: 16, padding: "10px 14px", borderRadius: 10, background: isDay ? "rgba(185,28,28,0.08)" : "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)", color: isDay ? "#B91C1C" : "#FCA5A5", fontSize: 12, fontFamily: "Inter,sans-serif", lineHeight: 1.5 }}>
                  {errorMsg}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: 15,
                  borderRadius: 13,
                  background: done ? "linear-gradient(135deg,#10B981,#047857)" : isDay ? "linear-gradient(135deg,#8065E8,#68A9F5)" : "linear-gradient(135deg,#00F5FF,#3B82F6)",
                  border: "none",
                  color: isDay || done ? "#FFFFFF" : "#000",
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: "Outfit,sans-serif",
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  transition: "all 0.3s",
                  boxShadow: isDay ? "0 8px 24px rgba(128,101,232,0.28)" : "0 0 28px rgba(0,245,255,0.22)",
                }}
              >
                {done ? "✓ Opened in WhatsApp" : loading ? <><Zap size={15} /> Opening...</> : <><Send size={15} /> Send to WhatsApp</>}
              </button>
              {done && fallbackUrl && (
                <div style={{ marginTop: 10, textAlign: "center", fontSize: 12, color: "var(--text-muted)", fontFamily: "Inter,sans-serif" }}>
                  Didn't open automatically?{" "}
                  <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" style={{ color: isDay ? "#5136BD" : "#00F5FF", fontWeight: 600, textDecoration: "underline" }}>
                    Open WhatsApp directly ↗
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
