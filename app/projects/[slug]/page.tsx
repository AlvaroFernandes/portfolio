import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowLeft, BsBoxArrowUpRight, BsGithub } from "react-icons/bs";
import { caseStudies } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const title = `${study.title} case study | Alvaro Augusto Fernandes`;
  return {
    title,
    description: study.tagline,
    alternates: { canonical: `/projects/${study.slug}/` },
    openGraph: { title, description: study.tagline, url: `/projects/${study.slug}/` },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-medium">{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 leading-7 text-gray-700 dark:text-white/75">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <main className="mx-auto mb-28 max-w-[48rem] px-4">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-red-700 dark:text-white/60 dark:hover:text-red-400"
      >
        <BsArrowLeft /> All projects
      </Link>

      <header className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-red-800 dark:text-red-400">
          Case study · {study.status}
        </p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">{study.title}</h1>
        <p className="mt-4 text-lg leading-8 text-gray-700 dark:text-white/75">{study.tagline}</p>
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Role</dt>
            <dd className="text-gray-700 dark:text-white/75">{study.role}</dd>
          </div>
          <div>
            <dt className="font-semibold">Timeline</dt>
            <dd className="text-gray-700 dark:text-white/75">{study.period}</dd>
          </div>
        </dl>
        {(study.githubUrl || study.liveUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                data-umami-event="Open project live site"
                data-umami-event-project={study.title}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-2.5 text-white transition hover:bg-red-700 dark:bg-red-800 dark:hover:bg-red-950"
              >
                <BsBoxArrowUpRight /> Live site
              </a>
            )}
            {study.githubUrl && (
              <a
                href={study.githubUrl}
                data-umami-event="Open project code"
                data-umami-event-project={study.title}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gray-200 px-5 py-2.5 text-gray-800 transition hover:bg-gray-300 dark:bg-white dark:text-black"
              >
                <BsGithub /> Source code
              </a>
            )}
          </div>
        )}
      </header>

      <Image
        src={study.image}
        alt={study.imageAlt}
        priority
        className="mt-10 w-full rounded-xl border border-black/5 shadow-2xl"
      />

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {study.stats.map((stat) => (
          <li
            key={stat.label}
            className="rounded-xl border border-black/5 bg-gray-100 p-4 dark:border-white/10 dark:bg-white/10"
          >
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-white/60">{stat.label}</p>
          </li>
        ))}
      </ul>

      <Section title="The problem">
        <p className="leading-7 text-gray-700 dark:text-white/75">{study.problem}</p>
      </Section>

      <Section title="What I built">
        <Bullets items={study.built} />
      </Section>

      <Section title="Engineering highlights">
        <Bullets items={study.engineering} />
      </Section>

      <Section title="Stack">
        <ul className="flex flex-wrap gap-2">
          {study.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-black/70 px-3 py-1 text-xs uppercase tracking-wider text-white"
            >
              {tech}
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-8 dark:border-white/10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-medium transition hover:text-red-700 dark:hover:text-red-400"
        >
          <BsArrowLeft /> Back to all projects
        </Link>
        <Link
          href="/#contact"
          data-umami-event="Case study get in touch"
          data-umami-event-project={study.title}
          className="rounded-full bg-red-500 px-6 py-3 font-medium text-white transition hover:bg-red-700 dark:bg-red-800 dark:hover:bg-red-950"
        >
          Get in touch
        </Link>
      </div>
    </main>
  );
}
