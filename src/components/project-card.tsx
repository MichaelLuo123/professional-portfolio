import { DATA } from "@/data/resume";
import { EvidenceLinks, StudyDetails } from "./evidence";
import { Screenshots } from "./screenshots";

export function ProjectCard({ project }: { project: (typeof DATA.projects)[number] }) {
  return (
    <article id={project.id} className="flex flex-col overflow-hidden rounded-2xl border">
      <Screenshots title={project.name} images={project.screenshots} thumbnail />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3>{project.name}</h3>
        <p className="role">{project.subtitle}</p>
        <p className="body-copy mt-4">{project.description}</p>
        <p className="mt-4 text-[15px] font-semibold">{project.result}</p>
        <p className="body-copy mt-1">{project.evaluation}</p>
        <div className="mt-auto pt-3">
          <StudyDetails {...project} />
          <EvidenceLinks {...project} title={project.name} />
        </div>
      </div>
    </article>
  );
}
