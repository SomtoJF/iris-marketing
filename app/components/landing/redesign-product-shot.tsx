import {
  AddRegular, AimingRegular, ArrowDownRegular, ArrowRightUpRegular, CalendarMonthRegular,
  ChartDecreaseRegular, CloseRegular, Document3Regular, DownRegular, InboxRegular, LocationRegular,
  Plugin2Regular, ProcessRegular, SearchRegular, Settings4Regular, SidebarRightCloseRegular,
  SortAscendingRegular, SuitcaseRegular, ThumbUp2Regular,
} from "@mingcute/react/core-regular";
import { DownFilled, Refresh4Filled } from "@mingcute/react/core-filled";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "~/lib/utils";
import { IrisMark, Logo, Rise, useLoop } from "./redesign-ui";

const WIDTH = 1440;
const HEIGHT = 900;
const COLS = "grid grid-cols-[38px_minmax(220px,1.7fr)_34px_minmax(140px,1fr)_minmax(150px,1fr)_minmax(150px,1fr)_132px] items-center";
const BUTTON = "ts-sm inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[10px] px-2.5 [&_svg]:size-4";
const OUTLINE = "border border-grey-100 bg-white text-grey-900";
const ICON_BUTTON = "grid size-[26px] shrink-0 place-items-center text-grey-400 [&_svg]:size-4";

const MATCHES = [
  { company: "Raycast", title: "Product Designer", location: "Remote (Europe)", salary: "€95k – €120k", fit: 94 },
  { company: "Wise", title: "Product Designer, Payments", location: "London, UK", salary: "£75k – £92k", fit: 89, caveat: "bg-yellow-400" },
  { company: "Moniepoint", title: "Senior UX Designer", location: "Lagos, Nigeria", fit: 86, caveat: "bg-yellow-400" },
  { company: "Mercury", title: "Product Designer", location: "Remote (US)", salary: "$140k – $170k", fit: 81, caveat: "bg-yellow-400" },
  { company: "Arc", title: "Brand & Product Designer", location: "New York, US", salary: "$150k – $190k", fit: 74, caveat: "bg-red-500" },
  { company: "Andela", title: "UX Designer", location: "Remote (Africa)", salary: "$60k – $75k", fit: 71, caveat: "bg-red-500" },
  { company: "Chipper Cash", title: "Lead Designer", location: "Remote", fit: 68, caveat: "bg-yellow-400" },
];

const MAIN = [
  ["Overview", ProcessRegular], ["Matches", Refresh4Filled], ["Applications", SuitcaseRegular],
  ["Inbox", InboxRegular], ["Schedule", CalendarMonthRegular],
] as const;
const TOOLS = [
  ["Autopilot", AimingRegular], ["Answer bank", Document3Regular], ["Find jobs", SearchRegular], ["Analytics", ChartDecreaseRegular],
] as const;
const FOOT = [["Settings", Settings4Regular], ["Feedback", ThumbUp2Regular]] as const;

function SidebarItem({ label, children, quiet }: { label: string; children: ReactNode; quiet?: boolean }) {
  const active = label === "Matches";
  return (
    <li className={cn("ts-sm flex h-8 items-center gap-2 rounded-[8px] px-2 [&_svg]:size-4 [&_svg]:shrink-0", active ? "bg-grey-50 text-grey-900" : "text-grey-700")}>
      <span className={active ? "text-grey-900" : quiet ? "text-grey-300" : "text-grey-400"}>{children}</span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </li>
  );
}

function Sidebar() {
  return (
    <aside className="flex w-[260px] shrink-0 flex-col gap-4 border-r border-grey-100 bg-grey-25 p-3">
      <div className="flex h-8 items-center justify-between gap-2">
        <span className="flex h-8 items-center gap-1.5 px-2">
          <IrisMark />
          <span className="font-[family-name:var(--font-title)] text-[18px] font-bold leading-5 tracking-[-0.01em]">iris</span>
        </span>
        <span className="flex items-center gap-2">
          <span className={ICON_BUTTON}><SearchRegular /></span>
          <span className={ICON_BUTTON}><SidebarRightCloseRegular /></span>
        </span>
      </div>
      <ul className="grid gap-0.5">{MAIN.map(([label, Icon]) => <SidebarItem key={label} label={label}><Icon /></SidebarItem>)}</ul>
      <div className="flex flex-col gap-2">
        <span className="ts-xs flex items-center gap-0.5 px-1 text-grey-500">Tools<DownFilled className="size-3.5 text-grey-300" /></span>
        <ul className="grid gap-0.5">{TOOLS.map(([label, Icon]) => <SidebarItem key={label} label={label}><Icon /></SidebarItem>)}</ul>
      </div>
      <div className="min-h-4 flex-1" />
      <ul className="grid gap-0.5">
        {FOOT.map(([label, Icon]) => <SidebarItem key={label} label={label} quiet><Icon /></SidebarItem>)}
        <li className="ts-sm flex h-8 items-center gap-2 px-2 text-grey-700 [&_svg]:size-4">
          <Plugin2Regular className="text-grey-300" /><span className="flex-1 truncate">Get the Chrome Extension</span><ArrowRightUpRegular className="text-grey-400" />
        </li>
      </ul>
      <div className="ts-sm flex h-8 items-center gap-2 px-2">
        <span className="grid size-[18px] place-items-center rounded-[5px] bg-green-600 text-[12px] text-white">A</span>
        Ada Okafor<DownFilled className="size-3.5 text-grey-400" />
      </div>
    </aside>
  );
}

