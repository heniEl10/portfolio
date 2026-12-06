import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight">This page doesn&apos;t reconcile.</h1>
      <Link href="/" className="mt-8 inline-block text-accent hover:underline">
        Back to the homepage
      </Link>
    </div>
  );
}
