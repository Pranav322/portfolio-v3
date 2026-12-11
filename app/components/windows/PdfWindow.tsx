import { useState } from 'react';
import { IconFileText, IconDownload } from '@tabler/icons-react';
import { WindowFrame, TitleButton } from '../ui/os';

interface PdfWindowProps {
  onClose: () => void;
  filePath: string; // e.g., '/backend_dev.pdf'
}

export function PdfWindow({ onClose, filePath }: PdfWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const fileName = filePath.split('/').pop() ?? 'resume.pdf';

  return (
    <WindowFrame
      title="Résumé"
      path={`~/pranav/${fileName}`}
      icon={IconFileText}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={920}
      initialHeight={700}
      scroll={false}
      actions={
        <TitleButton label="Download" onClick={() => window.open(filePath, '_blank')}>
          <IconDownload size={16} stroke={1.5} />
        </TitleButton>
      }
    >
      <object data={filePath} type="application/pdf" className="min-h-0 w-full flex-1 bg-os-sunk">
        <iframe src={filePath} title="Résumé" className="h-full w-full border-none" />
        <p className="p-6 text-[13px] text-ink-2">
          This browser can&apos;t show PDFs inline.{' '}
          <a href={filePath} className="text-accent underline underline-offset-2">
            Download the résumé
          </a>
        </p>
      </object>
    </WindowFrame>
  );
}
