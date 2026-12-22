import { PageLink } from "@/components/ui/PageLink";
import { Photo } from "@/components/ui/Photo";
import { research } from "@/content/home";

export function Research() {
  return (
    <section id="research" className="bg-mist pb-[clamp(4.5rem,10vw,10rem)]">
      <Photo photo={research.image} sizes="100vw" className="aspect-4/3 md:aspect-21/9 lg:mr-[16vw]" />
      <div className="wrap mt-12 grid gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="title">{research.title}</h2>
          <p className="lead mt-6 max-w-xl text-muted">{research.text}</p>
        </div>
        <Photo
          photo={research.detail}
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="cut hidden aspect-square lg:col-span-4 lg:col-start-9 lg:-mt-48 lg:block"
        />
        <dl className="grid gap-8 md:grid-cols-3 lg:col-span-12 lg:mt-4">
          {research.topics.map((topic) => (
            <div key={topic.name}>
              <dt className="subhead">{topic.name}</dt>
              <dd className="mt-2 max-w-sm text-muted">{topic.text}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 text-muted lg:col-span-12">
          <p>{research.note}</p>
          <PageLink page="research">Research and development</PageLink>
        </div>
      </div>
    </section>
  );
}
