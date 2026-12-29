"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap grid min-h-dvh content-center justify-items-start">
      <h1 className="title text-navy">This page didn&apos;t load properly.</h1>
      <p className="mt-4 text-quiet">Nothing you did caused this. Reload it and you can pick up where you left off.</p>
      <button type="button" onClick={reset} className="btn mt-8">Reload the page</button>
    </main>
  );
}
