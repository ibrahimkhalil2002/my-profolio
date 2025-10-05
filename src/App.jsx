import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // 🌓 dark mode state manage
  const [dark, setDark] = useState(() => {
    const raw = localStorage.getItem("prefers-dark");
    return raw ? raw === "true" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("prefers-dark", dark);
  }, [dark]);

  const accent = "#06b6d4"; // ✨ Unique accent color

  return (
    <div
      className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300"
      style={{ "--accent": accent }}
    >
      <Header dark={dark} setDark={setDark} />
      <main className="max-w-6xl mx-auto px-4 py-12 space-y-20">
        <Hero accent={accent} />
        <Projects accent={accent} />
        <About />
        <Contact accent={accent} />
      </main>
      <Footer />
    </div>
  );
}
