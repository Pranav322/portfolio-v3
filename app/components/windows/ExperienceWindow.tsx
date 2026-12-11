import React, { useState } from 'react';
import { IconBriefcase } from '@tabler/icons-react';
import { WindowFrame, Section, Tag } from '../ui/os';
import { experiences } from '../helpers/Experience';

interface ExperienceWindowProps {
  onClose: () => void;
}

export default function ExperienceWindow({ onClose }: ExperienceWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [selectedId, setSelectedId] = useState(experiences[0].id);
  const exp = experiences.find(e => e.id === selectedId) ?? experiences[0];

  return (
    <WindowFrame
      title="Experience"
      path="~/pranav/experience"
      icon={IconBriefcase}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={900}
      initialHeight={600}
      scroll={false}
    >
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <nav
          aria-label="Roles"
          className="shrink-0 border-b border-line bg-os-sunk p-2 md:w-[260px] md:border-b-0 md:border-r md:overflow-y-auto custom-scrollbar"
        >
          <ul className="flex gap-1 overflow-x-auto mobile-hide-scrollbar md:flex-col md:overflow-visible">
            {experiences.map(e => {
              const active = e.id === exp.id;
              return (
                <li key={e.id} className="shrink-0 md:shrink">
                  <button
                    type="button"
                    onClick={() => setSelectedId(e.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`relative w-full rounded-lg px-3 py-2.5 text-left transition-colors duration-150 ${
                      active
                        ? 'bg-os-raised shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                        : 'hover:bg-os-card'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-accent" />
                    )}
                    <span className="block text-[13px] text-ink-1">{e.company}</span>
                    <span className="block text-xs text-ink-3">{e.role}</span>
                    <span className="mt-1 block font-mono text-xs text-ink-3 tabular-nums">
                      {e.duration}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <article
          key={exp.id}
          className="min-h-0 flex-1 overflow-y-auto custom-scrollbar mobile-hide-scrollbar px-5 py-6 sm:px-8 sm:py-8"
        >
          <header>
            <h1 className="text-[22px] leading-tight font-medium text-ink-1">{exp.role}</h1>
            <p className="mt-1 text-[14px] text-ink-2">
              {exp.company} · {exp.type} · {exp.location}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-3 tabular-nums">{exp.duration}</p>
          </header>

          <p className="mt-6 max-w-[560px] text-[14px] leading-[22px] text-ink-2">{exp.summary}</p>

          <Section title="What I did" className="mt-8">
            <ul className="max-w-[560px] space-y-2.5">
              {exp.highlights.map(h => (
                <li key={h} className="flex gap-3 text-[14px] leading-[22px] text-ink-2">
                  <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent/70" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Stack" className="mt-8">
            <div className="flex flex-wrap gap-1.5">
              {exp.technologies.map(t => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </Section>
        </article>
      </div>
    </WindowFrame>
  );
}
