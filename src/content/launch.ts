import { hero } from "./home";

/** Every word on the launch page. The date is a setting, not a text: docs/launch.md. */
export const opening = {
  title: "Our new website opens soon.",
  text: hero.text,
  /** Before a date is set. */
  undated: "The opening date will be announced here.",
  /** Shown on staging when /launch?seconds=10 is opened and no date is set. */
  rehearsal: "A rehearsal of the opening.",
  units: ["days", "hours", "minutes", "seconds"],
  /** The countdown has ended, but the website is still being held closed. */
  held: "We open in a moment. Please stay on this page.",
  ceremony: "The moment is here.",
  cut: "Cut the ribbon",
  live: "We are live.",
  liveText: "The new website of Shakti Pharma & Chemicals is open.",
  enter: "Explore our website",
};
