import { GLOSSARY } from '../data/glossary';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const names = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const pattern = new RegExp(`\\b(${names.join('|')})\\b`, 'i');

/** Escapes `text` and wraps the first glossary word in it with a hover/tap meaning. Use with `set:html`. */
export function withTerms(text: string): string {
  const match = text.match(pattern);
  if (!match || match.index === undefined) return escape(text);
  const word = match[0];
  const meaning = GLOSSARY[word.toLowerCase()];
  const at = match.index;
  return (
    escape(text.slice(0, at)) +
    `<span class="group relative cursor-help font-bold text-amber underline decoration-dotted underline-offset-4" tabindex="0">${escape(word)}<span role="tooltip" class="absolute bottom-full left-0 z-10 mb-2 hidden w-64 max-w-[80vw] rounded-xs border border-brand-edge bg-brand-deep p-3 text-sm leading-body font-normal tracking-normal text-ink-bright normal-case not-italic group-hover:block group-focus:block">${escape(meaning)}</span></span>` +
    escape(text.slice(at + word.length))
  );
}
