"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Logo } from "@/components/common/Logo";
import { opening } from "@/content/launch";
import { askClock, split } from "@/lib/countdown";
import styles from "./Opening.module.css";
import { createRibbon } from "./ribbon";
import { snip } from "./sound";

type Props = { at: number | null; date: string | null; ceremony: boolean; rehearsal: boolean };
type Stage = "count" | "held" | "ribbon" | "live";

/** The ribbon hangs before it can be cut, and is cut by itself when nobody presses the button. */
const HANGS = 2300;
const WAITS = 7500;

/**
 * Night over the powder range until the opening. At zero a ribbon comes down, is cut, and the day breaks behind the mountains.
 * Only a visitor who is here at that moment sees it: afterwards the same address answers with the website itself (proxy.ts).
 */
export function Opening({ at, date, ceremony, rehearsal }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ribbon = useRef<ReturnType<typeof createRibbon>>(null);
  const audio = useRef<AudioContext>(null);
  const [stage, setStage] = useState<Stage>("count");
  const [left, setLeft] = useState<number[]>();
  const [ready, setReady] = useState(false);
  const [loud, setLoud] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const cut = () => {
    setReady(false);
    ribbon.current?.cut(
      () => {
        setStage("live");
        if (audio.current) snip(audio.current);
      },
      () => {},
    );
  };

  useEffect(() => {
    const seconds = rehearsal ? Number(new URLSearchParams(location.search).get("seconds")) : 0;
    const target = seconds > 0 ? Date.now() + seconds * 1000 : at;
    if (target === null) return;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (run: () => void, ms: number) => timers.add(setTimeout(run, ms));
    let [ahead, asked, gone, begun] = [0, 0, false, false];

    const begin = () => {
      begun = true;
      if (!ceremony || matchMedia("(prefers-reduced-motion: reduce)").matches) return setStage("live");
      setStage("ribbon");
      ribbon.current = createRibbon(canvas.current!);
      ribbon.current.start();
      later(() => setReady(true), HANGS);
      later(cut, WAITS);
      later(() => setStage("live"), WAITS + 8000); // for a device too slow to draw the ceremony
    };
    const ask = async () => {
      if (seconds > 0) return true;
      try {
        const clock = await askClock();
        ahead = clock.ahead;
        return clock.open;
      } catch {
        return false; // No connection for a moment. The next tick asks again.
      }
    };
    const tick = async () => {
      timers.clear();
      const rest = target - Date.now() - ahead;
      setLeft(split(rest));
      if (rest > 0) return later(tick, rest % 1000 || 1000);
      // Only the server decides that the doors are open.
      const open = await ask();
      if (gone || begun) return;
      if (open) return begin();
      if (++asked > 8) setStage("held");
      later(tick, asked > 8 ? 15000 : 1000);
    };
    const wake = () => {
      if (document.visibilityState === "visible" && !begun) ask();
    };
    const back = (event: PageTransitionEvent) => event.persisted && location.reload();
    // The server's clock first, so a wrong clock on the visitor's side never shows.
    ask().then(() => {
      if (!gone) tick();
    });
    document.addEventListener("visibilitychange", wake);
    addEventListener("pageshow", back);
    return () => {
      gone = true;
      timers.forEach(clearTimeout);
      ribbon.current?.stop();
      document.removeEventListener("visibilitychange", wake);
      removeEventListener("pageshow", back);
    };
  }, [at, ceremony, rehearsal]);

  const toggle = () => {
    if (loud) audio.current?.close();
    audio.current = loud ? null : new AudioContext();
    setLoud(!loud);
  };
  // The page turns white while the website loads, unless it opens in another tab.
  const enter = (event: MouseEvent) => setLeaving(!(event.metaKey || event.ctrlKey || event.shiftKey));

  const counting = stage === "count" || stage === "held";
  /** Without a date there is nothing to count or to hear: the page says that the website is being upgraded, and how to reach us. */
  const timed = Boolean(date || left);
  const number = opening.phone.replaceAll(" ", "");
  return (
    <main className={styles.scene} data-stage={stage} data-leaving={leaving || undefined}>
      <div className={styles.dawn} aria-hidden />
      {stage === "live" && <h1 className={styles.live}>{opening.live}</h1>}
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet="/images/launch/range-tall.webp" />
        <img src="/images/launch/range.webp" alt="" className={styles.range} fetchPriority="high" />
      </picture>
      <div className={styles.night} aria-hidden />

      <header className={`wrap ${styles.top}`}>
        <Logo className="h-9 w-auto shrink-0 md:h-13" />
        {timed && (
          <button type="button" onClick={toggle} aria-pressed={loud} className={styles.sound}>
            {loud ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
            {loud ? "Sound is on" : "Turn on sound"}
          </button>
        )}
      </header>

      {counting && (
        <>
          <div className={`wrap ${styles.words}`}>
            <h1 className="opening max-w-[15ch]">{timed ? opening.title : opening.upgrade}</h1>
            <p className="lead mt-5 max-w-md">{opening.text}</p>
          </div>
          <div className={`wrap ${styles.foot}`}>
            <p className="lead font-semibold">{!timed ? opening.contact : stage === "held" ? opening.held : (date ?? opening.rehearsal)}</p>
            {!timed && (
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`tel:${number}`} className="btn btn-primary">{`${opening.call} ${opening.phone}`}</a>
                <a
                  href={`https://wa.me/${number.slice(1)}?text=${encodeURIComponent(opening.greeting)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${opening.message} (opens in a new tab)`}
                  className="btn btn-line border-current"
                >
                  {opening.message}
                </a>
              </div>
            )}
            {timed && (
              <div role="timer" className={styles.clock}>
                {opening.units.map((unit, i) => (
                  <div key={unit}>
                    <span className={styles.number}>
                      <span key={left?.[i]}>{left ? String(left[i]).padStart(2, "0") : "00"}</span>
                    </span>
                    <span className={styles.unit}>{unit}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
      {stage === "ribbon" && <h1 className={`title ${styles.moment}`}>{opening.ceremony}</h1>}

      <canvas ref={canvas} className={styles.canvas} aria-hidden />

      {ready && stage === "ribbon" && (
        <button type="button" autoFocus onClick={cut} className={`btn btn-primary ${styles.cut}`}>
          {opening.cut}
        </button>
      )}
      {stage === "live" && (
        <div data-theme="light" className={`wrap ${styles.enter}`}>
          <p className="statement">{opening.liveText}</p>
          {/* Not a Link: the address is the same, and only a new request reaches the website behind it. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" onClick={enter} className="btn btn-primary">
            {opening.enter}
          </a>
        </div>
      )}
      <p role="status" className="sr-only">
        {stage === "live" ? `${opening.live} ${opening.liveText}` : stage === "ribbon" ? opening.ceremony : ""}
      </p>
    </main>
  );
}
