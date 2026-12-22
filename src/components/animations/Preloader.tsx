"use client";

import type { AnimationItem } from "lottie-web";
import { useEffect, useRef } from "react";
import { player } from "@/components/animations/Loop";
import { Logo } from "@/components/common/Logo";

/** Long enough for the molecule to come together once. */
const ASSEMBLED = 1300;

/**
 * Covers the page while it loads, on every visit and refresh. The script in layout.tsx sets html[data-loading] before first
 * paint, so it never flashes, and never shows with reduced motion or data saver. globals.css lifts it after
 * 3 seconds whatever happens here, so a slow or broken script cannot trap the page.
 */
export function Preloader() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!("loading" in root.dataset)) return;
    let animation: AnimationItem | undefined;
    let gone = false;
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    const loaded = new Promise((done) => (document.readyState === "complete" ? done(0) : addEventListener("load", done, { once: true })));
    const assembled = player().then(
      (lottie) => {
        if (gone) return;
        animation = lottie.loadAnimation({ container: box.current!, path: "/animations/molecule.json" });
        return wait(ASSEMBLED);
      },
      () => {}, // No animation: the logo alone covers the load.
    );
    Promise.all([loaded, assembled]).then(async () => {
      if (gone) return;
      root.dataset.loading = "done";
      await wait(600);
      delete root.dataset.loading;
      animation?.destroy();
    });
    return () => {
      gone = true;
      animation?.destroy();
    };
  }, []);

  return (
    <div data-theme="dark" className="preloader fixed inset-0 z-50 place-content-center justify-items-center gap-8 bg-[#0c2843]" aria-hidden>
      <div ref={box} className="loop size-44 text-deep-action" />
      <Logo className="h-11 w-auto" />
    </div>
  );
}
