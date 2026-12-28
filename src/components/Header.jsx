"use client";

import { useEffect, useState } from "react";

const clock = () =>
  new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });

export default function Header() {
  const [time, setTime] = useState("");
  const [pulled, setPulled] = useState(0);

  useEffect(() => {
    setTime(clock());
    const timer = setInterval(() => setTime(clock()), 10000);
    return () => clearInterval(timer);
  }, []);

  const pull = () => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
    setPulled((n) => n + 1);
  };

  return (
    <header className="wrap top">
      <a className="name" href="#top">Muhammad Bilal</a>
      <nav aria-label="Main">
        <a href="#experience">Experience</a>
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <p className="clock">{time && `Islamabad ${time}`}</p>
      <button type="button" className="cord" onClick={pull} aria-label="Pull the cord to switch between light and dark">
        <span key={pulled} className={pulled ? "string tug" : "string"} />
      </button>
    </header>
  );
}
