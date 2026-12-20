import { Suspense, lazy, useCallback, useState } from "react";
import { ThemeProvider, useTheme } from "./theme";
import Loader from "./components/layout/Loader";
import Navigation from "./components/layout/Navigation";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Achievements from "./components/sections/Achievements";
import TechStack from "./components/sections/TechStack";
import Contact from "./components/sections/Contact";

const AdminDashboard = lazy(() => import("./components/admin/AdminDashboard"));

function AppShell() {
  const { isDay } = useTheme();
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const isAdminRoute = typeof window !== "undefined" && window.location.pathname.replace(/\/+$/, "") === "/admin";

  return (
    <div
      style={{
        backgroundColor: "var(--bg-main)",
        backgroundImage: isDay
          ? "radial-gradient(circle at 12% 14%, rgba(229,243,255,0.92) 0%, transparent 45%), radial-gradient(circle at 86% 12%, rgba(255,240,246,0.95) 0%, transparent 42%), radial-gradient(circle at 50% 52%, rgba(240,238,255,0.85) 0%, transparent 58%), radial-gradient(circle at 84% 86%, rgba(229,243,255,0.88) 0%, transparent 45%)"
          : "none",
        backgroundAttachment: isDay ? "fixed" : undefined,
        color: "var(--text-primary)",
        minHeight: "100vh",
        fontFamily: "Inter,sans-serif",
        transition: "background-color 0.4s ease, color 0.4s ease",
      }}
    >
      {isAdminRoute ? (
        <Suspense fallback={<div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading Admin Dashboard...</div>}>
          <AdminDashboard />
        </Suspense>
      ) : (
        <>
          {!ready && <Loader onDone={done} />}
          {ready && (
            <>
              <Navigation />
              <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Achievements />
                <TechStack />
                <Contact />
              </main>
              <Footer />
            </>
          )}
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
