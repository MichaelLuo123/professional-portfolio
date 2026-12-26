import { Surface } from "@/components/diagrams";
import { ProjectCard } from "@/components/project-card";
import { Research } from "@/components/research";
import { ResumeCard } from "@/components/resume-card";
import { DATA } from "@/data/resume";
import { ArrowUp, Download, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

const { contact, education } = DATA;

function Introduction() {
  return (
    <section id="hero" className="relative py-10 sm:py-14">
      <div className="relative z-10 md:max-w-[62%]">
        <h1 className="text-[2.75rem] font-bold leading-[1.1] tracking-[-0.055em] sm:text-6xl">
          {DATA.name}
        </h1>
        <p className="mt-3 text-base font-medium tracking-tight min-[360px]:text-lg sm:text-xl">
          {education.degree} <span className="px-0.5 text-muted-foreground">·</span> UC San Diego
        </p>
        <p className="mt-1 flex flex-col gap-x-2 text-sm text-muted-foreground min-[365px]:flex-row">
          <span>Expected {education.graduation}</span>
          <span className="hidden min-[365px]:inline" aria-hidden="true">
            ·
          </span>
          <span>Cumulative GPA {education.gpa}</span>
        </p>
        <p className="mt-4 max-w-[33rem] text-pretty text-base leading-[1.65] text-foreground/75 sm:text-[17px]">
          I study how language models review code and how people hear emotion in synthetic speech.
          I also build machine learning tools like{" "}
          <a href="#swipenet" className="inline-link">
            SwipeNet
          </a>
          , a swipe keyboard that runs in the browser.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 text-sm font-medium">
          <a className="text-link" href={`mailto:${contact.email}`}>
            <Mail size={17} aria-hidden="true" /> Email
          </a>
          <a className="text-link" href={contact.github}>
            <Github size={17} aria-hidden="true" /> GitHub
          </a>
          <a className="text-link" href={contact.linkedin}>
            <Linkedin size={17} aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
      <Surface />
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2>Education &amp; honors</h2>
      <div className="organization">
        <div className="org-icon">
          <Image src="/ucsd.png" width={48} height={48} alt="" loading="eager" unoptimized />
        </div>
        <div>
          <div className="entry-heading">
            <h3>{education.school}</h3>
            <span className="period">Expected {education.graduation}</span>
          </div>
          <p className="role">
            {education.degree} <span className="hidden sm:inline">·</span>{" "}
            <span className="block sm:inline">Cumulative GPA {education.gpa}</span>
          </p>
        </div>
      </div>
      <dl className="facts mt-5 sm:ml-16">
        <div>
          <dt>Honors</dt>
          <dd>{education.honors.join(" · ")}</dd>
        </div>
        <div>
          <dt>Coursework</dt>
          <dd>{education.courses.join(", ")}</dd>
        </div>
      </dl>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Introduction />
      <section id="research">
        <h2>Research</h2>
        {DATA.research.map((study) => (
          <Research key={study.id} study={study} />
        ))}
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
        <div className="grid gap-5 md:grid-cols-2 md:has-[details[open]]:items-start">
          {DATA.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <div id="work">
          {DATA.work.map((job) => (
            <ResumeCard key={job.id} job={job} />
          ))}
        </div>
      </section>
      <Education />
      <section id="skills">
        <h2>Technical skills</h2>
        <dl className="facts">
          {DATA.skills.map(([label, skills]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{skills}</dd>
            </div>
          ))}
        </dl>
      </section>
      <footer
        id="contact"
        className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t py-8 text-sm font-medium"
      >
        <a className="text-link" href={`mailto:${contact.email}`}>
          <Mail size={16} aria-hidden="true" /> {contact.email}
        </a>
        <a className="text-link" href={DATA.resume} download>
          <Download size={16} aria-hidden="true" /> Download résumé (PDF)
        </a>
        <a className="text-link" href="#top">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
