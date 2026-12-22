// Small pieces of markup that the message files use inside sentences.

export function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-[0.85em] text-paper">{children}</code>;
}

export function Link({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} rel={external ? "noreferrer" : undefined} className="underline underline-offset-2 hover:text-ink">
      {children}
    </a>
  );
}
