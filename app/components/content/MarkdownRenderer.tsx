'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  return (
    <div className={cn('markdown-content', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children, ...props }) => {
            const id = children?.toString().toLowerCase().replace(/\s+/g, '-').substring(0, 50);
            return <h2 id={id} {...props}>{children}</h2>;
          },
          h3: ({ children, ...props }) => {
            const id = children?.toString().toLowerCase().replace(/\s+/g, '-').substring(0, 50);
            return <h3 id={id} {...props}>{children}</h3>;
          },
          code: ({ className, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match;
            return isInline ? (
              <code className="font-mono text-sm bg-accent-light text-accent px-1.5 py-0.5 rounded" {...props}>
                {children}
              </code>
            ) : (
              <div className="relative">
                <pre className="bg-bg-tertiary p-4 rounded-lg overflow-x-auto my-6">
                  <code className="font-mono text-sm text-text-primary" {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
