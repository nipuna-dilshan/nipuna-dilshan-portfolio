import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChartNoAxesColumnIncreasing,
  FolderOpen,
} from 'lucide-react';

const navigationItems = [
  { label: 'Home', href: '/#home' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
];

export default function LeadFollowUpCaseStudy({ project }) {
  const capabilities = [
    {
      title: 'Lead Organization',
      description:
        'Organize incoming enquiries and prospect details in one place.',
      Icon: FolderOpen,
    },
    {
      title: 'Pipeline Visibility',
      description:
        'Track lead progress and see each prospect’s current status.',
      Icon: ChartNoAxesColumnIncreasing,
    },
    {
      title: 'Follow-up Coordination',
      description:
        'Manage follow-up activity and consultation scheduling.',
      Icon: CalendarCheck,
    },
  ];

  return (
    <div className="lead-follow-up-case-study min-h-screen overflow-x-clip bg-editorial-grid-dark p-1.5 text-[#111315] selection:bg-[#F47745] selection:text-white sm:p-4">
      <div className="mx-auto min-h-[calc(100vh-0.75rem)] max-w-360 overflow-hidden rounded-xl bg-[#FAF8F4] sm:min-h-[calc(100vh-2rem)] sm:rounded-2xl">
        <header className="border-b border-[#E8E4DC]">
          <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-5 sm:min-h-20 sm:px-8 lg:px-10">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-0.5"
              aria-label="Nipuna Dilshan - Home"
            >
              <span className="font-display text-base font-extrabold tracking-tight text-[#111315] sm:text-lg">
                NIPUNA
              </span>
              <span className="font-display text-base font-extrabold text-[#F47745] sm:text-lg">
                .
              </span>
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-2 md:flex lg:gap-3"
            >
              {navigationItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={item.label === 'Projects' ? 'page' : undefined}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors lg:text-sm ${
                    item.label === 'Projects'
                      ? 'bg-[#F0EDE6] text-[#111315]'
                      : 'text-[#52555A] hover:text-[#F47745]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#F47745] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_16px_rgba(244,119,69,0.28)] transition-colors hover:bg-[#e26735] sm:text-sm"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <main>
          <section
            aria-labelledby="case-study-title"
            className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 px-5 py-10 sm:px-8 sm:py-12 md:grid-cols-12 md:gap-5 md:pb-4 md:pt-6 lg:gap-10 lg:px-10 lg:py-14"
          >
            <div className="md:col-span-5">
              <p className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F47745] sm:text-[11px] md:mb-1">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#F47745]"
                  aria-hidden="true"
                />
                {project.id} / {project.status}
              </p>

              <p className="mb-2 text-xs font-medium text-[#52555A] sm:text-sm md:mb-1">
                {project.title}
              </p>

              <h1
                id="case-study-title"
                className="max-w-xl font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#111315] sm:text-5xl md:max-w-57.5 md:text-3xl lg:max-w-xl lg:text-[3.4rem]"
              >
                {project.headline}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-[1.7] text-[#52555A] sm:text-base md:mt-2 md:text-[12px] lg:text-base">
                A centralized workspace to organize enquiries, track lead
                progress, and coordinate follow-ups.
              </p>

              <div className="mt-5 max-w-lg border-t border-[#E5E1D8] pt-3 md:mt-3 md:pt-2">
                <div className="space-y-3 md:space-y-2">
                  <div>
                    <p className="mb-1 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F47745] sm:text-[10px]">
                      The Problem
                    </p>
                    <p className="text-xs leading-relaxed text-[#52555A] sm:text-[13px] md:text-[10px] md:leading-[1.4] lg:text-[13px]">
                      Scattered enquiries and disconnected records make follow-up
                      dates and customer history difficult to track.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F47745] sm:text-[10px]">
                      The Solution
                    </p>
                    <p className="text-xs leading-relaxed text-[#52555A] sm:text-[13px] md:text-[10px] md:leading-[1.4] lg:text-[13px]">
                      One workspace brings lead details, pipeline status,
                      follow-up scheduling, and interaction history together.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F47745] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#e26735] sm:text-sm md:gap-1.5 md:px-2.5 md:py-2 md:text-[10px] lg:gap-2 lg:px-3.5 lg:py-2.5 lg:text-sm"
                  >
                    View Live Application
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E1D8] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111315] transition-colors hover:border-[#C8C1B5] sm:text-sm md:gap-1.5 md:px-2.5 md:py-2 md:text-[10px] lg:gap-2 lg:px-3.5 lg:py-2.5 lg:text-sm"
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 rotate-180"
                    aria-hidden="true"
                  />
                  Back to Projects
                </Link>
              </div>
            </div>

            {project.image && (
              <figure className="overflow-hidden rounded-xl bg-white shadow-[0_18px_45px_-30px_rgba(17,19,21,0.42)] md:col-span-7">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={2940}
                  height={1670}
                  priority
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="block h-auto w-full"
                />
              </figure>
            )}
          </section>

          <section
            aria-labelledby="workflow-heading"
            className="bg-[#F2EFE8]"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between md:py-4 lg:px-10">
              <div className="shrink-0">
                <p className="font-mono-tech text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F47745] sm:text-[10px]">
                  Architecture
                </p>
                <h2
                  id="workflow-heading"
                  className="mt-1 font-display text-lg font-bold tracking-tight text-[#111315] sm:text-xl md:text-base lg:text-xl"
                >
                  How the System Connects
                </h2>
              </div>

              <ol
                aria-label="Lead automation flow"
                className="flex flex-wrap items-center gap-x-2 gap-y-2 md:gap-x-1.5"
              >
                {project.automationSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex items-center gap-2 md:gap-1.5"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E8E4DC] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#292B2F] sm:text-xs md:gap-1.5 md:px-2 md:py-1 md:text-[10px] lg:gap-2 lg:px-3 lg:py-1.5 lg:text-xs">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#F47745]"
                        aria-hidden="true"
                      />
                      {step.title}
                    </span>
                    {index < project.automationSteps.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#F47745] md:h-3 md:w-3 lg:h-3.5 lg:w-3.5"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            aria-labelledby="capabilities-heading"
            className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-11 md:py-6 lg:px-10 lg:py-11"
          >
            <div className="mb-6">
              <p className="font-mono-tech text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F47745] sm:text-[10px]">
                Key Capabilities
              </p>
              <h2
                id="capabilities-heading"
                className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl md:text-lg lg:text-3xl"
              >
                What the System Helps Manage
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-x-10 md:grid-cols-3">
              {capabilities.map(({ title, description, Icon }) => (
                <article
                  key={title}
                  className="border-t border-[#E5E1D8] py-4 sm:py-5 md:py-3 lg:py-5"
                >
                  <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-tight text-[#111315] sm:text-base md:text-xs lg:text-base">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#F47745]"
                      aria-hidden="true"
                    />
                    {title}
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#52555A] sm:text-[13px] md:text-[10px] lg:text-[13px]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-[#E8E4DC]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 text-[10px] text-[#52555A] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-xs md:text-[10px] lg:px-10 lg:text-xs">
            <p>
              © {new Date().getFullYear()} Nipuna Dilshan. All rights reserved.
            </p>
            <nav aria-label="Social links" className="flex items-center gap-5">
              <Link
                href="/#contact"
                className="transition-colors hover:text-[#F47745]"
              >
                WhatsApp
              </Link>
              <a
                href="https://www.linkedin.com/in/ndilshan/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F47745]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/nipuna-dilshan"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F47745]"
              >
                GitHub
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
