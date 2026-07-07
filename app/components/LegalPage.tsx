import Image from 'next/image';
import Link from 'next/link';
import { getContent, getContentUpdatedAt, getSettings } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale, formatLocaleDate, rootLocalePath } from '@/lib/locales';

type Block =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

/**
 * Parses the admin-edited body: lines starting with "## " become section
 * headings, lines starting with "- " become bullet lists, blank lines
 * separate paragraphs.
 */
function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length > 0) {
      blocks.push({ type: 'list', items: list });
      list = [];
    }
  };

  for (const rawLine of body.replace(/\r\n/g, '\n').split('\n')) {
    const line = rawLine.trim();
    if (line.length === 0) {
      flushParagraph();
      flushList();
    } else if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'heading', text: line.slice(3) });
    } else if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2));
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();

  return blocks;
}

/** Shared layout for the /terms and /privacy pages, driven by content keys. */
export async function LegalPage({
  prefix,
  locale = defaultLocale,
}: {
  prefix: 'terms' | 'privacy';
  locale?: Locale;
}) {
  const [settings, content, updatedAt] = await Promise.all([
    getSettings(),
    getContent(locale),
    getContentUpdatedAt(prefix, locale),
  ]);
  const blocks = parseBody(content[`${prefix}.body`]);

  return (
    <main className="bg-legal min-h-screen px-[clamp(18px,5vw,64px)] pt-7 pb-19">
      <header className="mx-auto flex max-w-230 items-center justify-between max-[640px]:flex-col max-[640px]:items-start">
        <Link
          className="flex min-w-max items-center gap-2.75"
          href={rootLocalePath(locale)}
          aria-label={`${settings.businessName} home`}
        >
          <Image src="/logo.svg" alt="" width={52} height={52} priority />
          <span>
            <strong className="block font-display text-[1.02rem] leading-[1.05]">
              {settings.businessName}
            </strong>
            <small className="mt-0.75 block text-[0.72rem] font-extrabold uppercase text-ink-soft">
              {settings.tagline}
            </small>
          </span>
        </Link>
        <Link
          className="inline-flex min-h-11.5 items-center rounded-full bg-ink px-4.5 font-black text-white"
          href={rootLocalePath(locale)}
        >
          {content['legal.backHome']}
        </Link>
      </header>

      <article className="mx-auto mt-10.5 max-w-230 rounded-[34px] border border-white/92 bg-white/86 p-[clamp(30px,6vw,58px)] shadow-brand">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] font-[950] uppercase text-green-deep">
          <span>{content[`${prefix}.badge`]}</span>
          {updatedAt && (
            <time
              className="rounded-full border border-green-deep/10 bg-green-deep/6 px-3 py-1 text-[0.72rem] tracking-wide text-ink-soft"
              dateTime={updatedAt.toISOString().slice(0, 10)}
            >
              {formatLocaleDate(updatedAt, locale)}
            </time>
          )}
        </p>
        <h1 className="max-w-195 font-display text-[clamp(2.6rem,6vw,5.2rem)]">
          {content[`${prefix}.title`]}
        </h1>
        {blocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <h2
                key={index}
                className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === 'list') {
            return (
              <ul key={index} className="pl-[1.2rem]">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="leading-[1.8] text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            );
          }
          return (
            <p key={index} className="leading-[1.8] text-ink-soft">
              {block.text}
            </p>
          );
        })}
      </article>
    </main>
  );
}
