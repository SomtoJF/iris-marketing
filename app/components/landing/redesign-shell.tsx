import { useEffect, useState } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/utils";
import { IrisMark } from "./redesign-ui";

export const APP_URL = "https://app.applywithiris.com";
export const CHROME_URL = "https://chromewebstore.google.com/detail/iris/gkafmplebnbdnnbdafgfcnejfmaehhoj?utm_source=marketing";

const sections = [
  { label: "How it works", href: "/#how" },
  { label: "Pricing", href: "/pricing" },
  { label: "Questions", href: "/#faq" },
  { label: "Demo", href: "/demo" },
];

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const link = "ts-sm rounded-[8px] px-2.5 py-1.5 text-grey-500 transition-colors hover:text-grey-900";
  return (
    <header className={cn("sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200", scrolled ? "border-grey-50 bg-white/85 backdrop-blur" : "border-transparent")}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-5 sm:px-8">
        <Link to="/" aria-label="Iris home"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
          {sections.map(({ label, href }) => <Link key={href} to={href} className={link}>{label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={`${APP_URL}/login`} className={link}>Log in</a>
          <a href={`${APP_URL}/signup`} className="ts-sm inline-flex h-8 items-center rounded-[10px] bg-grey-900 px-3 text-white hover:bg-black">Start free</a>
        </div>
      </div>
    </header>
  );
}

function Wordmark() {
  return (
    <span className="flex items-center gap-1.5">
      <IrisMark />
      <span className="font-[family-name:var(--font-title)] text-[18px] font-bold leading-5 tracking-[-0.01em] text-grey-900">iris</span>
    </span>
  );
}

export function LandingFooter() {
  return (
    <footer className="mt-32 overflow-hidden border-t border-grey-100 bg-grey-25">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pt-14 sm:grid-cols-3 sm:px-8">
        <div>
          <Link to="/" className="inline-block"><Wordmark /></Link>
          <p className="ts-sm mt-3 max-w-[260px] font-normal text-grey-500">Automated job applications that only send what you’d send yourself.</p>
        </div>
        <nav aria-label="Product" className="ts-sm grid content-start gap-2 text-grey-500">
          {sections.map(({ label, href }) => <Link key={href} to={href}>{label}</Link>)}
          <a href={CHROME_URL}>Chrome extension</a>
        </nav>
        <nav aria-label="Company" className="ts-sm grid content-start gap-2 text-grey-500">
          <a href={`${APP_URL}/feedback`}>Feedback</a>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
      </div>
      <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8">
        <p className="ts-xs text-grey-400">© 2026 Iris</p>
        <div aria-hidden className="-mb-[0.22em] mt-6 flex select-none items-end gap-[0.06em] font-[family-name:var(--font-title)] text-[clamp(120px,26vw,360px)] font-bold leading-[0.8] tracking-[-0.05em] text-grey-50 [text-shadow:0_1px_0_white,0_-1px_0_rgba(0,0,0,0.06)]">
          <IrisMark className="mb-[0.06em] size-[0.72em] !text-grey-50 drop-shadow-[0_1px_0_white]" />iris
        </div>
      </div>
    </footer>
  );
}
