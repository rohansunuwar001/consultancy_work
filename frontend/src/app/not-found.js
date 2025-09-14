import Link from "next/link";

function NotFound() {
  return (
    <main className="mt-4 flex min-h-svh flex-col items-center justify-center space-y-6 text-center">
      <h1 className="text-3xl font-semibold">
        This page could not be found :(
      </h1>
      <Link href="/" className="inline-block">
        Go back home &rarr;
      </Link>
    </main>
  );
}

export default NotFound;