function Checkbox({ header }: { header?: boolean }) {
  return <span className="grid size-[38px] place-items-center"><span className={cn("size-3.5 rounded-[4px] border", header ? "border-grey-300" : "border-grey-200")} /></span>;
}

function Confidence({ fit }: { fit: number }) {
  const color = fit >= 85 ? "var(--color-green-600)" : fit >= 70 ? "var(--color-grey-500)" : "var(--color-yellow-500)";
  return (
    <span className="flex items-center justify-end gap-3" style={{ color }}>
      <span className="h-1 w-[90px] overflow-hidden rounded-full bg-grey-50"><span className="block h-full bg-current" style={{ width: `${fit}%` }} /></span>
      <span className="ts-sm w-9 text-right tabular-nums">{fit}%</span>
    </span>
  );
}

function MatchRow({ match }: { match: (typeof MATCHES)[number] }) {
  return (
    <div className={cn(COLS, "h-[72px] border-b border-grey-50 px-2")} data-match={match.company}>
      <Checkbox />
      <div className="flex min-w-0 items-center gap-3 px-3">
        <Logo name={match.company} />
        <div className="min-w-0">
          <div className="ts-sm truncate text-grey-900">{match.title}</div>
          <div className="ts-sm truncate text-grey-400">{match.company}</div>
        </div>
      </div>
      <span className="grid place-items-center">{match.caveat && <span className={cn("size-2.5 rounded-[3px]", match.caveat)} />}</span>
      <span className="ts-sm flex min-w-0 items-center justify-end gap-2 px-3 text-grey-800">
        <LocationRegular className="size-4 shrink-0 text-grey-400" /><span className="truncate">{match.location}</span>
      </span>
      <span className={cn("ts-sm truncate px-3 text-right tabular-nums", match.salary ? "text-grey-800" : "text-grey-300")}>{match.salary ?? "Not listed"}</span>
      <span className="px-3"><Confidence fit={match.fit} /></span>
      <div className="flex items-center justify-end gap-3 pl-3">
        <span className={cn(BUTTON, "h-8 bg-grey-50 text-grey-900")} data-apply>Apply</span>
        <span className={cn(ICON_BUTTON, "size-7 [&_svg]:size-5")}><CloseRegular /></span>
      </div>
    </div>
  );
}

