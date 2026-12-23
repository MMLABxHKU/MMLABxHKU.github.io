'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/animation/fade-in';
import { cn } from '@/lib/utils';
import { featuredProjects } from '@/data/featured-projects';

function ProjectVideo({ preview, alt }: { preview: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && !reducedMotion) {
      // Keep the poster visible if the browser blocks autoplay.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, reducedMotion]);

  return (
    <video
      ref={ref}
      src={`${preview}.mp4`}
      poster={`${preview}.jpg`}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="none"
      className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
    />
  );
}

export function ResearchHighlights({ onHomepage = false }: { onHomepage?: boolean }) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className={cn('px-6 pt-32 sm:pt-24 lg:pt-28', onHomepage && 'pb-20 lg:pb-28')}
    >
      <FadeIn>
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-y-10 lg:gap-y-14">
          <h2
            id="highlights-title"
            className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {onHomepage ? 'Research Highlights' : 'Featured Projects'}
          </h2>
          {onHomepage && (
            <Link
              href="/research#all-works"
              className="group order-last flex items-center gap-2 font-semibold hover:text-mred sm:order-none sm:pb-1"
            >
              Explore All Works
              <ArrowRight
                aria-hidden="true"
                className="size-5 transition-transform group-hover:translate-x-1"
              />
            </Link>
          )}
          <div className="grid w-full gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
            {featuredProjects.map(project => (
              <a
                key={project.title}
                href={project.links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mred"
              >
                <div className="aspect-video overflow-hidden rounded-xl bg-muted">
                  <ProjectVideo preview={project.preview} alt={project.alt} />
                </div>
                <h3 className="mt-5 flex items-center justify-between gap-2 text-2xl font-bold transition-colors group-hover:text-mred xl:text-3xl">
                  {project.title}
                  <ArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
                </h3>
                <p className="mt-3 text-pretty leading-relaxed text-neutral-600">
                  {project.detail}
                </p>
                <time
                  dateTime={project.date}
                  className="mt-auto pt-4 text-sm font-medium tabular-nums text-neutral-500"
                >
                  {project.date.replace('-', '.')}
                </time>
              </a>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
