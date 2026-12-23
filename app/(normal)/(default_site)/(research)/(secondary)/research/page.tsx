import type { Metadata } from 'next';
import Image from 'next/image';
import { FadeIn } from '@/components/animation/fade-in';
import { ResearchHighlights } from '@/components/research-highlights';
import { ResearchWorks } from '@/components/research-works';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Research | MMLab',
  description: 'Multimedia Laboratory',
  keywords: ['Research', 'MMLab', 'Multimedia Laboratory', 'HKU', 'CUHK', 'NTU'],
};

export default function ResearchPage() {
  return (
    <main>
      <div className="relative flex h-svh items-center justify-center bg-gradient-to-br from-mblue via-morange to-mred bg-fixed">
        <Image
          src="https://ik.imagekit.io/mmlab/rMmibFe4czY.jpg"
          alt=""
          fill
          className="object-cover bg-gradient-loading select-none"
        />
        <h1 className="relative w-full max-w-7xl px-6 text-t0 font-bold text-white xl:px-0">
          <FadeIn>Research</FadeIn>
        </h1>
      </div>

      <ResearchHighlights />
      <div className="px-6">
        <ResearchWorks />
        <Separator className="mx-auto mt-20 max-w-7xl" />
      </div>
    </main>
  );
}
