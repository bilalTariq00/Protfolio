"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createSmoke } from "@/lib/smoke";

const size = { width: 880, height: 726, sizes: "(max-width: 900px) 92vw, 48vw", priority: true, alt: "" };

// The mask covers the face. A mouse blows it away as smoke; a tap, click or Enter takes it off.
export default function Portrait() {
  const [off, setOff] = useState(false);
  const faces = useRef(null);
  const smoke = useRef(null);

  useEffect(() => () => smoke.current?.stop(), []);

  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const start = () => {
    if (smoke.current) return smoke.current;
    const [face, mask] = faces.current.querySelectorAll("img");
    if (!face.naturalWidth || !mask.naturalWidth) return null; // pictures still loading
    smoke.current = createSmoke(faces.current.querySelector("canvas"), mask, face);
    faces.current.classList.add("live");
    return smoke.current;
  };

  const follow = (e) => {
    if (e.pointerType !== "mouse" || still()) return;
    const box = faces.current.getBoundingClientRect();
    start()?.move(((e.clientX - box.left) / box.width) * size.width, ((e.clientY - box.top) / box.height) * size.height);
  };

  const toggle = () => {
    const engine = start();
    if (!engine) return;
    engine.reveal(!off, still());
    setOff(!off);
  };

  return (
    <button type="button" className="portrait" aria-pressed={off} aria-label="Take the mask off" onPointerMove={follow} onPointerLeave={() => smoke.current?.leave()} onClick={toggle}>
      <span className="faces" ref={faces}>
        <Image className="face" src="/face.webp" {...size} />
        <Image className="mask" src="/mask.webp" {...size} />
        <canvas width={size.width} height={size.height} />
      </span>
      <span className="hint">
        <span className="mouse">Hover to see behind the mask</span>
        <span className="touch">Tap to take the mask off</span>
      </span>
    </button>
  );
}
