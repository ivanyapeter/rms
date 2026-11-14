import React, { useMemo } from 'react';

export interface ParsedMarkdownBlock {
  type: 'h1' | 'h2' | 'h3' | 'ol' | 'ul' | 'p' | 'quote';
  content: string | string[];
}

/**
 * Parses raw markdown body into structured blocks (headings, lists, blockquotes, paragraphs).
 */
export function parseMarkdownBlocks(rawText: string): ParsedMarkdownBlock[] {
  const lines = rawText.split(/\r?\n/);
  const blocks: ParsedMarkdownBlock[] = [];
  let currentList: { type: 'ol' | 'ul'; items: string[] } | null = null;
  let currentParagraphLines: string[] = [];

  const flushParagraph = () => {
    if (currentParagraphLines.length > 0) {
      const text = currentParagraphLines.join(' ').trim();
      if (text) {
        blocks.push({ type: 'p', content: text });
      }
      currentParagraphLines = [];
    }
  };

  const flushList = () => {
    if (currentList && currentList.items.length > 0) {
      blocks.push({ type: currentList.type, content: currentList.items });
      currentList = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    if (trimmed.startsWith('### ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h3', content: trimmed.substring(4).trim() });
      continue;
    }

    if (trimmed.startsWith('## ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h2', content: trimmed.substring(3).trim() });
      continue;
    }

    if (trimmed.startsWith('# ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h1', content: trimmed.substring(2).trim() });
      continue;
    }

    if (trimmed.startsWith('> ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'quote', content: trimmed.substring(2).trim() });
      continue;
    }

    // Numbered list item: e.g. "1. **Title**: Description"
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numMatch) {
      flushParagraph();
      if (!currentList || currentList.type !== 'ol') {
        flushList();
        currentList = { type: 'ol', items: [] };
      }
      currentList.items.push(numMatch[2]);
      continue;
    }

    // Bullet list item: e.g. "- item" or "* item"
    const bulletMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (bulletMatch) {
      flushParagraph();
      if (!currentList || currentList.type !== 'ul') {
        flushList();
        currentList = { type: 'ul', items: [] };
      }
      currentList.items.push(bulletMatch[1]);
      continue;
    }

    if (currentList) {
      flushList();
    }

    currentParagraphLines.push(trimmed);
  }

  flushParagraph();
  flushList();

  return blocks;
}

/**
 * Parses inline formatting like **bold** and *italic* into React nodes.
 */
export function renderInlineMarkdown(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*.*?\*\*|\*.*?\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="font-semibold text-[#1F332C]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={match.index}>{token.slice(1, -1)}</em>);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

interface MarkdownRendererProps {
  content: string | string[];
  className?: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  const rawBody = useMemo(() => {
    return Array.isArray(content) ? content.join('\n\n') : String(content || '');
  }, [content]);

  const blocks = useMemo(() => {
    return parseMarkdownBlocks(rawBody);
  }, [rawBody]);

  return (
    <div className={`space-y-4 text-stone-700 text-sm md:text-base font-light leading-relaxed ${className}`}>
      {blocks.map((block, idx) => {
        if (block.type === 'h3') {
          return (
            <h3
              key={idx}
              className="font-serif text-xl sm:text-2xl md:text-3xl text-[#1F332C] mt-8 mb-3 font-medium tracking-tight"
            >
              {renderInlineMarkdown(block.content as string)}
            </h3>
          );
        }
        if (block.type === 'h2' || block.type === 'h1') {
          return (
            <h2
              key={idx}
              className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#1F332C] mt-10 mb-4 font-normal tracking-tight"
            >
              {renderInlineMarkdown(block.content as string)}
            </h2>
          );
        }
        if (block.type === 'quote') {
          return (
            <blockquote
              key={idx}
              className="border-l-4 border-[#618B7A] pl-5 py-2.5 my-6 italic text-[#1F332C] bg-stone-50/70 rounded-r-lg"
            >
              {renderInlineMarkdown(block.content as string)}
            </blockquote>
          );
        }
        if (block.type === 'ol') {
          const items = block.content as string[];
          return (
            <ol key={idx} className="space-y-3.5 my-6 list-none">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3.5 text-stone-700 leading-relaxed">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-[#618B7A]/15 text-[#618B7A] font-semibold text-xs flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="flex-1">{renderInlineMarkdown(item)}</span>
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === 'ul') {
          const items = block.content as string[];
          return (
            <ul key={idx} className="space-y-2.5 my-6 list-none pl-1">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-stone-700 leading-relaxed">
                  <span className="text-[#618B7A] text-lg leading-none mt-0.5">•</span>
                  <span className="flex-1">{renderInlineMarkdown(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        // Standard Paragraph
        return (
          <p key={idx} className="leading-relaxed text-stone-700 font-light my-3">
            {renderInlineMarkdown(block.content as string)}
          </p>
        );
      })}
    </div>
  );
};
