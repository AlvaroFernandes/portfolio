import Link from "next/link";

export const metadata = {
  title: "Page not found | Alvaro Augusto Fernandes",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-red-800 dark:text-red-400">
        404
      </p>
      <h1 className="mt-2 text-4xl font-bold">Page not found</h1>
      <p className="mt-4 max-w-md text-gray-700 dark:text-white/75">
        That page doesn&apos;t exist or has moved. Everything lives on the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-red-500 px-6 py-3 font-medium text-white transition hover:bg-red-700 dark:bg-red-800 dark:hover:bg-red-950"
        >
          Go to the home page
        </Link>
        <Link
          href="/#projects"
          className="rounded-full bg-gray-200 px-6 py-3 font-medium text-gray-800 transition hover:bg-gray-300 dark:bg-white dark:text-black"
        >
          See projects
        </Link>
      </div>
    </main>
  );
}
