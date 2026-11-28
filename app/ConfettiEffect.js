"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

const CONFETTI_STYLE = {
  position: "fixed",
  inset: 0,
  pointerEvents: "none",
  zIndex: 50,
};

export default function ConfettiEffect() {
  const [viewport, setViewport] = useState(null);
  const [isDone, setIsDone] = useState(false);

  const handleConfettiComplete = useCallback(() => {
    setIsDone(true);
  }, []);

  useEffect(() => {
    if (isDone) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let resizeFrameId = 0;

    function updateViewport() {
      const width = window.innerWidth;
      const height = window.innerHeight;

      setViewport((current) => {
        if (current && current.width === width && current.height === height) {
          return current;
        }

        return { width, height };
      });
    }

    function handleResize() {
      if (resizeFrameId) {
        return;
      }

      resizeFrameId = window.requestAnimationFrame(() => {
        resizeFrameId = 0;
        updateViewport();
      });
    }

    function start() {
      updateViewport();
      window.addEventListener("resize", handleResize);
    }

    let cancelScheduledStart;

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(start, { timeout: 500 });
      cancelScheduledStart = () => window.cancelIdleCallback(idleId);
    } else {
      const timeoutId = window.setTimeout(start, 0);
      cancelScheduledStart = () => window.clearTimeout(timeoutId);
    }

    return () => {
      cancelScheduledStart();

      if (resizeFrameId) {
        window.cancelAnimationFrame(resizeFrameId);
      }

      window.removeEventListener("resize", handleResize);
    };
  }, [isDone]);

  if (isDone || !viewport) {
    return null;
  }

  return (
    <Confetti
      width={viewport.width}
      height={viewport.height}
      recycle={false}
      numberOfPieces={250}
      onConfettiComplete={handleConfettiComplete}
      style={CONFETTI_STYLE}
    />
  );
}
