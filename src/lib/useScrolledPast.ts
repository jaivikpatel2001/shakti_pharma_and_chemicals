import { useState } from "react";
import { ScrollTrigger, useGSAP } from "./gsap";

/** True once the page has scrolled past `edge`: pixels, or the id of an element whose bottom edge has to go by. */
export function useScrolledPast(edge: number | string) {
  const [past, setPast] = useState(false);
  useGSAP(() => {
    // The end sits far beyond the page: a trigger reports inactive at its own end, which would be the footer.
    const start = () => (typeof edge === "number" ? edge : (document.getElementById(edge)?.getBoundingClientRect().bottom ?? -scrollY) + scrollY);
    ScrollTrigger.create({ start, end: 1e6, onToggle: ({ isActive }) => setPast(isActive) });
  }, [edge]);
  return past;
}
