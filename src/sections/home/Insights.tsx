import { PageLink } from "@/components/ui/PageLink";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/config/site";
import { insights } from "@/content/home";

const [lead, ...rest] = insights.items;

export function Insights() {
  return (
    <section id="insights" className="section wrap border-t border-rule">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 className="title">{insights.title}</h2>
        <p className="text-muted">
          <PageLink page="insights">All articles</PageLink>
        </p>
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-12 lg:mt-14 lg:grid-cols-12">
        <article className="lg:col-span-7">
          <Photo photo={insights.image} sizes="(min-width: 1024px) 55vw, 100vw" className="cut aspect-3/2" />
          <h3 className="mt-6 max-w-xl text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
            {lead.title}
          </h3>
          <p className="mt-3 max-w-lg text-muted">{lead.text}</p>
        </article>
        <div className="space-y-10 lg:col-span-4 lg:col-start-9">
          {rest.map((item) => (
            <article key={item.title}>
              <h3 className="subhead">{item.title}</h3>
              <p className="mt-2 text-muted">{item.text}</p>
            </article>
          ))}
          {site.draft && <p className="text-muted">[Suggested topics. No articles have been written yet.]</p>}
        </div>
      </div>
    </section>
  );
}
