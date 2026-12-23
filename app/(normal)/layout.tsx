import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import '../globals.css';

const navigation = [
  { title: 'About Us', href: '/about-us' },
  { title: 'Research', href: '/research' },
  { title: 'Member', href: '/member' },
  { title: 'Join', href: '/about-us#career', className: 'hidden md:block' },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <header>
        <nav className="fixed z-20 mx-3 my-6 flex flex-wrap gap-1.5 max-sm:[&>a]:px-2 sm:mx-6 sm:gap-3">
          <Button asChild className="group bg-background text-foreground hover:bg-white">
            <Link href="/">
              <Image
                src="/logo/HKU_MMLAB.png"
                alt="MMLab"
                width={24}
                height={24}
                className="transition delay-100 duration-200 group-hover:scale-125"
              />
            </Link>
          </Button>
          {navigation.map(({ title, href, className }) => (
            <Button
              asChild
              key={href}
              className={cn(
                'bg-background text-foreground hover:bg-mred hover:text-white',
                className
              )}
            >
              <Link href={href}>{title}</Link>
            </Button>
          ))}
        </nav>
        <Link
          href="#"
          aria-label="Back to top"
          className="fixed right-6 bottom-6 z-20 rounded-full bg-background p-2 text-foreground hover:bg-mred hover:text-background"
        >
          <ChevronsUp strokeWidth={1.5} />
        </Link>
      </header>
      {children}
    </div>
  );
}
