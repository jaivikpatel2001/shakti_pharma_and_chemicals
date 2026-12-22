import { PageLink } from "@/components/ui/PageLink";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { introduction } from "@/content/home";

export function Introduction() {
  return (
    <section id="about" className="section wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <h2 className="title max-w-[14ch]">{introduction.title}</h2>
        <div className="mt-8 max-w-lg space-y-6 text-muted lg:ml-[25%] lg:mt-14">
          <p className="lead text-ink">{introduction.body}</p>
          <p>
            <PageLink page="about">About the company</PageLink>
          </p>
          {introduction.sample && <SampleNote />}
        </div>
      </div>
      <Photo
        photo={introduction.image}
        sizes="(min-width: 1024px) 30vw, 100vw"
        className="cut aspect-4/3 lg:col-span-4 lg:mt-40 lg:aspect-3/4"
      />
    </section>
  );
}
