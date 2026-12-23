import { hero } from "./home";

/** Every word on the launch page. The date is a setting, not a text: docs/launch.md. */
export const opening = {
  title: "Our new website opens soon.",
  text: hero.text,
  /** While no date is set, the page says this instead of counting. The number is real, given by the client. */
  phone: "+91 97696 13591",
  upgrade: "Our website is being upgraded.",
  contact: "For any enquiry in the meantime, please call or message us.",
  call: "Call",
  message: "WhatsApp us",
  /** Both companies use one number, so the chat starts with the name of this one. */
  greeting: "Hello Shakti Pharma & Chemicals, ",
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
