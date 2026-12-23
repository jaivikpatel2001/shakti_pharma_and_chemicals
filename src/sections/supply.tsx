import { Photo } from "@/components/ui/Photo";
import { order, papers, storage } from "@/content/supply";

export function Order() {
  return (
    <section className="section wrap">
      <h2 className="title">{order.title}</h2>
      <table className="mt-12 w-full text-left max-md:block lg:mt-16">
        <thead className="max-md:sr-only">
          <tr className="align-bottom">
            <th scope="col" className="w-1/4 pb-4 font-normal text-muted">Stage</th>
            {order.sides.map((side) => (
              <th key={side} scope="col" className="statement w-3/8 pb-4 pr-8">{side}</th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {order.stages.map((stage) => (
            <tr key={stage.name} className="border-t border-rule align-baseline max-md:block max-md:py-6">
              <th scope="row" className="subhead max-md:block md:py-6 md:pr-8">{stage.name}</th>
              {[stage.you, stage.we].map((text, i) => (
                <td key={order.sides[i]} className={`max-md:mt-2 max-md:block md:py-6 md:pr-8 ${i ? "" : "text-muted"}`}>
                  <span className="font-semibold md:hidden" aria-hidden>{order.sides[i]}: </span>
                  {text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-8 text-muted">{order.note}</p>
    </section>
  );
}

export function Storage() {
  const [drums, sacks] = storage.images;
  return (
    <section className="bg-mist">
      <div className="wrap section grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="title max-w-[12ch]">{storage.title}</h2>
          <p className="lead mt-5 max-w-md text-muted">{storage.text}</p>
          <Photo photo={drums} sizes="(min-width: 1024px) 56vw, 100vw" className="mt-12 aspect-3/2" />
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Photo photo={sacks} sizes="(min-width: 1024px) 32vw, 100vw" className="aspect-3/2 lg:aspect-square" />
          <dl className="mt-10 space-y-6">
            {storage.items.map((item) => (
              <div key={item.name}>
                <dt className="subhead">{item.name}</dt>
                <dd className="mt-1 text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-muted lg:col-span-12">{storage.note}</p>
      </div>
    </section>
  );
}

export function Papers() {
  return (
    <section className="section wrap">
      <h2 className="title max-w-[14ch]">{papers.title}</h2>
      <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-12">
        {papers.routes.map((route, i) => (
          <div key={route.name} className={i ? "lg:col-span-7" : "lg:col-span-5"}>
            <h3 className="statement text-action">{route.name}</h3>
            <ul className={`lead mt-5 ${i ? "sm:columns-2 sm:gap-10" : ""}`}>
              {route.items.map((item) => (
                <li key={item} className="break-inside-avoid border-t border-rule py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="lead mt-12 max-w-2xl lg:mt-16">{papers.text}</p>
      <p className="mt-5 text-muted">{papers.note}</p>
    </section>
  );
}
