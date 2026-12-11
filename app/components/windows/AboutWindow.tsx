import React, { useState } from 'react';
import {
  IconUser,
  IconMail,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMapPin,
} from '@tabler/icons-react';
import { WindowFrame, Section, TextLink } from '../ui/os';
import { profile } from '../helpers/Profile';
import { experiences } from '../helpers/Experience';
import { projects } from '../helpers/Projects';

interface AboutWindowProps {
  onClose: () => void;
}

export default function AboutWindow({ onClose }: AboutWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const selected = projects.slice(0, 2);

  return (
    <WindowFrame
      title="About"
      path="~/pranav"
      icon={IconUser}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={760}
      initialHeight={640}
    >
      <div className="mx-auto px-5 py-8 sm:px-10 sm:py-10 max-w-[720px]">
        <header>
          <h1 className="text-[28px] leading-tight font-medium text-ink-1">{profile.name}</h1>
          <p className="mt-1 text-[15px] text-ink-2">
            {profile.role} at <span className="text-accent">{profile.company}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <TextLink href={`mailto:${profile.email}`} icon={IconMail}>
              {profile.email}
            </TextLink>
            <TextLink href={profile.github} icon={IconBrandGithub}>
              Pranav322
            </TextLink>
            <TextLink href={profile.linkedin} icon={IconBrandLinkedin}>
              pranawww
            </TextLink>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-3">
              <IconMapPin size={16} stroke={1.5} />
              {profile.location}
            </span>
          </div>
        </header>

        <div className="mt-8 space-y-3 text-[14px] leading-[22px] text-ink-2">
          {profile.bio.map(p => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <Section title="Experience" className="mt-10">
          <ul className="divide-y divide-line border-y border-line">
            {experiences.map(exp => (
              <li key={exp.id} className="flex items-baseline justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-[14px] text-ink-1">{exp.role}</p>
                  <p className="text-[13px] text-ink-3">{exp.company}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-ink-3 tabular-nums">
                  {exp.duration}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Building now" className="mt-10">
          <ul className="space-y-4">
            {selected.map(p => (
              <li key={p.title}>
                <div className="flex items-baseline gap-3">
                  <span className="text-[14px] text-ink-1">{p.title}</span>
                  {p.liveUrl && <TextLink href={p.liveUrl}>{p.liveLabel ?? 'Live'}</TextLink>}
                </div>
                <p className="mt-0.5 text-[13px] leading-5 text-ink-3">{p.tagline}</p>
              </li>
            ))}
          </ul>
        </Section>

        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          <Section title="Education">
            <p className="text-[14px] text-ink-1">{profile.education.degree}</p>
            <p className="text-[13px] text-ink-3">
              {profile.education.school}
              <span className="font-mono text-xs"> · {profile.education.period}</span>
            </p>
          </Section>
          <Section title="Recognition">
            <ul className="space-y-3">
              {profile.recognition.map(r => (
                <li key={r.title}>
                  <p className="text-[14px] text-ink-1">{r.title}</p>
                  <p className="text-[13px] leading-5 text-ink-3">{r.detail}</p>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </WindowFrame>
  );
}
