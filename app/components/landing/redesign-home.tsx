import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router";
import * as I from "./redesign-icons";
import { cn } from "~/lib/utils";
import { DemoScreen, demoViews } from "./redesign-demo";
import { Confidence, Detail, Logo, Pill, Rise, useLoop, APP_STATUS, MAIL } from "./redesign-ui";
import { ProductShot } from "./redesign-product-shot";
import { APP_URL, CHROME_URL, LandingFooter, LandingNav } from "./redesign-shell";

// ---------- Small pieces

/** The company's logo. Sample companies are real ones (the demo account's), with logos shipped in /logos. */
function Mono({ name, size = 32 }: { name: string; size?: 20 | 24 | 32 }) {
  return <Logo name={name} size={size} />;
}

const BTN = "ts-sm inline-flex h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] px-3.5 transition-[background-color,transform] duration-150 active:scale-[0.98] [&_svg]:size-4";
const DARK = cn(BTN, "bg-grey-900 text-white hover:bg-black");
const OUTLINE = cn(BTN, "border border-grey-100 bg-white text-grey-900 hover:bg-grey-25 [&_svg]:text-grey-500");

/** Section opener, left-aligned like the app's page titles. */
function Head({ title, lead, link }: { title: ReactNode; lead?: ReactNode; link?: ReactNode }) {
  return (
    <Rise className="mb-10 max-w-[620px]">
      <h2 className="text-balance font-[family-name:var(--font-title)] text-[36px] font-semibold leading-[42px] tracking-[-0.03em] text-grey-900 max-sm:text-[28px] max-sm:leading-[34px]">{title}</h2>
      {lead && <p className="ts-md mt-3 text-pretty font-normal tracking-[-0.01em] text-grey-500">{lead}</p>}
      {link && <div className="mt-4">{link}</div>}
    </Rise>
  );
}
const More = ({ to, children }: { to: string; children: ReactNode }) =>
  <Link to={to} className="ts-sm group inline-flex items-center gap-1 text-grey-900">{children}<I.ArrowRight className="size-4 text-grey-400 transition-transform group-hover:translate-x-0.5" /></Link>;

/** White card on the grey-25 stage, the same r16 Grey/100 card the app uses for stat blocks. */
const Card = ({ className, children }: { className?: string; children: ReactNode }) =>
  <div className={cn("rounded-[16px] border border-grey-100 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]", className)}>{children}</div>;
const CardHead = ({ icon, children, right }: { icon: ReactNode; children: ReactNode; right?: ReactNode }) =>
  <div className="ts-sm flex items-center gap-2 px-3 pt-3 text-grey-900 [&_svg]:size-4 [&_svg]:text-grey-400">{icon}<span className="flex-1">{children}</span>{right}</div>;

