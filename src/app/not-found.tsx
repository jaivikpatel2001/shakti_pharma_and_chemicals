import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-20">
      <h1 className="title">This page does not exist.</h1>
      <p className="lead max-w-xl text-muted">The address may have changed, or the page may not be published yet.</p>
      <Link href="/" className="btn btn-primary">
        Go to the homepage
      </Link>
    </section>
  );
}
