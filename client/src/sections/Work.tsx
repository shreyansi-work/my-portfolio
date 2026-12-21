import { profile } from '../data/profile';
import { aiProjects, personalProjects, professionalProjects, projects, type Project } from '../data/projects';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import { ArrowUpRightIcon, GithubIcon } from '../components/Icons';

function numberFor(project: Project) {
  return projects.findIndex((item) => item.slug === project.slug) + 1;
}

function GroupHeader({ code, title, count, description }: { code: string; title: string; count: string; description: string }) {
  return (
    <Reveal className="mt-16 first:mt-0">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <p className="plate">Group {code}</p>
          <h3 className="mt-3 text-[1.7rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">{title}</h3>
        </div>
        <div className="max-w-md md:text-right">
          <p className="text-[0.76rem] leading-relaxed text-secondary">{description}</p>
          <p className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-flare">{count} case studies</p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <SectionHead
      id="work"
      index="03"
      eyebrow="Selected work"
      title={
        <>
          Proof of work, <span className="serif-italic text-flare">not promises</span>.
        </>
      }
      description="Twelve case studies in three groups: production products built with teams, two personal GitHub projects, and focused AI experiments. Every card opens a dedicated case-study page."
    >
      <GroupHeader
        code="A"
        title="Professional products"
        count="08"
        description="Built with product teams at WebOsmotic and Bigscal. Employer code and data stay private — all visuals are original illustrations, never product screenshots."
      />

      <div className="mt-7 grid gap-5 lg:grid-cols-12">
        {professionalProjects.map((project, index) => {
          const span =
            index < 2 ? (index === 0 ? 'lg:col-span-7' : 'lg:col-span-5') : 'sm:col-span-1 lg:col-span-4';
          return (
            <Reveal key={project.slug} className={span} delay={(index % 3) * 70}>
              <ProjectCard project={project} number={numberFor(project)} size={index === 0 ? 'featured' : 'standard'} />
            </Reveal>
          );
        })}
      </div>

      <GroupHeader
        code="B"
        title="Personal GitHub projects"
        count="02"
        description="Independent projects with public repositories. Links appear only where a real URL exists."
      />

      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        {personalProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 90}>
            <ProjectCard project={project} number={numberFor(project)} size="featured" />
          </Reveal>
        ))}
      </div>

      <GroupHeader
        code="C"
        title="AI projects & experiments"
        count="02"
        description="Side explorations and integration work, kept separate from production products and personal repositories."
      />

      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        {aiProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 90}>
            <ProjectCard project={project} number={numberFor(project)} size="featured" />
          </Reveal>
        ))}
      </div>

      <Reveal delay={100}>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-panel px-5 py-4 sm:flex-row sm:items-center">
          <p className="max-w-3xl text-[0.78rem] leading-relaxed text-secondary">
            Professional projects were built inside product teams. No client names, private URLs, customer data or invented business metrics are
            shown anywhere on this site. Personal and AI projects link only to real public URLs.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-fg transition-colors hover:text-accent-hover"
          >
            <GithubIcon width={14} height={14} />
            More code on GitHub
            <ArrowUpRightIcon width={12} height={12} />
          </a>
        </div>
      </Reveal>
    </SectionHead>
  );
}
