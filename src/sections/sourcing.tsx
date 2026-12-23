import Link from "next/link";
import { approval, makers, papers, reasons } from "@/content/sourcing";

export function Reasons() {
  return (
    <section className="section wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <h2 className="title lg:col-span-5">{reasons.title}</h2>
      <ul className="space-y-12 lg:col-span-6 lg:col-start-7">
        {reasons.items.map((item) => (
          <li key={item.name}>
            <h3 className="statement">{item.name}</h3>
            <p className="lead mt-3 max-w-lg text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Approval() {
  return (
    <section className="bg-mist">
      <div className="wrap section">
        <h2 className="title max-w-[14ch]">{approval.title}</h2>
        <p className="lead mt-5 text-muted">{approval.text}</p>
        <ol className="mt-12 lg:mt-20">
          {approval.steps.map((step) => (
            <li key={step.name} className="grid gap-x-8 gap-y-2 border-t border-rule py-7 md:grid-cols-12 md:items-baseline">
              <h3 className="text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] font-medium leading-none tracking-[-0.03em] md:col-span-4">{step.name}</h3>
              <p className="lead max-w-2xl md:col-span-8">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-muted">{approval.note}</p>
      </div>
    </section>
  );
}

/** The two halves of one trail, in the two colours of the logo. */
export function Papers() {
  return (
    <section className="section wrap">
      <h2 className="title max-w-[16ch]">{papers.title}</h2>
      <p className="lead mt-5 max-w-lg text-muted">{papers.text}</p>
      <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-20">
        {papers.sides.map((side, i) => (
          <div key={side.name} className={`border-t-20 pt-7 ${i ? "border-brand-teal" : "border-ink"}`}>
            <h3 className="statement">{side.name}</h3>
            <ul className="lead mt-6 space-y-3">
              {side.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-12 max-w-2xl text-muted">{papers.source}</p>
    </section>
  );
}

export function Makers() {
  return (
    <section id="makers" className="bg-ice">
      <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="title max-w-[16ch]">{makers.title}</h2>
          <p className="lead mt-5 max-w-lg text-muted">{makers.text}</p>
        </div>
        <div className="lg:col-span-5 lg:self-end">
          <ul className="lead list-disc space-y-3 pl-5 marker:text-brand-teal">
            {makers.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link href="/contact?about=supplier" className="btn btn-line mt-8">
            Offer a material
          </Link>
        </div>
      </div>
    </section>
  );
}
