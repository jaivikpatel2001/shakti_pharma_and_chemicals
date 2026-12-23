import Link from "next/link";
import { routes } from "@/content/home";

type Stop = (typeof routes.stops)[number];

const Text = ({ stop }: { stop: Stop }) => (
  <>
    <h3 className="subhead">{stop.name}</h3>
    <p className="mt-2 max-w-sm text-muted">{stop.text}</p>
    <Link href={stop.href} className="link mt-2 inline-block py-2 font-semibold">
      {stop.link}
    </Link>
  </>
);

/**
 * Made and sourced, drawn as the two colours of the logo. They run into each other and leave as one.
 * The drawing is 416px high like its box, so the two ribbons always touch. On a phone they are bars beside the text.
 */
export function Routes() {
  const [made, sourced, together] = routes.stops;
  return (
    <section id="routes" className="section bg-mist">
      <div className="wrap">
        <h2 className="title max-w-[16ch]">{routes.title}</h2>
        <ol className="mt-12 grid gap-y-10 lg:mt-8 lg:h-[416px] lg:grid-cols-12 lg:grid-rows-2 lg:gap-x-8 lg:gap-y-0">
          <li className="border-l-8 border-ink pl-6 lg:col-span-4 lg:self-center lg:border-0 lg:pl-0">
            <Text stop={made} />
          </li>
          <li className="border-l-8 border-brand-teal pl-6 lg:col-span-4 lg:row-start-2 lg:self-center lg:border-0 lg:pl-0">
            <Text stop={sourced} />
          </li>
          <li className="border-l-8 border-ink pl-8 shadow-[inset_8px_0_var(--color-brand-teal)] lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:self-center lg:border-0 lg:pl-0 lg:shadow-none">
            <Text stop={together} />
          </li>
          <li aria-hidden className="hidden lg:col-span-4 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:block">
            <svg viewBox="0 0 400 416" preserveAspectRatio="none" className="size-full" fill="none" strokeWidth="20">
              <path d="M0 104H90C210 104 170 198 290 198H400" vectorEffect="non-scaling-stroke" className="stroke-ink" />
              <path d="M0 312H90C210 312 170 218 290 218H400" vectorEffect="non-scaling-stroke" className="stroke-brand-teal" />
            </svg>
          </li>
        </ol>
        <p className="mt-10 text-muted lg:mt-6">{routes.note}</p>
      </div>
    </section>
  );
}
