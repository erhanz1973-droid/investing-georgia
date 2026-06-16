interface BlogContentProps {
  children: React.ReactNode;
}

export function BlogContent({ children }: BlogContentProps) {
  return (
    <article className="prose prose-zinc max-w-none prose-headings:font-display prose-headings:text-navy prose-a:text-gold">
      {children}
    </article>
  );
}
