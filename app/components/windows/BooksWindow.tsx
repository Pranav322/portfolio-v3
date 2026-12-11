import { useState } from 'react';
import Image from 'next/image';
import { IconBook, IconArrowLeft, IconArrowUpRight } from '@tabler/icons-react';
import { WindowFrame, TextLink } from '../ui/os';

interface BooksWindowProps {
  onClose: () => void;
}

interface Book {
  title: string;
  author: string;
  path: string;
  coverImage: string;
}

const books: Book[] = [
  {
    title: 'Women',
    author: 'Charles Bukowski',
    path: '/books/Women-CharlesBukowski.pdf',
    coverImage: '/books/covers/bukowski.jpeg',
  },
  {
    title: 'No Longer Human',
    author: 'Osamu Dazai',
    path: '/books/no-osamu.pdf',
    coverImage: '/books/covers/nolongercover.jpg',
  },
  {
    title: 'A Thousand Splendid Suns',
    author: 'Khaled Hosseini',
    // File name is capitalised on disk; Vercel paths are case-sensitive
    path: '/books/Thousand-khaled.pdf',
    coverImage: '/books/covers/thousand.jpg',
  },
  {
    title: 'God Is Not Great',
    author: 'Christopher Hitchens',
    path: '/books/godisnotgreat.pdf',
    coverImage: '/books/covers/godisnotgreat-cover.jpeg',
  },
];

export function BooksWindow({ onClose }: BooksWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [open, setOpen] = useState<Book | null>(null);

  return (
    <WindowFrame
      title={open ? open.title : 'Books'}
      path={open ? `~/pranav/books/${open.path.split('/').pop()}` : '~/pranav/books'}
      icon={IconBook}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={820}
      initialHeight={620}
      scroll={!open}
    >
      {open ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-10 shrink-0 items-center justify-between border-b border-line px-3">
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[13px] text-ink-2 hover:bg-os-raised hover:text-ink-1 transition-colors duration-150"
            >
              <IconArrowLeft size={16} stroke={1.5} />
              Shelf
            </button>
            <TextLink href={open.path} icon={IconArrowUpRight} newTab>
              Open in new tab
            </TextLink>
          </div>
          <object data={open.path} type="application/pdf" className="min-h-0 w-full flex-1">
            <iframe src={open.path} title={open.title} className="h-full w-full border-none" />
          </object>
        </div>
      ) : (
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <p className="mb-6 max-w-[480px] text-[14px] leading-[22px] text-ink-2">
            Books I keep going back to. Pick one to read it here.
          </p>
          <ul className="grid gap-x-6 gap-y-8 grid-cols-[repeat(auto-fill,minmax(140px,1fr))]">
            {books.map(book => (
              <li key={book.title}>
                <button
                  type="button"
                  onClick={() => setOpen(book)}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-os-raised shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 ease-out group-hover:-translate-y-1">
                    <Image
                      src={book.coverImage}
                      alt={`${book.title} cover`}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[13px] leading-5 text-ink-1 group-hover:text-accent transition-colors duration-150">
                    {book.title}
                  </p>
                  <p className="text-xs text-ink-3">{book.author}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </WindowFrame>
  );
}
