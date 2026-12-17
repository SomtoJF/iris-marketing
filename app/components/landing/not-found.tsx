import { Link } from "react-router";
import { APP_URL, LandingFooter, LandingNav } from "./redesign-shell";

export function NotFound() {
  return (
    <div className="v2 min-h-svh bg-white">
      <title>Page not found | Iris</title>
      <LandingNav />
      <main className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="ts-md mt-4 text-grey-600">The page may have moved or been removed.</p>
        <div className="ts-sm mt-6 flex gap-4">
          <Link to="/" className="rounded-lg bg-grey-900 px-4 py-2 text-white">Back to Iris</Link>
          <a href={APP_URL} className="rounded-lg border border-grey-100 px-4 py-2">Go to the app</a>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
