import React, { Fragment, ReactNode, useState } from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { tokenizeLine, TokenType } from '../utils/highlightCode';

interface CodeBlockProps {
  code: string;
  label?: string;
  meta?: string;
  lineNumbers?: boolean;
  copyable?: boolean;
  activeLine?: number;
  renderBlank?: () => ReactNode;
  className?: string;
}

const tokenClass: Record<TokenType, string> = {
  keyword: 'text-purple-400 font-semibold',
  string: 'text-emerald-300',
  comment: 'italic text-zinc-500',
  tag: 'text-sky-400',
  attr: 'text-amber-300',
  fn: 'text-blue-400 font-medium',
  number: 'text-orange-400',
  punct: 'text-zinc-400',
  plain: 'text-zinc-200',
  blank: '',
};

export function CodeBlock({
  code,
  label,
  meta,
  lineNumbers = false,
  copyable = false,
  activeLine,
  renderBlank,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.replace('__BLANK__', ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={twMerge('overflow-hidden rounded-xl bg-zinc-950 ring-1 ring-white/10 shadow-lg', className)}>
      {(label || copyable || meta) && (
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/60 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <span aria-hidden className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </span>
            {label && <span className="font-mono text-xs text-zinc-400">{label}</span>}
          </div>
          <div className="flex items-center gap-3">
            {meta && <span className="text-xs text-zinc-500">{meta}</span>}
            {copyable && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 transition-colors duration-150 hover:bg-white/10 hover:text-white"
              >
                {copied ? <CheckIcon className="h-3.5 w-3.5 text-emerald-400" /> : <CopyIcon className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-zinc-200">
        <code className="block min-w-max">
          {lines.map((line, i) => (
            <span
              key={i}
              className={`flex border-l-2 pr-6 transition-colors duration-200 ${
                activeLine === i ? 'border-blue-500 bg-blue-500/10' : 'border-transparent'
              }`}
            >
              {lineNumbers && (
                <span aria-hidden className="w-8 shrink-0 select-none pr-3 text-right text-zinc-600">
                  {i + 1}
                </span>
              )}
              <span className={lineNumbers ? 'pl-2' : 'pl-0'}>
                {tokenizeLine(line).map((token, j) =>
                  token.type === 'blank' ? (
                    <Fragment key={j}>{renderBlank?.()}</Fragment>
                  ) : (
                    <span key={j} className={tokenClass[token.type]}>
                      {token.text}
                    </span>
                  )
                )}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
