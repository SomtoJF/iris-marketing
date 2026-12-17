import { motion, useReducedMotion } from "motion/react";
import { type ReactNode } from "react";
import { AlertCircle, CheckCircle, Circle, Clock, LoaderCircle } from "lucide-react";
import { cn } from "~/lib/utils";

const logos: Record<string, string> = {
  Raycast: "raycast.com.png", Wise: "wise.com.png", Moniepoint: "moniepoint.com.png",
  Mercury: "mercury.com.png", Arc: "arc.net.png", Stripe: "stripe.com.png",
  Paystack: "paystack.com.png", GitHub: "github.com.png", Kuda: "kuda.com.png",
};

export function Logo({ name, size = 32 }: { name: string; size?: number }) {
  const logo = logos[name];
  return logo
    ? <img src={`/logos/${logo}`} alt="" width={size} height={size} className="shrink-0 rounded-md object-contain" />
    : <span aria-hidden className="grid shrink-0 place-items-center rounded-md bg-purple-50 text-purple-700" style={{ width: size, height: size }}>{name[0]}</span>;
}

const tones = {
  grey: "bg-grey-50 text-grey-700",
  purple: "bg-purple-50 text-purple-700",
  green: "bg-green-50 text-green-700",
  orange: "bg-orange-50 text-orange-700",
};

type Tone = keyof typeof tones;

export function Pill({ children, tone, icon }: { children: ReactNode; tone: Tone; icon?: ReactNode }) {
  return <span className={cn("ts-xs inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 [&_svg]:size-3", tones[tone])}>{icon}{children}</span>;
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
