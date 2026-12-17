import { useEffect, useState } from "react";
import { BriefcaseBusiness, CalendarDays, CircleCheck, Inbox, ListChecks, Target, type LucideIcon } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "~/lib/utils";
import { Logo } from "./redesign-ui";

export const demoViews = ["matches", "applications", "autopilot", "inbox", "schedule", "answers"] as const;
export type DemoView = (typeof demoViews)[number];

type DemoRow = { title: string; company: string; status: string; detail: string };

const screens: Record<DemoView, { title: string; icon: LucideIcon; rows: DemoRow[] }> = {
  matches: {
    title: "Matches", icon: Target,
    rows: [
      { title: "Product Designer", company: "Raycast", status: "96% fit", detail: "Remote role with a focus on design systems and improving developer workflows." },
      { title: "Product Designer, Payments", company: "Wise", status: "94% fit", detail: "Design payment flows for an international audience." },
      { title: "Senior UX Designer", company: "Moniepoint", status: "91% fit", detail: "Improve the experience of merchants who use Moniepoint." },
      { title: "Product Designer", company: "Mercury", status: "89% fit", detail: "Design banking tools for founders and finance teams." },
      { title: "Brand & Product Designer", company: "Arc", status: "87% fit", detail: "Shape the visual identity and product experience of a browser." },
    ],
  },
  applications: {
    title: "Applications", icon: BriefcaseBusiness,
    rows: [
      { title: "Product Designer", company: "Raycast", status: "Applied", detail: "The sample application includes a résumé, a cover letter, and form responses." },
      { title: "Design Lead", company: "Moniepoint", status: "In progress", detail: "Iris is filling out the sample application." },
      { title: "Product Designer", company: "Mercury", status: "Needs review", detail: "This sample application needs your answer about work authorization." },
    ],
  },
  autopilot: {
    title: "Autopilot", icon: CircleCheck,
    rows: [
      { title: "Match found", company: "Raycast", status: "Matched", detail: "Iris found a role that fits the sample profile and work preferences." },
      { title: "Application prepared", company: "Wise", status: "Review", detail: "Review the sample résumé and answers before approving." },
      { title: "Reply received", company: "Stripe", status: "Interview", detail: "Iris recognized the sample interview invitation." },
    ],
  },
  inbox: {
    title: "Inbox", icon: Inbox,
    rows: [
      { title: "Next step: chat with our design manager", company: "Stripe", status: "Interview", detail: "The design manager is inviting you to a 30-minute introductory call." },
      { title: "Your offer from Paystack", company: "Paystack", status: "Offer", detail: "The hiring team has shared a sample offer for the Product Designer role." },
      { title: "Quick question about your application", company: "GitHub", status: "Needs reply", detail: "The recruiter is asking about your start date." },
    ],
  },
  schedule: {
    title: "Schedule", icon: CalendarDays,
    rows: [
      { title: "Design lead call", company: "Wise", status: "Tue · 2:30 PM", detail: "30 minutes on Google Meet with Priya Shah, Design Lead. Prepare a recent payments project." },
      { title: "Portfolio review", company: "Stripe", status: "Thu · 10 AM", detail: "Walk through a recent project and explain the tradeoffs behind your design." },
    ],
  },
  answers: {
    title: "Answer bank", icon: ListChecks,
    rows: [
      { title: "Do you require visa sponsorship?", company: "Iris", status: "Saved", detail: "Yes for the UK and US. No for Nigeria." },
      { title: "What are your salary expectations?", company: "Iris", status: "Saved", detail: "USD 110,000–130,000, open to discussing the full package." },
      { title: "Have you shipped a regulated financial product?", company: "Kuda", status: "Needs answer", detail: "Yes. I designed the KYC and card flows at Kuda." },
    ],
  },
};

export function DemoScreen({ view, sidebar = false, animate = false, interactive = false }: {
  view: DemoView; sidebar?: boolean; animate?: boolean; interactive?: boolean;
}) {
  const { title, rows, icon: Icon } = screens[view];
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!animate || reduce) return;
    const interval = setInterval(() => setActive((index) => (index + 1) % rows.length), 1800);
    return () => clearInterval(interval);
  }, [animate, reduce, rows.length]);

  return (
    <div className="flex min-h-[290px] overflow-hidden rounded-[16px] border border-grey-100 bg-white text-grey-900">
      {sidebar && <aside className="hidden w-44 shrink-0 border-r border-grey-100 bg-grey-25 p-3 sm:block">
        <img src="/logo-transparent.png" alt="Iris" width="60" height="18" className="mb-5 h-[18px] w-auto" />
        <ul className="space-y-1">{demoViews.map((key) => {
          const ItemIcon = screens[key].icon;
          return <li key={key} className={cn("ts-xs flex items-center gap-2 rounded-md px-2 py-1.5 text-grey-600", key === view && "bg-purple-50 text-purple-700")}><ItemIcon className="size-4" />{screens[key].title}</li>;
        })}</ul>
      </aside>}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 border-b border-grey-100 px-4 py-4 sm:px-6"><Icon className="size-4 text-purple-600" /><h3 className="ts-sm-bold">{title}</h3><span className="ts-2xs ml-auto text-grey-600">Sample data</span></div>
        <ul className="divide-y divide-grey-100">
          {rows.map(({ title, company, status, detail }, index) => {
            const selected = active === index;
            const content = <><Logo name={company} size={24} /><span className="min-w-0 flex-1"><span className="ts-sm-bold block">{title}</span><span className="ts-xs text-grey-600">{company}</span></span><span className="ts-2xs shrink-0 rounded-md bg-purple-50 px-2 py-1 text-purple-700">{status}</span></>;
            const classes = cn("flex w-full items-center gap-2 px-4 py-3 text-left sm:gap-3 sm:px-6", selected && "bg-grey-25");
            return <li key={title}>{interactive
              ? <button type="button" className={classes} aria-expanded={selected} onClick={() => setActive(selected ? -1 : index)}>{content}</button>
              : <div className={classes}>{content}</div>}
              {interactive && selected && <p className="ts-sm px-4 pb-4 text-grey-600 sm:px-6">{detail}</p>}
            </li>;
          })}
        </ul>
      </div>
    </div>
  );
}
