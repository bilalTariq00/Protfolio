"use client";

import { useEffect, useState } from "react";
import Portrait from "./Portrait";
import { roles, CV } from "@/lib/data";

export default function Hero() {
  const [turn, setTurn] = useState(0);
  const [auto, setAuto] = useState(true);
  const now = roles[turn % roles.length];
  const before = roles[(turn + roles.length - 1) % roles.length];

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setTurn((t) => t + 1), 3400);
    return () => clearTimeout(timer);
  }, [turn, auto]);

  const flip = () => {
    setAuto(false);
    setTurn((t) => t + 1);
  };

  return (
    <section className="hero wrap">
      <div className="hero-text">
        <h1 aria-label="Hi, I'm Bilal. I am a full stack developer.">
          Hi, I&rsquo;m Bilal. <span className="soft">I am a</span>
        </h1>
        <button type="button" className="pad" onClick={flip} aria-label={`${now}. Flip the pad and stop it turning by itself`}>
          <span className="rings" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
          </span>
          <span className="sheet">{now}</span>
          {turn > 0 && <span className="sheet flipping" key={turn} aria-hidden="true">{before}</span>}
        </button>
        <p className="lead">
          I build web products from the first screen to the database. Right now that is Rinova, an AI product for healthcare billing, at Edge in Pakistan.
        </p>
        <div className="actions">
          <a className="button" href="#contact">Get in touch</a>
          <a className="link" href="#work">See my work</a>
          <a className="link" href={CV}>Download CV</a>
        </div>
      </div>
      <Portrait />
    </section>
  );
}