function Announcement() {
  return (
    <a href="/#how" className="ts-xs group flex h-9 items-center justify-center gap-1.5 bg-purple-50 text-purple-600">
      <I.Sparkles className="size-3.5 text-purple-400" />
      See how Iris finds and tracks applications
      <I.ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

// ---------- Hero: soft purple light behind a left-aligned headline

function Light() {
  const reduce = useReducedMotion();
  const beams = [
    { left: "52%", w: 90, c: "var(--color-purple-200)", o: 0.7, d: 0 },
    { left: "62%", w: 160, c: "var(--color-purple-300)", o: 0.45, d: 1.2 },
    { left: "74%", w: 70, c: "var(--color-purple-100)", o: 0.9, d: 0.6 },
    { left: "83%", w: 120, c: "var(--color-purple-400)", o: 0.25, d: 1.8 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent)]">
      {beams.map((b, i) => (
        <motion.span key={i} className="absolute -top-40 h-[900px] rounded-full blur-[48px]"
          style={{ left: b.left, width: b.w, background: `linear-gradient(to bottom, transparent, ${b.c} 35%, transparent 85%)`, rotate: 28 }}
          initial={{ opacity: 0 }} animate={reduce ? { opacity: b.o } : { opacity: [b.o * 0.7, b.o, b.o * 0.7] }}
          transition={reduce ? { duration: 0.6 } : { duration: 7, repeat: Infinity, ease: "easeInOut", delay: b.d }} />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative">
      <Light />
      <div className="relative mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 max-sm:pt-14">
        <motion.div initial={false} animate={{ y: [8, 0] }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="max-w-[760px]">
          <Pill tone="purple" icon={<I.Autopilot />}>Autopilot for job applications</Pill>
          <h1 className="mt-5 text-balance font-[family-name:var(--font-title)] text-[56px] font-semibold leading-[60px] tracking-[-0.04em] text-grey-900 max-sm:text-[38px] max-sm:leading-[42px]">
            Apply to more jobs. Spend less of your life doing it.
          </h1>
          <p className="ts-md mt-4 max-w-[520px] text-pretty font-normal tracking-[-0.01em] text-grey-500">
            Tell Iris what you're looking for once. It finds matches every morning, applies to the ones you approve, and reads every reply.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <a href={`${APP_URL}/signup`} className={DARK}>Start free<I.ArrowRight /></a>
            <Link to="/demo" className={OUTLINE}>Try the demo</Link>
          </div>
          <p className="ts-xs mt-3 text-grey-400">All current features are free. No card needed.</p>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- How it works: what you give Iris → what it does → what you get back

const REPLIES = [
  { company: "Stripe", subject: "Next step: chat with our design manager", kind: "interview" as const },
  { company: "Paystack", subject: "Your offer from Paystack", kind: "offer" as const },
  { company: "GitHub", subject: "Quick question about your application", kind: "reply" as const },
];

const RUN: { title: string; company: string; state: "applied" | "processing" | "blocked" | "queued" }[] = [
  { title: "Product Designer", company: "Raycast", state: "applied" },
  { title: "Product Designer, Payments", company: "Wise", state: "applied" },
  { title: "Senior UX Designer", company: "Moniepoint", state: "processing" },
  { title: "Product Designer", company: "Mercury", state: "blocked" },
  { title: "Brand & Product Designer", company: "Arc", state: "queued" },
];
const Tag = ({ children }: { children: ReactNode }) => <span className="ts-xs inline-flex h-6 items-center rounded-[8px] border border-grey-100 bg-white px-2 text-grey-700">{children}</span>;

/** Where each row is after `k` beats: done rows applied (Mercury needs you), the next one applying, the rest queued. */
const runState = (i: number, k: number): (typeof RUN)[number]["state"] => (i < k ? (RUN[i].state === "blocked" ? "blocked" : "applied") : i === k ? "processing" : "queued");

function How() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [k, setK] = useState(2);
  const [mail, setMail] = useState(0);
  useLoop(() => { setK((x) => (x >= RUN.length + 1 ? 0 : x + 1)); if (k % 2 === 0) setMail((x) => x + 1); }, 1600, inView && !reduce);
  const done = Math.min(k, RUN.length);
  // newest on top: each beat one reply slides in and the oldest drops off
  const inboxRows = [mail + 2, mail + 1, mail].map((n) => ({ n, ...REPLIES[n % REPLIES.length] }));
  return (
    <section id="how" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-36 sm:px-8">
      <span id="process" className="block" />
      <Head title="Applications done while you're doing something else."
        lead="Set your search once. Every morning Iris finds roles that fit, applies to the ones you approve, and keeps a receipt for each."
        link={<More to="/demo">See it with sample data</More>} />
      <Rise>
        <div ref={box} className="relative grid items-center gap-6 overflow-hidden rounded-[24px] bg-grey-25 p-6 ring-1 ring-grey-50 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-10 lg:p-10">
          {/* dashed connectors */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full text-grey-300 max-lg:hidden" preserveAspectRatio="none" viewBox="0 0 100 100">
            {/* the dashes drift left to right, so the diagram reads as things flowing through Iris */}
            {[...[22, 50, 78].map((y) => `M30.8 ${y} C 33 ${y}, 32.5 50, 34.8 50`), ...[30, 70].map((y) => `M66.2 50 C 68 50, 67.5 ${y}, 69.8 ${y}`)].map((d) => (
              <motion.path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" vectorEffect="non-scaling-stroke"
                animate={inView && !reduce ? { strokeDashoffset: [0, -14] } : undefined} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }} />
            ))}
          </svg>

          <div className="relative flex flex-col gap-3">
            <Card><CardHead icon={<I.Document3 />}>Your resume</CardHead><div className="flex flex-wrap gap-1.5 p-3"><Tag>Ada Okafor, Product Designer.pdf</Tag></div></Card>
            <Card><CardHead icon={<I.Autopilot />}>What you're looking for</CardHead><div className="flex flex-wrap gap-1.5 p-3">{["Product Designer", "Remote", "London, UK", "Lagos, Nigeria", "$90k+"].map((t) => <Tag key={t}>{t}</Tag>)}</div></Card>
            <Card><CardHead icon={<I.Book />} right={<span className="ts-xs text-grey-400">11 saved</span>}>Answer bank</CardHead><div className="ts-sm p-3 text-grey-500">"Do you require visa sponsorship?" <span className="text-grey-900">Yes for the UK and US</span></div></Card>
          </div>

          <Card className="relative">
            <CardHead icon={<I.Sparkles className="!text-purple-400" />} right={<span className="ts-xs tabular-nums text-grey-400">{done} of {RUN.length}</span>}>Applying to this morning's matches</CardHead>
            <div className="mx-3 mt-3 h-1.5 overflow-hidden rounded-full bg-grey-50"><motion.div className="h-full rounded-full bg-purple-400" initial={{ width: "0%" }} animate={{ width: `${(done / RUN.length) * 100}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} /></div>
            <ul className="mt-2 px-1.5 pb-1.5">
              {RUN.map((r, i) => {
                const st = runState(i, k), s = APP_STATUS[st];
                return (
                  <li key={r.company} className={cn("flex h-11 items-center gap-2.5 rounded-[10px] px-1.5 transition-colors duration-300", st === "processing" && "bg-grey-25")}>
                    <Mono name={r.company} size={24} />
                    <span className="min-w-0 flex-1"><span className="ts-sm block truncate text-grey-900">{r.title}</span></span>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={st} initial={{ opacity: 0, scale: 0.9, y: 4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -4 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
                        <Pill tone={s.tone} icon={s.icon}>{s.label}</Pill>
                      </motion.span>
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Card>

          <div className="relative flex flex-col gap-3">
            <Card>
              <CardHead icon={<I.Document2 />} right={<span className="ts-xs text-grey-400">Raycast</span>}>A receipt for every application</CardHead>
              <div className="flex flex-col gap-2 p-3">
                {[["Resume", "Product Designer.pdf"], ["Cover letter", "Written for this role"], ["Answers", "12 questions"]].map(([k, v]) => (
                  <div key={k} className="ts-sm flex justify-between gap-3"><span className="text-grey-500">{k}</span><span className="truncate text-grey-900">{v}</span></div>
                ))}
              </div>
            </Card>
            <Card>
              <CardHead icon={<I.Inbox />}>Replies, sorted</CardHead>
              <ul className="flex flex-col gap-2 p-3">
                <AnimatePresence initial={false} mode="popLayout">
                  {inboxRows.map((r) => (
                    <motion.li layout key={r.n} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center gap-2"><Mono name={r.company} size={20} /><span className="ts-sm flex-1 text-grey-900">{r.company}</span><Pill tone={MAIL[r.kind].tone} icon={MAIL[r.kind].icon}>{MAIL[r.kind].label}</Pill></motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </Card>
          </div>
        </div>
      </Rise>
    </section>
  );
}

// ---------- Built for real-world applying: four cards, each a real piece of the product (after sendr.ai)

const LOGOS = ["stripe.com.png", "linear.app.png", "figma.com.png", "notion.so.png", "gmail.svg", "monzo.com.png", "vercel.com.png", "spotify.com.png", "wise.com.png", "google-calendar.svg",
  "revolut.com.png", "airbnb.com.png", "duolingo.com.png", "github.com.png", "outlook.svg", "canva.com.png", "paystack.com.png", "flutterwave.com.png", "kuda.com.png", "google-meet.svg",
  "raycast.com.png", "mercury.com.png", "arc.net.png", "moniepoint.com.png", "zoom.svg", "andela.com.png", "chippercash.com.png", "microsoft-teams.svg", "chrome.svg"];

/** Rows of logo tiles drifting sideways, alternating direction. */
function LogoDrift() {
  const reduce = useReducedMotion();
  const rows = [0, 1, 2].map((r) => LOGOS.filter((_, i) => i % 3 === r));
  return (
    <div className="flex h-full flex-col justify-center gap-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      {rows.map((row, r) => (
        <motion.div key={r} className="flex w-max gap-3" animate={reduce ? undefined : { x: r % 2 ? ["-50%", "0%"] : ["0%", "-50%"] }} transition={{ duration: 40 + r * 6, repeat: Infinity, ease: "linear" }}>
          {[...row, ...row].map((f, i) => (
            <span key={i} className="grid size-[60px] shrink-0 place-items-center rounded-[16px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)]">
              <img src={`/logos/${f}`} alt="" className="size-8 rounded-[8px] object-contain" draggable={false} />
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/** Autopilot as a sequence, like sendr's sequencer: each step lights up in turn. */
function AutopilotFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  useLoop(() => setK((x) => (x + 1) % 4), 1400, seen && !reduce);
  const steps: [ReactNode, string, ReactNode][] = [
    [<Logo name="Raycast" size={20} />, "New match found", <span className="ts-xs text-grey-500">Product Designer at Raycast</span>],
    [<I.Autopilot className="size-4 text-grey-500" />, "Fits your rules", <span className="w-[120px]"><Confidence fit={94} /></span>],
    [<I.Document3 className="size-4 text-grey-500" />, "Applies with your resume", <span className="ts-xs text-grey-500">Product Designer.pdf · cover letter</span>],
    [<I.Inbox className="size-4 text-grey-500" />, "Watches for the reply", <span className="ts-xs text-grey-500">Reads your inbox, read-only</span>],
  ];
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center">
      {steps.map(([icon, t, sub], i) => (
        <div key={t} className="flex flex-col items-center">
          {i > 0 && <span className="h-4 border-l border-dashed border-grey-200" />}
          <div className={cn("flex w-[260px] flex-col items-center gap-1 rounded-[12px] border bg-white px-3 py-2 text-center transition-[border-color,box-shadow] duration-300",
            k === i ? "border-purple-300 shadow-[0_0_0_3px_var(--color-purple-50)]" : "border-grey-100")}>
            <span className="ts-sm flex items-center gap-1.5 text-grey-900">{icon}{t}</span>{sub}
          </div>
        </div>
      ))}
    </div>
  );
}

function EngineCard({ visual, title, body, to, className }: { visual: ReactNode; title: string; body: string; to: string; className?: string }) {
  return (
    // The whole card is the link, through the footer link's ::after, so the product inside can hold its own links.
    <div className={cn("group relative flex flex-col overflow-hidden rounded-[16px] border border-grey-100 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)]", className)}>
      <div className="relative h-[340px] overflow-hidden bg-grey-25">{visual}</div>
      <div className="flex items-end justify-between gap-4 border-t border-grey-50 p-4">
        <div><Link to={`/demo?to=${to}`} className="ts-sm-bold text-grey-900 after:absolute after:inset-0">{title}</Link><div className="ts-xs mt-0.5 text-grey-500">{body}</div></div>
        <I.ArrowRightUp className="size-4 shrink-0 text-grey-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}

function Engine() {
  return (
    <section id="routes" className="mx-auto max-w-[1200px] px-5 pt-36 sm:px-8">
      <Rise className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <div className="ts-xs uppercase tracking-[0.08em] text-purple-500">Built for real-world applying</div>
          <h2 className="mt-3 text-balance font-[family-name:var(--font-title)] text-[44px] font-semibold leading-[48px] tracking-[-0.035em] text-grey-900 max-sm:text-[30px] max-sm:leading-[36px]">The whole job search, in one place</h2>
        </div>
        <div>
          <p className="ts-md font-normal tracking-[-0.01em] text-grey-500">Everything you need to find roles, apply well and keep track, without a spreadsheet or twelve open tabs.</p>
          <div className="mt-4 flex gap-2"><a href={`${APP_URL}/signup`} className={cn(DARK, "h-8 px-3")}><I.ArrowRightUp />Start free</a><Link to="/demo" className={cn(OUTLINE, "h-8 px-3")}><I.ArrowRightUp />Try the demo</Link></div>
        </div>
      </Rise>
      <div className="grid gap-4 md:grid-cols-2">
        <Rise><EngineCard to="/matches" title="Matches" body="Roles that fit, scored and explained, every morning."
          visual={<div className="absolute inset-x-0 top-0 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"><DemoScreen view="matches" /></div>} /></Rise>
        <Rise delay={0.05}><EngineCard to="/applications" title="Applies wherever the job is" body="Company career pages and the boards they hire through." visual={<LogoDrift />} /></Rise>
        <Rise><EngineCard to="/autopilot" title="Autopilot" body="Hand over as much as you like, with limits you set." visual={<AutopilotFlow />} /></Rise>
        <Rise delay={0.05}><EngineCard to="/schedule" title="Interviews, prepped" body="The job, what you sent, and what they're likely to ask."
          visual={<div className="grid h-full place-items-center p-6">
            <div className="w-full max-w-[360px] rounded-[16px] border border-grey-100 bg-white p-4 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.18)]">
              <div className="flex items-center gap-3"><Logo name="Wise" /><div className="min-w-0"><div className="ts-md-bold truncate text-grey-900">Design lead call</div><div className="ts-sm text-grey-400">Wise · Product Designer</div></div></div>
              <div className="mt-4 flex flex-col gap-2.5">
                <Detail icon={<I.Clock />} label="When"><span className="text-grey-800">Tue, 2:30 PM · 30 min</span></Detail>
                <Detail icon={<I.Video />} label="Where">Google Meet</Detail>
                <Detail icon={<I.Person />} label="With"><span className="text-grey-800">Priya Shah, Design Lead</span></Detail>
                <Detail icon={<I.Bulb />} label="Prep"><span className="text-grey-800">6 likely questions</span></Detail>
              </div>
            </div>
          </div>} /></Rise>
      </div>
    </section>
  );
}

// ---------- Watch it work: pick a part of the app on the left, see it being used on the right (weav's layout)

const WALKTHROUGHS = [
  { view: "inbox", title: "Inbox", copy: "See replies from employers in one place." },
  { view: "schedule", title: "Schedule", copy: "Review sample interviews and see what to prepare." },
  { view: "answers", title: "Answer bank", copy: "See how Iris can reuse answers to application questions." },
] as const;

function Live() {
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const frame = useRef<HTMLElement>(null);
  const seen = useInView(frame, { amount: 0.35 });
  const reduce = useReducedMotion();
  const active = WALKTHROUGHS[open];
  useLoop(() => setOpen((index) => (index + 1) % WALKTHROUGHS.length), 9000, seen && !reduce && !paused);
  return (
    <section ref={frame} className="mx-auto max-w-[1200px] px-5 pt-36 sm:px-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
      <Head title="Watch it work." lead="Explore replies, interviews, and saved answers with sample data." />
      <Rise className="grid overflow-hidden rounded-[24px] border border-grey-100 lg:grid-cols-[0.8fr_1.2fr]">
        <ul className="px-6 py-6 sm:px-10">
          {WALKTHROUGHS.map(({ view, title, copy }, index) => (
            <li key={view} className="border-b border-grey-100 last:border-0">
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(index)} className={cn("w-full py-5 text-left font-[family-name:var(--font-title)] text-[26px] font-medium leading-8 tracking-[-0.03em] transition-colors", open === index ? "text-grey-900" : "text-grey-300 hover:text-grey-600")}>{title}</button>
              {open === index && <div className="pb-6">
                <p className="ts-md mb-4 max-w-[420px] font-normal tracking-[-0.01em] text-grey-500">{copy}</p>
                <Link to={`/demo?to=/${view}`} className={DARK}>Open {title.toLowerCase()}<I.ArrowRight /></Link>
              </div>}
            </li>
          ))}
        </ul>
        <div className="bg-grey-25 p-4 sm:p-8">
          <DemoScreen key={active.view} view={active.view} animate />
        </div>
      </Rise>
    </section>
  );
}

// ---------- Trust: the one dark panel

const TRUST: [ReactNode, string, string][] = [
  [<I.Eye />, "Nothing goes out unseen", "Every application waits for your OK until you choose to hand more over."],
  [<I.Book />, "Asks once, never guesses", "A question it can't answer pauses that application. Your answer is saved and reused."],
  [<I.Shield />, "Volume with limits", "Set your own pace and review the roles you want to apply for."],
  [<I.Lock />, "Read-only email", "Iris can't send, delete or move mail, and keeps only messages from companies you applied to."],
];
function Trust() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-36 sm:px-8">
      <Rise>
        <div className="relative overflow-hidden rounded-[24px] bg-grey-900 px-6 py-12 text-white sm:px-10 sm:py-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-purple-400/25 blur-[90px]" />
          <div className="relative max-w-[560px]">
            <h2 className="font-[family-name:var(--font-title)] text-[36px] font-semibold leading-[42px] tracking-[-0.03em] max-sm:text-[28px] max-sm:leading-[34px]">Safe by default.</h2>
            <p className="ts-md mt-3 font-normal tracking-[-0.01em] text-white/60">Applying a lot only works if every application is one you'd have sent yourself.</p>
          </div>
          <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map(([icon, t, b]) => (
              <div key={t}>
                <span className="grid size-8 place-items-center rounded-[10px] bg-white/10 text-white/80 ring-1 ring-white/10 [&_svg]:size-4">{icon}</span>
                <h3 className="ts-sm-bold mt-4">{t}</h3>
                <p className="ts-sm mt-1 font-normal text-white/55">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Rise>
    </section>
  );
}

const PRICING_PLANS = [
  {
    name: "Free",
    price: "₦0",
    blurb: "Try Iris on a few roles.",
    features: [
      "10 applications a month",
      "Apply by link and job search",
      "Application tracker with receipts",
      "Cover letters",
      "Answer bank",
      "Chrome extension",
    ],
  },
  {
    name: "Pro",
    price: "₦X",
    blurb: "For an active search.",
    features: [
      "300 applications a month",
      "Autopilot: daily matches you approve",
      "Inbox sync for replies",
      "Interviews with prep sheets",
      "Everything in Free",
    ],
  },
  {
    name: "Max",
    price: "₦X",
    blurb: "When you need volume, safely.",
    features: [
      "1,000 applications a month",
      "Auto-send strong matches",
      "A tailored resume for each role",
      "Priority in the apply queue",
      "Everything in Pro",
    ],
  },
];

function PricingCard({ plan }: { plan: (typeof PRICING_PLANS)[number] }) {
  const pro = plan.name === "Pro";
  return (
    <div className={cn("flex flex-col gap-4 rounded-[16px] border p-5", pro ? "border-purple-300 bg-purple-50/40" : "border-grey-100 bg-white")}>
      <div className="flex items-center gap-2">
        <h3 className="ts-md-bold text-grey-900">{plan.name}</h3>
        {pro && <Pill tone="purple">Most picked</Pill>}
      </div>
      <div>
        <span className="ts-title tabular-nums text-grey-900">{plan.price}</span>
        <span className="ts-sm text-grey-400"> / month</span>
      </div>
      <p className="ts-sm text-grey-500">{plan.blurb}</p>
      <ul className="flex flex-col gap-2">
        {plan.features.map((feature) => (
          <li key={feature} className="ts-sm flex gap-2 text-grey-600">
            <I.CheckFill aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-600" />
            {feature}
          </li>
        ))}
      </ul>
      {plan.name === "Free" ? (
        <a href={`${APP_URL}/signup`} className={cn(OUTLINE, "mt-auto w-full")}>Start free</a>
      ) : (
        <button type="button" disabled className={cn(BTN, "mt-auto w-full cursor-not-allowed opacity-60 active:scale-100", pro ? "bg-grey-900 text-white" : "border border-grey-100 bg-white text-grey-900")}>
          Coming soon
        </button>
      )}
    </div>
  );
}

function PricingSection({ id, className }: { id?: string; className?: string }) {
  return (
    <section id={id} className={cn("mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-36 sm:px-8", className)}>
      <Head title="Pricing" lead="All current Iris features are free." />
      <Rise className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {PRICING_PLANS.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
      </Rise>
    </section>
  );
}

// ---------- Questions

const FAQS: [string, string][] = [
  ["Is Iris free?", "Yes. All current features are free. Pro and Max are coming soon."],
  ["Will Iris apply to things I wouldn't?", "Not unless you let it. Every match waits for your approval by default."],
  ["What happens when a form asks something new?", "Iris pauses that one application and asks you. Your answer goes into your answer bank and is reused, so you're never asked twice."],
  ["Does connecting my email let Iris send mail?", "No. Access is read-only, and Iris only keeps emails from companies you applied to. Disconnect any time and it deletes what it read."],
];
function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-[1200px] scroll-mt-20 gap-10 px-5 pt-36 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
      <Head title="Questions" lead={<>The quickest answer is usually the <Link to="/demo" className="text-grey-900 underline decoration-grey-300 underline-offset-4 hover:decoration-grey-900">demo</Link>: it runs on sample data, no sign-up.</>} />
      <Rise>
        <ul className="border-t border-grey-100">
          {FAQS.map(([q, a], i) => (
            <li key={q} className="border-b border-grey-100">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="ts-md flex w-full items-center justify-between gap-6 py-4 text-left text-grey-900">
                {q}<I.Add className={cn("size-5 shrink-0 text-grey-400 transition-transform duration-200", open === i && "rotate-45")} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <p className="ts-sm max-w-[560px] pb-5 font-normal text-grey-500">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </Rise>
    </section>
  );
}

// ---------- Closing call: real company logos on an arc over the headline (after peec.ai)

const ARC: [string, string][] = [["Spotify", "spotify.com.png"], ["Airbnb", "airbnb.com.png"], ["Monzo", "monzo.com.png"], ["Figma", "figma.com.png"], ["Linear", "linear.app.png"], ["Stripe", "stripe.com.png"],
  ["Notion", "notion.so.png"], ["Vercel", "vercel.com.png"], ["Wise", "wise.com.png"], ["Revolut", "revolut.com.png"], ["Duolingo", "duolingo.com.png"], ["GitHub", "github.com.png"], ["Canva", "canva.com.png"]];

function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(6);
  useLoop(() => setLit((x) => (x + (matchMedia("(max-width: 639px)").matches ? 2 - (x % 2) : 1)) % ARC.length), 1800, seen && !reduce);
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-36 sm:px-8">
      <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-grey-25 px-5 pb-20 pt-[260px] text-center ring-1 ring-grey-50 max-sm:pt-[230px]">
        {ARC.map(([name, f], i) => {
          // a shallow arch: ends low and wide, the middle high
          const t = (i / (ARC.length - 1)) * 2 - 1, angle = t * 62;
          const x = Math.sin((angle * Math.PI) / 180) * 47, y = (1 - Math.cos((angle * Math.PI) / 180)) * 230;
          return (
            <motion.div key={name} className={cn("absolute top-[70px] flex flex-col items-center max-sm:top-[40px] max-sm:scale-75", i % 2 === 1 && "max-sm:hidden")} style={{ left: `calc(50% + ${x}%)`, translateX: "-50%", marginTop: y }}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: Math.abs(t) * 0.25, ease: [0.23, 1, 0.32, 1] }}>
              <motion.span animate={{ y: lit === i ? -6 : 0, rotate: angle * 0.35 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="grid size-[52px] place-items-center rounded-[14px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04),0_8px_20px_-10px_rgba(0,0,0,0.2)]">
                <img src={`/logos/${f}`} alt="" className="size-7 rounded-[7px] object-contain" draggable={false} />
              </motion.span>
              <AnimatePresence>{lit === i && <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} className="ts-sm absolute top-[60px] whitespace-nowrap text-grey-700">{name}</motion.span>}</AnimatePresence>
            </motion.div>
          );
        })}
        <Rise className="relative">
          <h2 className="mx-auto max-w-[640px] text-balance font-[family-name:var(--font-title)] text-[52px] font-semibold leading-[56px] tracking-[-0.035em] text-grey-900 max-sm:text-[34px] max-sm:leading-[40px]">Apply where you actually want to work</h2>
          <p className="ts-md mx-auto mt-4 max-w-[480px] font-normal tracking-[-0.01em] text-grey-500">Iris applies on company career pages and the boards they hire through, from Greenhouse and Lever to Ashby and Workday.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a href={`${APP_URL}/signup`} className={DARK}>Start free<I.ArrowRight /></a>
            <Link to="/demo" className="ts-sm group inline-flex items-center gap-1 text-grey-900">Try the demo<I.ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>
          </div>
        </Rise>
      </div>
    </section>
  );
}

// ---------- Pages

export default function Landing() {
  return (
    <div className="v2 min-h-svh overflow-x-clip bg-white">
      <Announcement />
      <LandingNav />
      <main>
        <Hero />
        <ProductShot />
        <How />
        <Engine />
        <Live />
        <section id="extension" className="mx-auto max-w-[1200px] px-5 pt-36 sm:px-8">
          <Head title="Use Iris in Chrome" lead="Fill job application forms from the page you’re on." />
          <a href={CHROME_URL} className={OUTLINE}>Add to Chrome<I.ArrowRightUp /></a>
        </section>
        <Trust />
        <PricingSection id="pricing" />
        <Questions />
        <Closing />
      </main>
      <LandingFooter />
    </div>
  );
}

export function LandingPricing() {
  return (
    <div className="v2 min-h-svh overflow-x-clip bg-white">
      <LandingNav />
      <main><PricingSection className="pt-16" /><Questions /><Closing /></main>
      <LandingFooter />
    </div>
  );
}


export function LandingDemo() {
  const [params] = useSearchParams();
  const requested = params.get("to");
  const view = demoViews.find((key) => requested === `/${key}`) ?? "matches";
  return (
    <div className="v2 min-h-svh bg-white">
      <LandingNav />
      <main className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
        <h1 className="ts-title">Explore the Iris demo</h1>
        <p className="ts-md mt-2 text-grey-600">Try the walkthroughs with sample data.</p>
        <nav aria-label="Demo walkthroughs" className="my-6 flex flex-wrap gap-2">
          {demoViews.map((key) => (
            <Link key={key} to={`?to=/${key}`} aria-current={view === key ? "page" : undefined}
              className={cn(view === key ? DARK : OUTLINE, "capitalize")}>{key === "answers" ? "Answer bank" : key}</Link>
          ))}
        </nav>
        <DemoScreen key={view} view={view} sidebar interactive />
      </main>
      <LandingFooter />
    </div>
  );
}
