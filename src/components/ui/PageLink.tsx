import Link from "next/link";
import type { ReactNode } from "react";
import { pages } from "@/config/navigation";
import { site } from "@/config/site";

/** Link to a planned page. Until that page exists it is plain text, and it disappears once the site leaves draft. */
export function PageLink({ page, children }: { page: keyof typeof pages; children: ReactNode }) {
  const href = pages[page];
  if (href) return <Link href={href} className="link font-semibold">{children}</Link>;
  if (!site.draft) return null;
  return (
    <span>
      <span className="font-semibold">{children}</span> (page follows)
    </span>
  );
}
