import { DATA } from "@/data/resume";
import { ScanLine } from "lucide-react";
import Image from "next/image";
import { EvidenceLinks, StudyDetails } from "./evidence";
import { Screenshots } from "./screenshots";

export function ResumeCard({ job }: { job: (typeof DATA.work)[number] }) {
  return (
    <article className="entry" id={job.id}>
      <div className="organization">
        <div className="org-icon">
          {job.logo ? (
            <Image src={job.logo} alt="" width={42} height={16} loading="eager" unoptimized />
          ) : (
            <ScanLine size={24} aria-hidden="true" />
          )}
        </div>
        <div>
          <div className="entry-heading">
            <h3>{job.company}</h3>
            <span className="period">{job.period}</span>
          </div>
          <p className="role">{job.title}</p>
        </div>
      </div>
      <div className="mt-4 space-y-2 sm:ml-16">
        <p className="body-copy">{job.summary}</p>
        {job.outcome && <p className="body-copy">{job.outcome}</p>}
        <div>
          <StudyDetails {...job} />
          <EvidenceLinks {...job} title={job.project}>
            {job.screenshots && <Screenshots title={job.project} images={job.screenshots} />}
          </EvidenceLinks>
        </div>
      </div>
    </article>
  );
}
