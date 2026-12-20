import { useEffect, useRef, type ReactNode } from "react";

export default function Section({ id, children, style = {} }: { id: string; children: ReactNode; style?: React.CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <section ref={ref} id={id} className="reveal" style={{ padding: "clamp(60px, 8vw, 100px) 0", ...style }}>{children}</section>;
}
