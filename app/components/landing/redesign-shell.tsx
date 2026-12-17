import { Link } from "react-router";

export const APP_URL = "https://app.applywithiris.com";
export const CHROME_URL = "https://chromewebstore.google.com/detail/iris/gkafmplebnbdnnbdafgfcnejfmaehhoj?utm_source=marketing";

const sections = [
  { label: "How it works", href: "/#how" },
  { label: "Pricing", href: "/pricing" },
  { label: "Questions", href: "/#faq" },
  { label: "Demo", href: "/demo" },
];

export function LandingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-grey-50 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-5 sm:px-8">
        <Link to="/" aria-label="Iris home"><img src="/logo-transparent.png" width="62" height="24" alt="Iris" className="h-6 w-auto" /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {sections.map(({ label, href }) => <Link key={href} to={href} className="ts-sm rounded-lg px-3 py-2 text-grey-600 hover:text-grey-900">{label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <a href={`${APP_URL}/login`} className="ts-sm text-grey-600 hover:text-grey-900">Log in</a>
          <a href={`${APP_URL}/signup`} className="ts-sm rounded-[10px] bg-grey-900 px-3 py-2 text-white hover:bg-black">Start free</a>
        </div>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="mt-32 overflow-hidden border-t border-grey-100 bg-grey-25">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pt-14 sm:grid-cols-3 sm:px-8">
        <div>
          <Link to="/"><img src="/logo-transparent.png" width="62" height="24" alt="Iris" className="h-6 w-auto" /></Link>
          <p className="ts-sm mt-3 max-w-64 text-grey-600">Automated job applications that only send what you’d send yourself.</p>
        </div>
        <nav aria-label="Product" className="ts-sm grid content-start gap-2 text-grey-600">
          {sections.map(({ label, href }) => <Link key={href} to={href}>{label}</Link>)}
          <a href={CHROME_URL}>Chrome extension</a>
        </nav>
        <nav aria-label="Company" className="ts-sm grid content-start gap-2 text-grey-600">
          <a href={`${APP_URL}/feedback`}>Feedback</a>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
      </div>
      <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8">
        <p className="ts-xs text-grey-600">© 2026 Iris</p>
        <img src="/logo-transparent.png" alt="" width="416" height="160" className="-mb-6 mt-5 h-auto w-[72%] select-none opacity-[0.06] grayscale sm:-mb-12" />
      </div>
    </footer>
  );
}
