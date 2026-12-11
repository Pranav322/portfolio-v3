import React, { useState } from 'react';
import { IconTools } from '@tabler/icons-react';
import { WindowFrame, Tag } from '../ui/os';
import { skills } from '../helpers/Skills';

interface SkillsWindowProps {
  onClose: () => void;
}

export function SkillsWindow({ onClose }: SkillsWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  return (
    <WindowFrame
      title="Skills"
      path="~/pranav/skills"
      icon={IconTools}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={720}
      initialHeight={520}
    >
      <div className="px-5 py-6 sm:px-8 sm:py-8">
        <p className="mb-6 max-w-[520px] text-[14px] leading-[22px] text-ink-2">
          Mostly backend and data work. These are the tools I reach for, roughly in the order I use
          them.
        </p>
        <dl className="divide-y divide-line border-y border-line">
          {skills.map(group => (
            <div
              key={group.category}
              className="grid gap-2 py-4 sm:grid-cols-[180px_1fr] sm:gap-6 sm:items-baseline"
            >
              <dt className="text-[13px] text-ink-3">{group.category}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map(item => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </WindowFrame>
  );
}
