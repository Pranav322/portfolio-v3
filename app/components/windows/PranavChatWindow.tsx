import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  IconPlayerStopFilled,
  IconLoader2,
  IconMessageCircle,
  IconRefresh,
  IconArrowUp,
} from '@tabler/icons-react';
import { WindowFrame, TitleButton } from '../ui/os';
import { TurnstileWidget } from '../ui/TurnstileWidget';

interface PranavChatWindowProps {
  onClose: () => void;
}

interface Citation {
  filename: string;
  fileId?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  failed?: boolean;
}

type StreamEvent =
  | { type: 'delta'; text: string }
  | { type: 'citation'; filename: string; fileId?: string }
  | { type: 'done' }
  | { type: 'error'; code: string; message: string };

const greeting: Message = {
  role: 'assistant',
  content:
    "Ask about Pranav's work, projects or experience. Answers come from his résumé and cite their source.",
};

const suggestions = [
  "What are Pranav's strongest technical skills?",
  'Which projects best demonstrate his backend experience?',
  'Summarize his professional experience.',
];

const cleanText = (value: string) =>
  value.replace(/<\/?think>/gi, '').replace(/<\/?reasoning>/gi, '');

export function PranavChatWindow({ onClose }: PranavChatWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    fetch('/api/pranav/session', { cache: 'no-store' })
      .then(response => response.json())
      .then(data => setIsVerified(Boolean(data.verified)))
      .catch(() => setIsVerified(false))
      .finally(() => setIsCheckingSession(false));
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const updateLastAssistant = useCallback((update: (message: Message) => Message) => {
    setMessages(previous => {
      const next = [...previous];
      const index = next.length - 1;
      if (index >= 0 && next[index].role === 'assistant') next[index] = update(next[index]);
      return next;
    });
  }, []);

  const consumeStream = async (response: Response) => {
    if (!response.body) throw new Error('Streaming is unavailable');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let failed = false;

    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() || '';

      for (const block of blocks) {
        const data = block
          .split('\n')
          .find(line => line.startsWith('data:'))
          ?.slice(5)
          .trim();
        if (!data) continue;
        const streamEvent = JSON.parse(data) as StreamEvent;

        if (streamEvent.type === 'delta') {
          updateLastAssistant(message => ({
            ...message,
            content: cleanText(message.content + streamEvent.text),
          }));
        } else if (streamEvent.type === 'citation') {
          updateLastAssistant(message => {
            const citations = message.citations ?? [];
            const duplicate = citations.some(
              citation =>
                citation.filename === streamEvent.filename && citation.fileId === streamEvent.fileId
            );
            return duplicate
              ? message
              : {
                  ...message,
                  citations: [
                    ...citations,
                    { filename: streamEvent.filename, fileId: streamEvent.fileId },
                  ],
                };
          });
        } else if (streamEvent.type === 'error') {
          failed = true;
          updateLastAssistant(message => ({
            ...message,
            content: streamEvent.message,
            citations: [],
            failed: true,
          }));
          setStatus(streamEvent.message);
        }
      }
      if (done) break;
    }
    return failed;
  };

  const sendMessage = async (suggestedMessage?: string) => {
    const userMessage = (suggestedMessage ?? input).trim();
    if (!userMessage || isLoading || !isVerified) return;

    const history = messages.map(({ role, content }) => ({ role, content }));
    setInput('');
    setStatus('Pranav AI is thinking…');
    setMessages(previous => [
      ...previous,
      { role: 'user', content: userMessage },
      { role: 'assistant', content: '' },
    ]);
    setIsLoading(true);
    abortRef.current = new AbortController();

    try {
      const response = await fetch('/api/pranav/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history }),
        signal: abortRef.current.signal,
      });

      if (response.status === 401) {
        setIsVerified(false);
        throw new Error('Your verification expired. Please verify again.');
      }
      if (response.status === 429) throw new Error('Chat limit reached. Please try again later.');
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to get a response.');
      }

      const failed = await consumeStream(response);
      if (!failed) setStatus('Answer complete.');
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        updateLastAssistant(message => ({
          ...message,
          content: message.content || 'Response stopped.',
          failed: true,
        }));
        setStatus('Response stopped.');
      } else {
        const message = error instanceof Error ? error.message : 'Pranav AI is unavailable.';
        updateLastAssistant(previous => ({ ...previous, content: message, failed: true }));
        setStatus(message);
      }
    } finally {
      setIsLoading(false);
      abortRef.current = null;
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    abortRef.current?.abort();
    setMessages([greeting]);
    setInput('');
    setStatus('Chat cleared.');
  };

  return (
    <WindowFrame
      title="Pranav AI"
      path="~/pranav/ask"
      icon={IconMessageCircle}
      onClose={onClose}
      isMaximized={isMaximized}
      onToggleMaximize={() => setIsMaximized(m => !m)}
      initialWidth={680}
      initialHeight={600}
      scroll={false}
      actions={
        isVerified && messages.length > 1 ? (
          <TitleButton label="Clear chat" onClick={clearChat}>
            <IconRefresh size={16} stroke={1.5} />
          </TitleButton>
        ) : null
      }
    >
      {isCheckingSession ? (
        <div className="flex flex-1 items-center justify-center gap-2 text-[13px] text-ink-3">
          <IconLoader2 className="animate-spin" size={16} stroke={1.5} />
          Checking access
        </div>
      ) : !isVerified ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 p-6 text-center">
          <div>
            <h2 className="text-[15px] font-medium text-ink-1">Quick check before you chat</h2>
            <p className="mt-1 max-w-[340px] text-[13px] leading-5 text-ink-3">
              It keeps bots from running up the bill on the Azure model behind this.
            </p>
          </div>
          <TurnstileWidget onVerified={() => setIsVerified(true)} />
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto custom-scrollbar mobile-hide-scrollbar px-4 py-5 sm:px-6">
            <div className="mx-auto max-w-[560px] space-y-4">
              {messages.map((message, index) =>
                message.role === 'user' ? (
                  <div key={index} className="flex justify-end">
                    <p className="max-w-[85%] whitespace-pre-wrap rounded-xl bg-os-raised px-3.5 py-2.5 text-[14px] leading-[22px] text-ink-1">
                      {message.content}
                    </p>
                  </div>
                ) : (
                  <div key={index} className="max-w-[92%]">
                    {message.content ? (
                      <p
                        className={`whitespace-pre-wrap text-[14px] leading-[22px] ${
                          message.failed ? 'text-[#e5484d]' : 'text-ink-2'
                        }`}
                      >
                        {cleanText(message.content)}
                      </p>
                    ) : (
                      <span className="flex items-center gap-2 text-[13px] text-ink-3">
                        <IconLoader2 size={14} stroke={1.5} className="animate-spin" />
                        Reading the résumé
                      </span>
                    )}
                    {message.citations && message.citations.length > 0 && (
                      <p className="mt-2 font-mono text-xs text-ink-3">
                        Source: {message.citations.map(c => c.filename).join(', ')}
                      </p>
                    )}
                  </div>
                )
              )}
              {messages.length === 1 && (
                <ul className="space-y-1 pt-2">
                  {suggestions.map(suggestion => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => sendMessage(suggestion)}
                        className="w-full rounded-lg border border-line px-3 py-2 text-left text-[13px] text-ink-2 hover:bg-os-card hover:text-ink-1 transition-colors duration-150"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="shrink-0 border-t border-line p-3">
            <div className="mx-auto flex max-w-[560px] items-center gap-2 rounded-xl border border-line bg-os-sunk p-1.5 pl-3 focus-within:border-ink-3 transition-colors duration-150">
              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={1000}
                onChange={event => setInput(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask about Pranav"
                aria-label="Message Pranav AI"
                className="h-8 flex-1 bg-transparent text-[14px] text-ink-1 placeholder:text-ink-3 focus:outline-none"
                disabled={isLoading}
              />
              {isLoading ? (
                <button
                  type="button"
                  onClick={() => abortRef.current?.abort()}
                  aria-label="Stop response"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-os-raised text-ink-1 hover:bg-[#2e2e31] transition-colors duration-150"
                >
                  <IconPlayerStopFilled size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-[#141415] hover:brightness-110 active:scale-[0.97] disabled:bg-os-raised disabled:text-ink-3 transition-[filter,transform,background-color] duration-150"
                >
                  <IconArrowUp size={16} stroke={2} />
                </button>
              )}
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {status}
            </p>
          </div>
        </>
      )}
    </WindowFrame>
  );
}
