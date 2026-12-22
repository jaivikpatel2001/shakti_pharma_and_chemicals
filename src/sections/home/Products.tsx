"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { PageLink } from "@/components/ui/PageLink";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { mailto } from "@/config/site";
import { products } from "@/content/home";

const { items } = products;

export function Products() {
  // Rows open independently. Closing one automatically would move the row the visitor just tapped or linked to.
  const [open, setOpen] = useState([items[0].id]);
  // The photograph follows the last row opened.
  const [shown, setShown] = useState(items[0].id);

  const show = (id: string) => {
    setOpen((ids) => [...ids, id]);
    setShown(id);
  };

  // Menu links such as /#solvents open their row.
  useEffect(() => {
    const openFromHash = () => {
      const id = location.hash.slice(1);
      if (items.some((item) => item.id === id)) show(id);
    };
    openFromHash();
    addEventListener("hashchange", openFromHash);
    return () => removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section id="products" className="section bg-mist">
      <div className="wrap">
        <h2 className="title">{products.title}</h2>
        <div className="mt-10 grid gap-x-16 lg:mt-16 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {items.map((item) => {
              const isOpen = open.includes(item.id);
              return (
                <li key={item.id} id={item.id} className="border-t border-rule last:border-b">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => (isOpen ? setOpen(open.filter((id) => id !== item.id)) : show(item.id))}
                      className={`flex w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.022em] transition-colors hover:text-action lg:py-6 ${
                        isOpen ? "text-action" : ""
                      }`}
                    >
                      {item.name}
                      <Plus className={`size-6 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden />
                    </button>
                  </h3>
                  <div
                    id={`${item.id}-panel`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="max-w-xl pb-8">
                        <Photo photo={item.image} sizes="(min-width: 1024px) 1px, 100vw" className="cut mb-6 aspect-3/2 lg:hidden" />
                        <p className="lead">{item.headline}</p>
                        <p className="mt-2 text-muted">{item.text}</p>
                        <p className="mt-4 font-medium">{item.examples.join(", ")}</p>
                        <a href={mailto(`Enquiry: ${item.name}`)} className="link mt-5 inline-block py-1 font-semibold text-action">
                          Ask about {item.id === "apis" ? "APIs" : item.name.toLowerCase()}
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="cut sticky top-24 aspect-4/5 max-h-[80vh] w-full overflow-hidden bg-land">
              {items.map((item) => (
                <div
                  key={item.id}
                  aria-hidden={shown !== item.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${shown === item.id ? "opacity-100" : "opacity-0"}`}
                >
                  <Photo photo={item.image} sizes="(min-width: 1024px) 40vw, 1px" className="h-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-10 text-muted">
          <PageLink page="products">Full product list</PageLink>
        </p>
        {items.some((item) => item.sample) && <SampleNote className="mt-2 text-muted" />}
      </div>
    </section>
  );
}
