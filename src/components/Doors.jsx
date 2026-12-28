"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { doors } from "@/lib/data";

export default function Doors() {
  const [open, setOpen] = useState(-1);
  const hall = useRef(null);
  const walk = useRef(null);

  const enter = async (i) => {
    if (open !== -1) return;
    setOpen(i);
    const doorway = hall.current.querySelectorAll(".doorway")[i];
    const room = hall.current.parentElement.querySelectorAll(".room")[i];
    // Room pictures stay lazy until someone walks in, then load during the walk.
    room.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const door = doorway.getBoundingClientRect();
      const box = hall.current.getBoundingClientRect();
      const cx = door.left + door.width / 2;
      const cy = door.top + door.height / 2;
      // Large enough for the doorway to pass the screen edges, frame included.
      const scale = Math.max(innerWidth / door.width, innerHeight / door.height) * 1.25;
      document.documentElement.classList.add("entering");
      hall.current.style.transformOrigin = `${cx - box.left}px ${cy - box.top}px`;
      walk.current = hall.current.animate(
        [{ transform: "none" }, { transform: `translate(${innerWidth / 2 - cx}px, ${innerHeight / 2 - cy}px) scale(${scale})` }],
        { duration: 1000, delay: 250, easing: "cubic-bezier(.6, 0, .3, 1)", fill: "both" }
      );
      await walk.current.finished;
    }
    room.showModal();
  };

  const leave = async () => {
    const steps = walk.current;
    if (steps) {
      steps.reverse();
      await steps.finished;
      steps.cancel();
      walk.current = null;
      document.documentElement.classList.remove("entering");
    }
    setOpen(-1);
  };

  return (
    <>
      <section id="skills" className="hall" ref={hall}>
        <div className="wrap">
          <div className="opening">
            <h2>Four doors, one developer</h2>
            <p>Walk through one to see the projects inside.</p>
          </div>
          <div className="doors">
            {doors.map((d, i) => (
              <div key={d.name} className={`doorway tone-${i}${open === i ? " open" : ""}`} onClick={() => enter(i)}>
                <button type="button" className="leaf" aria-haspopup="dialog" aria-label={`Enter the ${d.name} room`}>
                  <span className="plate">{d.name}</span>
                  <span className="inset" /><span className="inset tall" /><span className="knob" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {doors.map((d, i) => (
        <dialog key={d.name} className={`room tone-${i}`} aria-labelledby={`room-${i}`} onClose={leave}>
          <div className="room-in wrap">
            <button type="button" className="back" onClick={(e) => e.currentTarget.closest("dialog").close()}>Back to the doors</button>
            <h2 id={`room-${i}`}>{d.name}</h2>
            <p className="lead">{d.skills}</p>
            <ul className={`frames${d.portrait ? " shots" : ""}${d.projects[0].image ? "" : " words"}`}>
              {d.projects.map((p) => <li key={p.name}><Project {...p} portrait={d.portrait} /></li>)}
            </ul>
          </div>
        </dialog>
      ))}
    </>
  );
}

function Project({ name, text, url, image, portrait }) {
  const body = (
    <>
      {image && <Image src={image} alt="" width={portrait ? 540 : 1440} height={portrait ? 960 : 900} sizes={portrait ? "(max-width: 900px) 45vw, 23vw" : "(max-width: 560px) 92vw, 32vw"} />}
      <h3>{name}</h3>
    </>
  );
  return (
    <>
      {url ? <a href={url} target="_blank" rel="noopener">{body}</a> : body}
      <p>{text}</p>
    </>
  );
}
