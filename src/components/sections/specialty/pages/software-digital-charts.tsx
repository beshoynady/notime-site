/**
 * What makes a drawn dashboard read as a real one (owner, 2026-12-25): the header with the company,
 * the system and who is signed in, the row of cards at its top, and coloured charts, each with its
 * title and a legend. The charts show movement and carry no figures, so none reads as a result.
 */
import "./software-digital-charts.css";
import type { CSSProperties, ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { cn } from "@/lib/cn";
import { LineIcon, type LineIconName } from "./software-digital-icons";

/** One named, coloured part of a chart. */
export interface Series {
  name: string;
  color: string;
  /** A line's heights over the week, or a ring's share, out of 100. */
  values: number[];
}

/** The charts' colours, in the order they are given out (told apart by colour-blind readers too). */
export const CHART_COLORS = ["#1f6fb5", "#e07b1a", "#12876a"] as const;

/** Who is signed in: their initial in a circle, their name and their role. */
export function SignedIn({ name, role }: { name: string; role: string }) {
  return (
    <span className="swd-user">
      <i>{name.slice(0, 1)}</i>
      <span>
        <b>{name}</b>
        <small>{role}</small>
      </span>
    </span>
  );
}

/** A card of the row at the top: what it is about, and how it stands now, in its own colour. */
export function StatCard({ icon, label, value, color, on }: { icon: LineIconName; label: string; value?: string; color: string; on?: boolean }) {
  return (
    <div className="swd-stat" style={{ "--c": color } as CSSProperties} data-on={on || undefined}>
      <LineIcon name={icon} />
      <span>
        <small>{label}</small>
        {value && <b>{value}</b>}
      </span>
    </div>
  );
}

/** What each colour of a chart stands for. */
function Legend({ series }: { series: Series[] }) {
  return (
    <div className="swd-legend">
      {series.map(({ name, color }) => (
        <small key={name}>
          <i style={{ background: color }} />
          {name}
        </small>
      ))}
    </div>
  );
}

/** A chart in its box, under its title. */
export function ChartCard({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("swd-chart", className)}>
      <strong>{title}</strong>
      {children}
    </div>
  );
}

/** Lines over the days of a week, in the direction the page is read. */
export async function WeekLines({ series }: { series: Series[] }) {
  const day = new Intl.DateTimeFormat(await getLocale(), { weekday: "short", timeZone: "UTC" });
  // 4 January 2027 is a Monday.
  const days = Array.from({ length: 7 }, (_, i) => day.format(Date.UTC(2027, 0, 4 + i)));
  return (
    <>
      <Legend series={series} />
      <svg className="swd-lines" viewBox="0 0 120 100" preserveAspectRatio="none">
        <path className="swd-grid" d="M0 25H120M0 50H120M0 75H120M0 99H120" />
        {series.map(({ name, color, values }) => (
          <polyline key={name} stroke={color} points={values.map((value, i) => `${i * 20},${100 - value}`).join(" ")} />
        ))}
      </svg>
      <div className="swd-days">
        {days.map((name) => (
          <small key={name}>{name}</small>
        ))}
      </div>
    </>
  );
}

/** A ring cut into shares, with its legend beside it. */
export function ShareRing({ series }: { series: Series[] }) {
  const starts = series.map((_, i) => series.slice(0, i).reduce((sum, { values }) => sum + values[0], 0));
  return (
    <div className="swd-ring">
      <svg viewBox="0 0 42 42">
        {series.map(({ name, color, values: [share] }, i) => (
          // The circle is 100 round; each share leaves a small gap before the next.
          <circle key={name} cx="21" cy="21" r="15.915" stroke={color} strokeDasharray={`${share - 2} ${102 - share}`} strokeDashoffset={-starts[i]} />
        ))}
      </svg>
      <Legend series={series} />
    </div>
  );
}
