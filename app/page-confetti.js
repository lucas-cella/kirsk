"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function PageConfetti() {
  // As dimensões da janela só existem no navegador, após a montagem.
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!size || done) return null;

  return (
    <Confetti
      {...size}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed" }}
      onConfettiComplete={() => setDone(true)}
    />
  );
}
