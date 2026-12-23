import { events } from './event';
import { featuredProjects } from './featured-projects';
import { open_sources } from './open-source';
import { publications } from './publication';

export const filters = {
  'all-works': 'All',
  projects: 'Projects',
  publication: 'Publications',
  'open-source': 'Open Source',
  event: 'Events',
};

export type Filter = keyof typeof filters;
type Resource = { website: string; url: string };
export type Work = {
  title: string;
  alias?: string;
  detail?: string;
  date?: string;
  publicationYear?: string;
  filters: Filter[];
  links: Resource[];
  pis?: string[];
  authors?: string;
};

const projects: Work[] = [
  ...featuredProjects.map<Work>(project => ({ ...project, filters: ['projects'] })),
  {
    title: 'χ₀',
    alias: 'kai0',
    detail: 'A Live-Stream Robotic Teamwork for Clothing Manipulation from Zero to Hero',
    date: '2025-12',
    filters: ['projects'],
    links: [
      { website: 'Project', url: '/research/kai0' },
      { website: 'Paper', url: 'https://arxiv.org/abs/2602.09021' },
    ],
    pis: ['Hongyang Li', 'Ping Luo'],
  },
  {
    title: 'OpenGO1',
    detail: 'OpenDriveLab',
    date: '2025-09',
    filters: ['projects', 'open-source'],
    links: [{ website: 'Project', url: 'https://opendrivelab.com/OpenGO1/' }],
  },
  {
    title: 'CelebA',
    detail: 'Deep Learning Face Attributes in the Wild',
    filters: ['projects'],
    links: [{ website: 'Dataset', url: 'https://mmlab.ie.cuhk.edu.hk/projects/CelebA.html' }],
    pis: ['Ping Luo'],
  },
];

function resources(links: Resource[]) {
  const unique = new Map<string, Resource>();
  for (const { website, url } of links) {
    if (!/^(https?:\/\/|\/)/.test(url)) continue;
    const key = url.startsWith('https://github.com/')
      ? url.toLowerCase()
      : url.replace('://www.arxiv.org/', '://arxiv.org/');
    if (unique.has(key)) continue;
    const label = /^(github|code)$/i.test(website) ? 'Code' : website;
    unique.set(key, { website: label, url });
  }
  const result = [...unique.values()];
  const papers = result.filter(link => link.website === 'Paper');
  if (papers.length > 1) {
    for (const paper of papers) {
      if (paper.url.includes('semanticscholar.org/')) paper.website = 'Semantic Scholar';
      if (paper.url.includes('scholar.google.')) paper.website = 'Google Scholar';
    }
  }
  return result;
}

const titleKey = (title: string) => title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const paperUrl = (work: Work) => work.links.find(link => link.website === 'Paper')?.url;

function publicationYear({ proceedings, keys }: (typeof publications)[number]) {
  // The first four digits of an arXiv ID encode YYMM, not a calendar year.
  const arxiv = proceedings.match(/\barXiv:(\d{2})\d{2}\.\d{4,5}\b/i);
  const venue = arxiv ? proceedings.replace(arxiv[0], '') : proceedings;
  return (
    venue.match(/\b(?:19|20)\d{2}\b/)?.[0] ??
    keys.find(key => /^\d{4}$/.test(key)) ??
    (arxiv ? '20' + arxiv[1] : undefined)
  );
}

export function newestFirst(a: Work, b: Work) {
  return (b.date ?? '').localeCompare(a.date ?? '');
}

function buildWorks() {
  // Match a paper and its project by title or paper URL. Distinct papers can share a codebase.
  const byTitle = new Map<string, Work>();
  const byPaper = new Map<string, Work>();

  for (const paper of publications) {
    const key = titleKey(paper.title);
    const work: Work = byTitle.get(key) ?? {
      title: paper.title,
      detail: paper.proceedings === 'none' ? undefined : paper.proceedings,
      date: publicationYear(paper),
      filters: ['publication'],
      authors: paper.authors,
      pis: paper.pis,
      links: [],
    };
    work.links = resources([...work.links, ...paper.links]);
    byTitle.set(key, work);
    const url = paperUrl(work);
    if (url) byPaper.set(url, work);
  }

  const remaining = new Set(byTitle.values());
  const entries = [...projects];
  for (const item of open_sources) {
    const pages = item.links.filter(link => ['Page', 'Blog'].includes(link.website));
    const parts = item.title.match(/^([^:]{1,25}):\s*(.*)$/);
    entries.push({
      title: parts?.[1] ?? item.id,
      detail: parts?.[2] ?? (item.title === item.id ? undefined : item.title),
      date: item.keys.find(key => /^\d{4}$/.test(key)),
      filters: ['projects', 'open-source'],
      pis: item.pis,
      links: resources([...pages, ...item.links]),
    });
  }

  for (const work of entries) {
    const url = paperUrl(work);
    const title = titleKey(work.title + (work.detail ?? ''));
    const paper =
      byTitle.get(title) ??
      (work.detail && byTitle.get(titleKey(work.detail))) ??
      (url && byPaper.get(url));
    if (!paper || !remaining.delete(paper)) continue;
    work.filters.push('publication');
    work.links = resources([...work.links, ...paper.links]);
    work.authors = paper.authors;
    work.pis ??= paper.pis;
    work.publicationYear = paper.date;
    work.date ??= paper.date;
  }

  for (const event of events) {
    entries.push({
      title: event.title,
      detail: event.location,
      date: event.date.replace('.', '-'),
      filters: ['event'],
      links: [{ website: 'Event', url: event.link }],
    });
  }
  return [...entries, ...remaining].sort(newestFirst);
}

export const works = buildWorks();
