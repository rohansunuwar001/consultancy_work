"use client";

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6">
      <h1>Something went wrong!</h1>
      <p className="text-lg">{error.message}</p>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