function Matches({ applied }: { applied: number }) {
  const rows = MATCHES.slice(applied);
  return (
    <div className="relative min-w-0 flex-1 overflow-hidden px-10 py-8">
      <div className="flex min-h-9 items-center justify-between">
        <div className="ts-title text-grey-900">Matches</div>
        <span className={cn(BUTTON, "h-[38px] bg-grey-900 px-3 text-white")}><AddRegular />Apply</span>
      </div>
      <div className="mt-6 flex min-h-12 items-center gap-3 rounded-[18px] bg-purple-50 py-2 pl-4 pr-2">
        <AimingRegular className="size-[18px] shrink-0 text-purple-300" />
        <div className="ts-sm min-w-0 flex-1 text-purple-400">
          Autopilot checked 2 hours ago for <span className="text-grey-900">Product Designer, Senior Product Designer +1</span> in <span className="text-grey-900">Remote, London, UK +1</span>
        </div>
        <span className={cn(BUTTON, OUTLINE, "h-8 [&_svg]:text-grey-500")}><Settings4Regular />Edit rules</span>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            {([["To review", rows.length], ["Applied", applied], ["Skipped", 0]] as const).map(([label, count]) => (
              <span key={label} className={cn("ts-sm flex h-9 items-center gap-1.5 rounded-[10px] px-3 text-grey-900", label === "To review" && "bg-grey-50")}>
                {label}<span className="tabular-nums text-grey-400">{count}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="grid size-[38px] place-items-center rounded-[10px] border border-grey-100"><SearchRegular className="size-5" /></span>
            <span className="ts-sm flex h-[38px] items-center gap-1.5 rounded-[10px] border border-grey-100 px-3 text-grey-600">
              <SortAscendingRegular className="size-4 text-grey-400" />Confidence<DownRegular className="size-4 text-grey-400" />
            </span>
          </div>
        </div>
        <div>
          <div className={cn(COLS, "ts-sm h-11 rounded-[10px] bg-grey-50 px-2 text-grey-500")}>
            <Checkbox header />
            <span className="px-3">Company</span><span />
            <span className="px-3 text-right">Location</span>
            <span className="flex items-center justify-end gap-2 px-3">Salary<ArrowDownRegular className="size-4" /></span>
            <span className="flex items-center justify-end gap-2 px-3 text-grey-900">Confidence<ArrowDownRegular className="size-4" /></span>
            <span className="px-3 text-right">Actions</span>
          </div>
          {rows.map((match) => <MatchRow key={match.company} match={match} />)}
        </div>
        <div className="ts-sm text-grey-400">1–{rows.length} of {rows.length}</div>
      </div>
    </div>
  );
}

function Screen({ applied }: { applied: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="relative overflow-hidden" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
      {width > 0 && (
        <div inert aria-hidden="true" className="absolute left-0 top-0 flex origin-top-left bg-white text-left" style={{ width: WIDTH, height: HEIGHT, transform: `scale(${width / WIDTH})` }}>
          <Sidebar />
          <Matches applied={applied} />
        </div>
      )}
    </div>
  );
}

type CursorPosition = { x: number; y: number; down: boolean };

function spot(frame: HTMLElement, target: Element, dx: number, dy: number) {
  const origin = frame.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  return { x: rect.left - origin.left + rect.width * dx, y: rect.top - origin.top + rect.height * dy };
}

function Cursor({ position }: { position: CursorPosition | null }) {
  return (
    <AnimatePresence>
      {position && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.svg aria-hidden width="22" height="22" viewBox="0 0 24 24" className="pointer-events-none absolute left-0 top-0 z-20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
            initial={false} animate={{ x: position.x, y: position.y, scale: position.down ? 0.85 : 1 }}
            transition={{ x: { type: "spring", stiffness: 140, damping: 22 }, y: { type: "spring", stiffness: 140, damping: 22 }, scale: { duration: 0.12 } }}>
            <path d="M4 2.5 20 11l-7.2 1.9L9.4 20 4 2.5Z" fill="#111" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProductShot() {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { amount: 0.4 });
  const reduce = useReducedMotion();
  const running = inView && !reduce;
  const [position, setPosition] = useState<CursorPosition | null>(null);
  const [applied, setApplied] = useState(0);
  const beat = useRef(0);
  const click = useRef<ReturnType<typeof setTimeout>>(undefined);

  useLoop(() => {
    const element = frame.current;
    if (!element) return;
    if (applied >= 4) {
      setPosition(null);
      setApplied(0);
      beat.current = 0;
      return;
    }

    const row = element.querySelector(`[data-match="${MATCHES[applied].company}"]`);
    const button = row?.querySelector("[data-apply]");
    if (!row || !button) return;

    switch (beat.current++ % 3) {
      case 0:
        setPosition({ ...spot(element, row, 0.28, 0.55), down: false });
        break;
      case 1:
        setPosition({ ...spot(element, button, 0.45, 0.6), down: false });
        break;
      case 2: {
        const target = spot(element, button, 0.45, 0.6);
        setPosition({ ...target, down: true });
        click.current = setTimeout(() => {
          setPosition({ ...target, down: false });
          setApplied((count) => count + 1);
        }, 160);
        break;
      }
    }
  }, 1000, running);

  useEffect(() => {
    if (!running) {
      setPosition(null);
      beat.current = 0;
    }
    return () => clearTimeout(click.current);
  }, [running]);

  return (
    <Rise className="relative mx-auto mt-16 max-w-[1200px] px-5 sm:px-8">
      <div ref={frame} role="img" aria-label="Animated Iris Matches preview. A sample application moves from To review to Applied."
        className="relative rounded-[24px] bg-grey-50/70 p-2 ring-1 ring-grey-100 sm:p-3">
        <div className="overflow-hidden rounded-[16px] border border-grey-100 bg-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)]">
          <Screen applied={applied} />
        </div>
        <Cursor position={position} />
      </div>
    </Rise>
  );
}
