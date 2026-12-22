import { ArrowRight } from "lucide-react";
import { mailto } from "@/config/site";
import { finalCta } from "@/content/home";

const [quote, ...others] = finalCta.routes;

export function FinalCta() {
  return (
    <section id="contact" className="on-dark bg-deep text-on-deep">
      <div className="wrap section">
        <h2 className="display max-w-[12ch]">{finalCta.title}</h2>
        <div className="mt-14 grid gap-x-16 gap-y-6 lg:mt-24 lg:grid-cols-12">
          <a
            href={mailto(quote.subject)}
            className="cut group flex min-h-64 flex-col justify-between gap-12 bg-brand-teal p-7 text-[#0c2843] transition-colors duration-300 hover:bg-deep-action lg:col-span-7 lg:min-h-80 lg:p-10"
          >
            <ArrowRight className="size-9 transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
            <span>
              <span className="title block">{quote.name}</span>
              <span className="lead mt-3 block max-w-md font-medium">{quote.text}</span>
            </span>
          </a>
          <ul className="flex flex-col justify-end lg:col-span-5">
            {others.map((route) => (
              <li key={route.name} className="border-t border-deep-rule">
                <a href={mailto(route.subject)} className="group flex items-start justify-between gap-6 py-7">
                  <span>
                    <span className="subhead block transition-colors group-hover:text-deep-action">{route.name}</span>
                    <span className="mt-1.5 block text-deep-muted">{route.text}</span>
                  </span>
                  <ArrowRight
                    className="mt-1 size-6 shrink-0 transition duration-300 group-hover:translate-x-1 group-hover:text-deep-action"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
