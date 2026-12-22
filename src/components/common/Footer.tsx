import { PageLink } from "@/components/ui/PageLink";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";
import { Logo } from "./Logo";

const products = navigation.find((item) => item.label === "Products")?.children ?? [];
const whiteLogo = { "--logo-ink": "#fff", "--logo-teal": "#fff", "--logo-rule": "#fff" } as React.CSSProperties;

const linkClass = "inline-block py-1.5 text-deep-muted transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="on-dark bg-foot text-white">
      <div className="wrap grid gap-x-8 gap-y-12 pb-12 pt-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4" style={whiteLogo}>
          <Logo className="h-12 w-auto" />
          <p className="mt-6 max-w-xs text-deep-muted">{site.description}</p>
        </div>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="font-semibold">Company</h2>
          <ul className="mt-3">
            {navigation
              .filter((item) => item.label !== "Products")
              .map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <nav aria-label="Products" className="lg:col-span-3">
          <h2 className="font-semibold">Products</h2>
          <ul className="mt-3">
            {products.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-semibold">Contact</h2>
          <address className="mt-3 space-y-3 not-italic text-deep-muted">
            <p>{site.address || "[Address to confirm]"}</p>
            <p>{site.phone ? <a href={`tel:${site.phone}`} className={linkClass}>{site.phone}</a> : "[Telephone to confirm]"}</p>
            <p>{site.email ? <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a> : "[Email to confirm]"}</p>
          </address>
          <ul className="mt-5 flex gap-5 text-deep-muted">
            {site.social.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                ) : (
                  `[${s.label}]`
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap pr-20 md:pr-24">
        <div className="flex flex-col gap-3 border-t border-deep-rule py-8 text-[0.9375rem] text-deep-muted md:flex-row md:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <PageLink page="privacy">Privacy policy</PageLink>
            <PageLink page="terms">Terms and conditions</PageLink>
          </div>
        </div>
        {site.draft && (
          <p className="pb-8 text-[0.9375rem] text-deep-muted">
            Review draft. Facts marked &ldquo;Sample data&rdquo;, the contact details and text in [brackets] are waiting for the company. The film and
            photographs are stand-ins that do not show company facilities.
          </p>
        )}
      </div>
    </footer>
  );
}
