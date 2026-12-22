import { CountUp } from "@/components/animations/CountUp";
import { SampleNote } from "@/components/ui/SampleNote";
import { figures } from "@/content/home";

export function Figures() {
  return (
    <section id="figures" className="on-dark bg-deep pb-[clamp(4.5rem,9vw,9rem)] text-on-deep">
      <div className="wrap">
        <h2 className="sr-only">The company at a glance</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-deep-rule pt-10 lg:grid-cols-5">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="max-w-[11rem] text-deep-muted">{figure.label}</dt>
              <dd className="text-[clamp(3.25rem,2rem+4.4vw,6.5rem)] font-medium leading-none tracking-[-0.04em]">
                <CountUp value={figure.value} />
              </dd>
            </div>
          ))}
        </dl>
        {figures.some((figure) => figure.sample) && <SampleNote className="mt-10 text-deep-muted" />}
      </div>
    </section>
  );
}
