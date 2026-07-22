"use client";

import { useEffect, useState } from "react";

const words = ["sourire", "confiance", "confort", "bien-être"];

export default function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setVisible(true);
      }, 320);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="inline-block min-w-[7.5ch] italic text-pine transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
      }}
      aria-live="polite"
    >
      {words[index]}
    </span>
  );
}
