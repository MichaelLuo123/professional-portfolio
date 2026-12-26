import { DATA } from "@/data/resume";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { EvidenceLinks, StudyDetails } from "./evidence";

type Study = (typeof DATA.research)[number];

function Findings({ figure }: Pick<Study, "figure">) {
  return (
    <figure className="rounded-xl border bg-muted/60 p-5">
      <figcaption>
        <strong className="block text-[15px] font-semibold tracking-tight">{figure.title}</strong>
        <span className="mt-0.5 block text-[13px] text-muted-foreground">{figure.caption}</span>
      </figcaption>
      <dl className="mt-5 space-y-3.5 text-[13px]">
        {figure.rows.map(({ label, value, highlight }) => (
          <div key={label} className="grid grid-cols-[1fr_auto] gap-x-2 gap-y-1.5">
            <dt>{label}</dt>
            <dd className={`font-semibold tabular-nums ${highlight ? "text-accent-ink" : ""}`}>
              {value}
              {figure.unit}
            </dd>
            <dd
              aria-hidden="true"
              className="col-span-full h-1.5 rounded-full bg-foreground/[.08]"
            >
              <div
                className={`h-full rounded-full ${highlight ? "bg-chart" : "bg-foreground/35"}`}
                style={{ width: `${(value / figure.max) * 100}%` }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{figure.note}</p>
    </figure>
  );
}

export function Research({ study }: { study: Study }) {
  return (
    <article id={study.id} className="entry">
      <div className="entry-heading">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3>{study.title}</h3>
          {study.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-chart/10 px-2.5 py-1 text-xs font-medium text-accent-ink">
              <span className="size-1.5 rounded-full bg-chart" /> {study.status}
            </span>
          )}
        </div>
        <span className="period">{study.period}</span>
      </div>
      <p className="role">
        {study.role} <span>·</span> {study.affiliation}
      </p>
      <div className="mt-4 grid items-start gap-x-9 gap-y-4 md:grid-cols-[1fr_19.5rem]">
        <div className="body-copy space-y-3">
          <p>{study.summary}</p>
          <p>{study.contribution}</p>
          {study.upcomingPoster && (
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <CalendarDays size={16} aria-hidden="true" /> {study.upcomingPoster}
            </p>
          )}
          {study.poster && (
            <a
              href={study.poster.image}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border p-2.5 hover:bg-muted/60"
            >
              <Image
                src={study.poster.image}
                alt=""
                width={96}
                height={72}
                loading="eager"
                className="h-auto w-20 shrink-0 rounded border sm:w-24"
              />
              <span>
                <span className="flex items-center gap-1 text-sm font-semibold text-accent-ink underline-offset-4 group-hover:underline">
                  View research poster{" "}
                  <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">
                  {study.poster.event}
                </span>
                <span className="sr-only">
                  {study.poster.title} (full-size image, opens in a new tab)
                </span>
              </span>
            </a>
          )}
        </div>
        <div className="md:col-start-2 md:row-span-2">
          <Findings figure={study.figure} />
        </div>
        <div className="mt-1 min-w-0 md:col-start-1">
          <StudyDetails {...study} />
          <EvidenceLinks {...study} title={study.title} />
        </div>
      </div>
    </article>
  );
}
