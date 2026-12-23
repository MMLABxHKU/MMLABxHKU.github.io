'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { FadeIn } from '@/components/animation/fade-in';
import { filters, newestFirst, works, type Filter, type Work } from '@/data/research-works';
import { cn } from '@/lib/utils';

const pageSize = 10;
const categories = Object.keys(filters) as Filter[];
const pageButton =
  'cursor-pointer rounded-full border p-2 enabled:hover:text-mred disabled:cursor-default disabled:opacity-30';

function searchText(value: string) {
  return value.toLowerCase().replace(/[-\s]+/g, '');
}

const searchIndex = works.map(({ title, alias, detail, authors, pis }) =>
  searchText([title, alias, detail, authors, pis?.join(' ')].join('|'))
);

function WorkRow({ work }: { work: Work }) {
  const primary = work.links[0];
  return (
    <li className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[6rem_1fr] lg:grid-cols-[7rem_1fr_16rem] lg:gap-6">
      <div className="pt-1 text-sm font-medium tabular-nums text-neutral-500 empty:max-sm:hidden">
        {work.date && <time dateTime={work.date}>{work.date.replace('-', '.')}</time>}
      </div>
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <h3 className="text-xl font-semibold text-pretty">
          {primary ? (
            <a
              href={primary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mred"
            >
              {work.title}
            </a>
          ) : (
            work.title
          )}
        </h3>
        {work.detail && <p className="mt-1.5 text-pretty text-neutral-600">{work.detail}</p>}
        {!!work.pis?.length && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500">
            {work.pis.map(pi => (
              <Link
                key={pi}
                href={'/about-us/#' + pi.toLowerCase().replace(/ /g, '_')}
                className="animated-underline hover:text-mred"
              >
                {pi}
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium sm:col-start-2 lg:col-start-3 lg:justify-end">
        {work.links.map(link => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-mred"
          >
            {link.website}
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
        ))}
      </div>
    </li>
  );
}

export function ResearchWorks() {
  const section = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>('all-works');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  // Keep the existing Research deep links working after consolidating the sections.
  function followHash() {
    const category = categories.find(key => location.hash === '#' + key);
    if (!category) return;
    setFilter(category);
    setQuery('');
    setPage(0);
  }

  useEffect(() => {
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  const term = searchText(query.trim());
  const results = works.flatMap((work, index) => {
    if (filter !== 'all-works' && !work.filters.includes(filter)) return [];
    const date = filter === 'publication' ? (work.publicationYear ?? work.date) : work.date;
    if (!searchIndex[index].includes(term) && !date?.replace('-', '.').includes(term)) return [];
    return date === work.date ? [work] : [{ ...work, date }];
  });
  if (filter === 'publication') results.sort(newestFirst);
  const start = page * pageSize;

  function movePage(delta: number) {
    setPage(page + delta);
    section.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <section
      id="all-works"
      ref={section}
      aria-labelledby="works-title"
      tabIndex={-1}
      className="mx-auto mt-32 max-w-7xl scroll-mt-32 outline-none lg:mt-28"
    >
      <FadeIn>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="works-title" className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Explore All Works
          </h2>
          <label className="flex items-center gap-3 rounded-lg border border-neutral-300 bg-white px-4 py-3 focus-within:border-mred md:w-72">
            <Search className="size-5 shrink-0 text-neutral-500" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search works"
              placeholder="Search works"
              value={query}
              onChange={event => {
                setQuery(event.target.value);
                setPage(0);
              }}
              className="min-w-0 flex-1 outline-none"
            />
          </label>
        </div>
        <div
          className="mt-8 flex flex-wrap justify-between gap-x-2 border-b border-neutral-300 sm:justify-start sm:gap-x-8"
          role="group"
          aria-label="Filter works"
        >
          {categories.map(key => (
            <button
              key={key}
              type="button"
              id={key === 'all-works' ? undefined : key}
              aria-pressed={key === filter}
              onFocus={() => {
                if (location.hash === '#' + key && filter !== key) followHash();
              }}
              onClick={() => {
                setFilter(key);
                setPage(0);
                history.replaceState(null, '', '#' + key);
              }}
              className={cn(
                'cursor-pointer scroll-mt-56 border-b-2 py-3 text-[13px] font-semibold hover:text-mred sm:text-base',
                key === filter ? 'border-mred' : 'border-transparent text-neutral-500'
              )}
            >
              {filters[key]}
            </button>
          ))}
        </div>
        <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
          {results.slice(start, start + pageSize).map(work => (
            <WorkRow key={work.title} work={work} />
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 py-5 text-sm">
          <p role="status" className="tabular-nums text-neutral-600">
            {results.length
              ? `${start + 1}–${Math.min(start + pageSize, results.length)} of ${results.length}`
              : 'No matching works'}
          </p>
          {results.length > pageSize && (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous page"
                disabled={page === 0}
                onClick={() => movePage(-1)}
                className={pageButton}
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next page"
                disabled={start + pageSize >= results.length}
                onClick={() => movePage(1)}
                className={pageButton}
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4 font-semibold">
          <Link href="/publication" className="flex items-center gap-2 hover:text-mred">
            All publications <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
          <Link href="/open-source" className="flex items-center gap-2 hover:text-mred">
            Projects &amp; datasets <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
