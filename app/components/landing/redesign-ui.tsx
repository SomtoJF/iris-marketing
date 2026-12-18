import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { AlertCircle, CheckCircle, Circle, Clock, LoaderCircle } from "lucide-react";
import { cn } from "~/lib/utils";

export function IrisMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("shrink-0 text-purple-400", className)}>
      <path fill="currentColor" stroke="currentColor" strokeWidth={0.3} d="M13.6784 1.59985C16.2631 1.63072 18.3726 3.75619 18.3845 6.33351L18.386 13.6673C18.3743 16.245 16.2627 18.3687 13.6772 18.3976L6.32188 18.4002C3.73713 18.3693 1.62769 16.2438 1.61576 13.6665L1.61426 6.33275C1.62602 3.75502 3.73755 1.63131 6.32305 1.60244L13.6784 1.59985ZM13.7647 2.44074C11.6863 2.42589 10.0001 4.11477 10.0001 6.20611C10.0001 4.11477 8.31452 2.4279 6.23661 2.44275C4.15737 2.46269 2.46132 4.16724 2.45298 6.2424C2.44656 8.3173 4.13201 10 6.21726 10C4.13201 10 2.44722 11.6825 2.45448 13.7569C2.46274 15.8317 4.15704 17.5377 6.23561 17.5593C8.31402 17.5741 10.0001 15.8853 10.0001 13.7939C10.0001 15.8853 11.6858 17.5721 13.7637 17.5573C15.843 17.5373 17.539 15.8328 17.5473 13.7576C17.5537 11.6832 15.8691 10.0008 13.7845 10C15.8691 9.99917 17.5531 8.31697 17.5458 6.24315C17.5375 4.16833 15.8432 2.46235 13.7647 2.44074Z" />
    </svg>
  );
}

const logos: Record<string, string> = {
  Raycast: "raycast.com.png", Wise: "wise.com.png", Moniepoint: "moniepoint.com.png",
  Mercury: "mercury.com.png", Arc: "arc.net.png", Stripe: "stripe.com.png",
  Paystack: "paystack.com.png", GitHub: "github.com.png", Kuda: "kuda.com.png",
  Andela: "andela.com.png", "Chipper Cash": "chippercash.com.png",
};

export function Logo({ name, size = 32 }: { name: string; size?: number }) {
  const logo = logos[name];
  return logo
    ? <img src={`/logos/${logo}`} alt="" width={size} height={size} className={cn("shrink-0 bg-white object-cover", size === 20 ? "rounded-[5px]" : "rounded-[8px]")} />
    : <span aria-hidden className="grid shrink-0 place-items-center rounded-md bg-purple-50 text-purple-700" style={{ width: size, height: size }}>{name[0]}</span>;
}

const tones = {
  grey: "bg-grey-50 text-grey-600",
  purple: "bg-purple-50 text-purple-600",
  green: "bg-green-50 text-green-600",
  orange: "bg-orange-50 text-orange-600",
};

type Tone = keyof typeof tones;

export function Pill({ children, tone, icon }: { children: ReactNode; tone: Tone; icon?: ReactNode }) {
  return <span className={cn("ts-sm inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-1.5 [&_svg]:size-4", tones[tone])}>{icon}{children}</span>;
}

/** Run a demo step at a steady interval while its preview is visible. */
export function useLoop(step: () => void, ms: number, on: boolean) {
  const ref = useRef(step);
  useEffect(() => { ref.current = step; }, [step]);
  useEffect(() => {
    if (!on) return;
    const timer = setInterval(() => ref.current(), ms);
    return () => clearInterval(timer);
  }, [ms, on]);
}

export function Confidence({ fit }: { fit: number }) {
  return <span className="ts-xs flex items-center gap-2 text-green-700"><span className="h-1.5 flex-1 overflow-hidden rounded bg-green-100"><span className="block h-full rounded bg-green-500" style={{ width: `${fit}%` }} /></span>{fit}%</span>;
}

export function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return <div className="ts-sm flex items-center gap-2"><span className="flex w-16 shrink-0 items-center gap-1 text-grey-500 [&_svg]:size-4">{icon}{label}</span>{children}</div>;
}

export function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={false} whileInView={reduce ? undefined : { y: [10, 0] }}
      viewport={{ once: true }} transition={{ duration: 0.5, ease: "easeOut", delay }}>
      {children}
    </motion.div>
  );
}

export const APP_STATUS = {
  queued: { label: "Queued", tone: "grey", icon: <Circle /> },
  processing: { label: "Applying", tone: "purple", icon: <LoaderCircle className="motion-safe:animate-spin" /> },
  applied: { label: "Applied", tone: "green", icon: <CheckCircle /> },
  blocked: { label: "Needs attention", tone: "orange", icon: <AlertCircle /> },
} as const;

export const MAIL = {
  interview: { label: "Scheduled", tone: "purple", icon: <Clock /> },
  offer: { label: "Offer", tone: "green", icon: <CheckCircle /> },
  reply: { label: "Needs attention", tone: "orange", icon: <AlertCircle /> },
} as const;
