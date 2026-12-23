import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Link as LinkIcon, Slash } from 'lucide-react';
import { FadeIn } from '@/components/animation/fade-in';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { members, pis, type ProfileLink } from '@/data/member';

export const metadata: Metadata = {
  title: 'Member | MMLab',
  description: 'Multimedia Laboratory',
  keywords: ['Member', 'MMLab', 'Multimedia Laboratory', 'HKU', 'CUHK', 'NTU'],
};

const paths = [
  { title: 'MMLab', href: '/' },
  { title: 'About Us', href: '/about-us' },
  { title: 'Member', href: '/about-us#member' },
];

const facultyOrder = new Map(pis.map((pi, index) => [pi.name, index]));
const students = members
  .filter(member => !member.keys.includes('Alumni'))
  .sort(
    (a, b) =>
      (facultyOrder.get(a.pi[0]) ?? pis.length) - (facultyOrder.get(b.pi[0]) ?? pis.length) ||
      (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) ||
      Number(b.keys[0] ?? 0) - Number(a.keys[0] ?? 0)
  );

const groups = [
  { title: 'Student', people: students },
  { title: 'Alumni', people: members.filter(member => member.keys.includes('Alumni')) },
];

function SectionTitle({ title }: { title: string }) {
  const id = title.toLowerCase();
  return (
    <FadeIn>
      <h2 className="mt-20 text-t1 font-bold">
        <Link href={'#' + id} id={id} className="group flex scroll-mt-32 items-center">
          {title}
          <LinkIcon className="ml-6 hidden size-10 group-hover:block" aria-hidden="true" />
        </Link>
      </h2>
    </FadeIn>
  );
}

function Portrait({ name, img }: { name: string; img: string }) {
  return (
    <AspectRatio ratio={1}>
      <Image
        src={img}
        alt={name}
        fill
        className="size-full rounded-md object-cover bg-gradient-loading"
      />
    </AspectRatio>
  );
}

function ProfileLinks({ links }: { links: ProfileLink[] }) {
  return links.map(({ icon, link }) => (
    <Link key={icon} href={link} target="_blank" className="group size-8">
      <Image
        src={'/icon/' + icon + '.svg'}
        alt={icon}
        width={32}
        height={32}
        className="size-full transition duration-200 group-hover:scale-125"
      />
    </Link>
  ));
}

export default function MemberPage() {
  return (
    <main>
      <div className="flex h-72 justify-center bg-gradient-landing bg-fixed px-6">
        <div className="flex w-full max-w-7xl flex-col justify-end gap-6 pb-10">
          <FadeIn>
            <Breadcrumb>
              <BreadcrumbList>
                {paths.map(({ title, href }) => (
                  <Fragment key={href}>
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link
                          href={href}
                          className="animated-underline text-white hover:text-white"
                        >
                          {title}
                        </Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator>
                      <Slash className="text-white" />
                    </BreadcrumbSeparator>
                  </Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </FadeIn>
          <FadeIn>
            <h1 className="text-t1 font-bold text-white">All Members</h1>
          </FadeIn>
        </div>
      </div>

      <div className="flex justify-center px-6 2xl:justify-evenly">
        <div className="hidden w-48 3xl:block">
          <nav className="sticky top-64 mt-20 flex flex-col gap-3" aria-label="Member sections">
            {['Faculty', ...groups.map(group => group.title)].map(title => (
              <FadeIn key={title}>
                <Link
                  href={'#' + title.toLowerCase()}
                  className="flex items-center border-l-4 border-mgray pl-4 text-xl font-bold text-mgray hover:border-mred hover:text-mred"
                >
                  {title}
                </Link>
              </FadeIn>
            ))}
          </nav>
        </div>
        <div className="flex w-full max-w-7xl flex-col">
          <SectionTitle title="Faculty" />
          {pis.map(pi => (
            <FadeIn key={pi.id}>
              <div className="mt-20 flex flex-col justify-between gap-10 md:flex-row md:gap-20">
                <div className="flex-1/3 md:max-w-64">
                  <Portrait name={pi.name} img={pi.img} />
                </div>
                <div className="flex flex-2/3 scroll-mt-32 flex-col gap-6" id={pi.id}>
                  <h3 className="text-t1 font-bold">{pi.name}</h3>
                  <span>{pi.title}</span>
                  <p className="member_bio" dangerouslySetInnerHTML={{ __html: pi.bio }} />
                  <div className="flex flex-wrap gap-6">
                    <ProfileLinks links={pi.links} />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
          <Separator className="mt-20" />

          {groups.map(({ title, people }) => (
            <Fragment key={title}>
              <SectionTitle title={title} />
              <FadeIn>
                <div className="mt-20 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
                  {people.map(member => (
                    <div className="flex flex-col gap-3" key={member.name}>
                      <Portrait name={member.name} img={member.img} />
                      <span className="text-xl font-bold">{member.name}</span>
                      {member.title && <span>{member.title}</span>}
                      <div className="flex flex-wrap gap-1 text-sm text-mgray">
                        <span>Supervised by:</span>
                        {member.pi.map((pi, index) => (
                          <Fragment key={pi}>
                            {index > 0 && <span aria-hidden="true">|</span>}
                            <Link
                              href={'#' + pi.toLowerCase().replace(/ /g, '_')}
                              className="animated-underline"
                            >
                              {pi}
                            </Link>
                          </Fragment>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <ProfileLinks links={member.links} />
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <Separator className="mt-20" />
            </Fragment>
          ))}
        </div>
        <div className="hidden w-48 3xl:block" />
      </div>
    </main>
  );
}
