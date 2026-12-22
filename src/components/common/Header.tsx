"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useRef, useState } from "react";
import { navigation } from "@/config/navigation";
import { mailto, site } from "@/config/site";
import { useScrolledPast } from "@/lib/useScrolledPast";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const scrolled = useScrolledPast(24);
  // Over the navy part of the hero the bar is see-through and takes the dark colours.
  const pastSky = useScrolledPast("sky");
  const over = !pastSky && !open;
  const dialog = useRef<HTMLDialogElement>(null);
  const closeMobile = () => dialog.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        over ? "border-transparent" : "border-rule bg-paper"
      }`}
      onPointerLeave={() => setOpen(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.currentTarget.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
        setOpen(null);
      }}
    >
      <div
        data-theme={over ? "dark" : undefined}
        className={`wrap flex items-center justify-between gap-6 text-ink transition-[height] duration-300 ease-out ${over ? "on-dark" : ""} ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href="/" aria-label={`${site.name}, home`} className="shrink-0">
          <Logo className="h-8 w-auto md:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden h-full xl:block">
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <ul className="flex h-full items-stretch">
                {navigation.map((item) => (
                  <li
                    key={item.label}
                    className="flex"
                    onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.children ? item.label : null)}
                  >
                    {item.children ? (
                      <button
                        type="button"
                        aria-expanded={open === item.label}
                        onClick={(e) => {
                          // Hover has already opened it for a mouse, so only keyboard and touch toggle.
                          const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                          setOpen(open === item.label && !mouse ? null : item.label);
                        }}
                        className="flex items-center gap-1 px-3.5 text-[0.9375rem] font-medium hover:text-action aria-expanded:text-action"
                      >
                        {item.label}
                        <ChevronDown
                          className={`size-4 transition-transform duration-200 ${open === item.label ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                    ) : (
                      <a href={item.href} className="flex items-center px-3.5 text-[0.9375rem] font-medium hover:text-action">
                        {item.label}
                      </a>
                    )}
                    {/* Sits right after its button so Tab moves into it. Positioned against the header, not the item. */}
                    <AnimatePresence>
                      {item.children && open === item.label && (
                        <m.div
                          className="absolute inset-x-0 top-full border-b border-rule bg-paper"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, transition: { duration: 0.12 } }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="wrap grid grid-cols-12 gap-8 py-10">
                            <p className="lead col-span-4 max-w-xs text-muted">{item.note}</p>
                            <ul className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-1">
                              {item.children.map((child) => (
                                <li key={child.label}>
                                  <a
                                    href={child.href}
                                    onClick={() => setOpen(null)}
                                    className="group -mx-4 block rounded px-4 py-3 hover:bg-mist"
                                  >
                                    <span className="block font-semibold group-hover:text-action">{child.label}</span>
                                    <span className="block text-[0.9375rem] text-muted">{child.note}</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </MotionConfig>
          </LazyMotion>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={mailto("Quote request")} className="btn btn-primary hidden min-h-11 py-2 text-[0.9375rem] sm:inline-flex">
            Request a quote
          </a>
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded hover:bg-mist xl:hidden"
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      {/* Native dialog: focus trap, Escape and focus return come from the browser. */}
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper text-ink opacity-100 transition-opacity duration-200 backdrop:bg-transparent starting:open:opacity-0"
      >
        <div className="wrap flex min-h-full flex-col pb-10">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <Logo className="h-8 w-auto" />
            <button type="button" onClick={closeMobile} aria-label="Close menu" className="grid size-11 place-items-center rounded hover:bg-mist">
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 py-6">
            <ul>
              {navigation.map((item) => (
                <li key={item.label} className="py-1.5">
                  <a href={item.href} onClick={closeMobile} className="block py-1.5 text-3xl font-semibold tracking-tight">
                    {item.label}
                  </a>
                  {item.label === "Products" && (
                    <ul className="pb-2">
                      {item.children?.map((child) => (
                        <li key={child.label}>
                          <a href={child.href} onClick={closeMobile} className="block py-2 text-muted">
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <a href={mailto("Quote request")} className="btn btn-primary">
            Request a quote
          </a>
        </div>
      </dialog>
    </header>
  );
}
