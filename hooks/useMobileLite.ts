"use client";

import { useEffect, useState } from "react";

/**
 * True on coarse-pointer / narrow viewports — used to skip heavy motion
 * that can leave content stuck at opacity 0 on iOS Safari.
 */
export default function useMobileLite() {
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia("(pointer: coarse)");
    const mqWidth = window.matchMedia("(max-width: 1023px)");

    const sync = () => {
      setLite(mqPointer.matches || mqWidth.matches);
    };

    sync();
    mqPointer.addEventListener("change", sync);
    mqWidth.addEventListener("change", sync);
    return () => {
      mqPointer.removeEventListener("change", sync);
      mqWidth.removeEventListener("change", sync);
    };
  }, []);

  return lite;
}
