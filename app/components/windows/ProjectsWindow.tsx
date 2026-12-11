import { useState } from 'react';
import { IconFolder, IconBrandGithub, IconArrowUpRight } from '@tabler/icons-react';
import { WindowFrame, Tag, TextLink } from '../ui/os';
import { projects, type Project } from '../helpers/Projects';

interface ProjectsWindowProps {
  onClose: () => void;
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      {project.liveUrl && (
        <TextLink href={project.liveUrl} icon={IconArrowUpRight}>
          {project.liveLabel ?? 'Live'}
        </TextLink>
      )}
      <TextLink href={project.githubUrl} icon={IconBrandGithub}>
        Source
      </TextLink>
    </div>
  );
}

function Shot({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <div className={`overflow-hidden bg-os-sunk ${className}`}>
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

/** The two current projects get a wide row with room for the full description. */
function Featured({ project }: { project: Project }) {
  return (
    <article className="flex flex-col md:flex-row rounded-xl border border-line bg-os-card overflow-hidden">
      <Shot
        project={project}
        className="aspect-[16/9] md:aspect-auto md:w-[48%] md:min-h-[220px] shrink-0"
      />
      <div className="flex flex-col gap-3 p-5">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[15px] font-medium text-ink-1">{project.title}</h3>
            <span className="font-mono text-xs text-ink-3">{project.year}</span>
          </div>
          <p className="mt-0.5 text-[13px] text-ink-2">{project.tagline}</p>
        </div>
        <p className="text-[13px] leading-5 text-ink-3">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map(t => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="mt-auto pt-1">
          <Links project={project} />
        </div>
      </div>
    </article>
  );
}

function Card({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-os-card overflow-hidden">
      <Shot project={project} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[14px] font-medium text-ink-1">{project.title}</h3>
            <span className="font-mono text-xs text-ink-3">{project.year}</span>
          </div>
          <p className="mt-0.5 text-[13px] leading-5 text-ink-3">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map(t => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="mt-auto">
          <Links project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsWindow({ onClose }: ProjectsWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [featured, rest] = [projects.slice(0, 2), projects.slice(2)];

  return (
    <WindowFrame
      title="Projects"
      path="~/pranav/projects"
      icon={IconFolder}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={960}
      initialHeight={660}
    >
      <div className="p-4 sm:p-6 space-y-10">
        <section>
          <h2 className="mb-3 text-sm font-medium text-ink-1">Building now</h2>
          <div className="space-y-4">
            {featured.map(p => (
              <Featured key={p.title} project={p} />
            ))}
          </div>
        </section>
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-sm font-medium text-ink-1">Earlier</h2>
            <span className="font-mono text-xs text-ink-3">{rest.length} projects</span>
          </div>
          <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
            {rest.map(p => (
              <Card key={p.title} project={p} />
            ))}
          </div>
        </section>
      </div>
    </WindowFrame>
  );
}
