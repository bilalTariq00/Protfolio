"use client";

import { useEffect, useRef, useState } from "react";
import { timeline } from "@/lib/data";

export default function Timeline() {
  const [year, setYear] = useState(timeline[0].year);
  const list = useRef(null);

  useEffect(() => {
    const items = [...list.current.children];
    const update = () => {
      const passed = items.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.55);
      setYear(Number((passed.at(-1) ?? items[0]).dataset.year));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <section id="experience" className="wrap time">
      <div className="time-side">
        <h2>Intern to full stack</h2>
        <p className="year" aria-hidden="true" key={year}>{year}</p>
      </div>
      <ol ref={list}>
        {timeline.map((t) => (
          <li key={t.title + t.dates} data-year={t.year}>
            <h3>{t.title}</h3>
            <p className="place">{t.place}</p>
            <p className="dates">{t.dates}</p>
            <p>{t.text}</p>
            {t.points && <ul className="points">{t.points.map((x) => <li key={x}>{x}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  );
}
