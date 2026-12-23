'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

export default function TextTip({
  html,
  tipList,
  offset = 0,
}: {
  html: string;
  tipList: Record<number, { content: ReactNode; link?: string }>;
  offset?: number;
}) {
  const tips = Object.entries(tipList);
  const content = html.replace(/<sup>(\d+|,)<\/sup>/g, (mark, num) =>
    num === ',' || tipList[Number(num)]
      ? `<sup class="hidden xl:inline-block">${num === ',' ? ',' : Number(num) + offset}</sup>`
      : mark
  );

  return (
    <div className="relative flex justify-center px-6">
      <div className="w-full max-w-3xl">
        <div className="overflow-hidden" dangerouslySetInnerHTML={{ __html: content }} />
      </div>

      {/* Tips sidebar - absolute positioned to not affect centering */}
      {tips.length > 0 && (
        <div className="hidden xl:block absolute right-0 top-0 w-48 pl-6 text-xs">
          {tips.map(([num, tip]) => {
            const label = (
              <>
                <sup>{Number(num) + offset}</sup> {tip.content}
              </>
            );
            return (
              <div key={num} className="mt-1.5">
                {tip.link ? (
                  <Link className="animated-underline" href={tip.link} target="_blank">
                    {label}
                  </Link>
                ) : (
                  label
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
