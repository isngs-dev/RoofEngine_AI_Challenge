import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center justify-items-start">
      <h1 className="title text-navy">There&apos;s no page here.</h1>
      <p className="mt-4 text-quiet">The 30-Second Challenge is on the home page.</p>
      <Link href="/" className="btn mt-8">Take the 30-Second Challenge</Link>
    </main>
  );
}
