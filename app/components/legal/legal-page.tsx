import { Children, isValidElement, type ReactNode } from "react";
import { LandingFooter, LandingNav } from "~/components/landing/redesign-shell";

function sectionId(title: string) {
  return `section-${title.match(/^\d+/)?.[0] ?? title.toLowerCase().replace(/\W+/g, "-")}`;
}

export function LegalPage({ title, lastUpdated, children }: { title: string; lastUpdated: string; children: ReactNode }) {
  const sections = Children.toArray(children).flatMap((child) =>
    isValidElement<{ title: string }>(child) && typeof child.props.title === "string"
      ? [{ title: child.props.title, id: sectionId(child.props.title) }]
      : [],
  );

  return (
    <div className="v2 min-h-svh bg-white">
      <LandingNav />
      <main id="top">
        <header className="border-b border-grey-100 bg-purple-50/40">
          <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20">
            <h1 className="text-[clamp(2.5rem,7vw,4rem)] leading-tight font-semibold tracking-[-0.04em]">{title}</h1>
            <p className="ts-sm mt-4 text-grey-600">Last updated {lastUpdated}</p>
          </div>
        </header>
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pt-10 sm:px-8 md:grid-cols-[minmax(180px,1fr)_3fr] md:gap-12">
          <aside>
            <nav aria-label={`${title} sections`} className="rounded-[16px] border border-grey-100 bg-grey-25 p-4 md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto">
              <p className="ts-sm-bold mb-2">On this page</p>
              <ul className="grid gap-1 sm:grid-cols-2 md:grid-cols-1">
                {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`} className="ts-xs block rounded-lg px-2 py-2 text-grey-700 hover:bg-purple-50 hover:text-purple-700">{title}</a></li>)}
              </ul>
            </nav>
          </aside>
          <div className="min-w-0 max-w-[720px]">
            {children}
            <a href="#top" className="ts-sm mt-8 inline-block text-purple-700 underline underline-offset-4">Back to top ↑</a>
          </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section id={sectionId(title)} className="border-b border-grey-100 py-7 first:pt-0 last:border-0">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">{title}</h2>
      <div className="space-y-4 text-[15px] leading-7 text-grey-700 [&_a]:break-words [&_a]:text-purple-700 [&_a]:underline [&_a]:underline-offset-4">{children}</div>
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-purple-600">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}
