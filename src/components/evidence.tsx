import { ArrowUpRight, ChevronDown, Github } from "lucide-react";

export function EvidenceLinks({
  repository,
  demo,
  report,
  reportLabel = "Results",
  website,
  title,
  children,
}: {
  repository?: string;
  report?: string;
  reportLabel?: string;
  demo?: string;
  website?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 text-sm font-medium">
      {repository && (
        <a className="text-link" href={repository} aria-label={`${title} on GitHub`}>
          <Github size={16} aria-hidden="true" /> GitHub
        </a>
      )}
      {(demo || report || website) && (
        <a className="text-link text-accent-ink" href={demo || report || website}>
          {demo ? "Live demo" : report ? reportLabel : "Product demo"}
          <span className="sr-only"> for {title}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {children}
    </div>
  );
}

export function StudyDetails({
  detailsLabel,
  details,
  followUp,
}: {
  detailsLabel: string;
  details: string[];
  followUp?: { label: string; url: string };
}) {
  return (
    <details className="group">
      <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 text-sm font-medium hover:text-accent-ink">
        {detailsLabel}
        <ChevronDown className="shrink-0 group-open:rotate-180" size={15} aria-hidden="true" />
      </summary>
      <div className="body-copy mb-3 mt-1 space-y-3 border-l-2 pl-4">
        {details.map((detail) => (
          <p key={detail}>{detail}</p>
        ))}
        {followUp && (
          <a href={followUp.url} className="text-link text-sm font-medium text-accent-ink">
            {followUp.label} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </details>
  );
}
