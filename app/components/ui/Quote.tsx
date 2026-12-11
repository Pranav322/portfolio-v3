export function Quote() {
  return (
    <figure className="absolute top-4 right-4 hidden lg:block max-w-[340px] rounded-xl border border-white/10 bg-black/35 backdrop-blur-xl px-4 py-3">
      <blockquote className="text-[13px] leading-5 text-ink-2">
        &ldquo;Some people never go crazy. What truly horrible lives they must lead.&rdquo;
      </blockquote>
      <figcaption className="mt-2 font-mono text-xs text-ink-3">Charles Bukowski</figcaption>
    </figure>
  );
}
