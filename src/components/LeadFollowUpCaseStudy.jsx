import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
} from 'lucide-react';

export default function LeadFollowUpCaseStudy({
  project,
  nextProject,
  totalFormatted,
}) {
  return (
    <div className="lead-follow-up-case-study min-h-screen overflow-x-clip bg-editorial-grid-light text-[#111315] selection:bg-[#F47745] selection:text-white">
      <header className="sticky top-0 z-40 border-b border-[#E5E1D8] bg-[#F7F5F0]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#52555A] transition-colors hover:text-[#111315] motion-reduce:transition-none sm:text-sm"
          >
            <ArrowLeft
              className="h-4 w-4 text-[#C85322] transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span>Back to Projects</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-0.5 focus:outline-none"
            aria-label="Nipuna Dilshan - Home"
          >
            <span className="font-display text-lg font-extrabold tracking-tight text-[#111315]">
              NIPUNA
            </span>
            <span className="font-display text-lg font-extrabold text-[#F47745]">
              .
            </span>
          </Link>

          <span className="font-mono-tech text-xs text-[#6D7076]">
            {project.id} / {totalFormatted}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <section
          aria-labelledby="case-study-title"
          className="pb-14 pt-14 sm:pb-16 sm:pt-20"
        >
          <div className="max-w-4xl space-y-6">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              Featured Project <span aria-hidden="true">/</span> Business
              Automation
            </p>

            <h1
              id="case-study-title"
              className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-[#111315] sm:text-6xl lg:text-7xl"
            >
              {project.title}
            </h1>

            <p className="max-w-3xl font-display text-xl font-semibold leading-snug tracking-tight text-[#C85322] sm:text-2xl lg:text-3xl">
              {project.caseStudyHeadline}
            </p>

            <p className="max-w-2xl text-base leading-[1.75] text-[#52555A] sm:text-lg">
              {project.shortDescription}
            </p>

            <ul
              aria-label="Project categories"
              className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-sm font-medium text-[#52555A]"
            >
              {project.caseStudyTags.map((tag, index) => (
                <li key={tag} className="inline-flex items-center gap-3">
                  {index > 0 && (
                    <span className="text-[#C4BEB3]" aria-hidden="true">
                      /
                    </span>
                  )}
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <figure className="group mt-10 overflow-hidden rounded-xl border border-[#DCD8CF] bg-white shadow-[0_20px_60px_-32px_rgba(17,19,21,0.28)] transition-shadow duration-300 hover:shadow-[0_24px_70px_-30px_rgba(17,19,21,0.34)] motion-reduce:transition-none sm:mt-14">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={2940}
              height={1670}
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 100vw, 1152px"
              className="block h-auto w-full"
            />
          </figure>
        </section>

        <section
          aria-labelledby="problem-heading"
          className="grid grid-cols-1 gap-8 border-t border-[#DCD8CF] py-14 sm:py-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              01 / The Problem
            </p>
            <h2
              id="problem-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              {project.problemHeading}
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="max-w-2xl text-base leading-[1.75] text-[#52555A] sm:text-lg">
              {project.problemIntro}
            </p>
            <ol className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
              {project.challengeDetails.map((detail, index) => (
                <li
                  key={detail}
                  className="flex items-start gap-4 py-4 text-sm leading-relaxed text-[#1F2328] sm:text-base"
                >
                  <span
                    className="shrink-0 pt-0.5 font-mono-tech text-xs font-semibold text-[#C85322]"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="solution-heading"
          className="grid grid-cols-1 gap-8 border-t border-[#DCD8CF] py-14 sm:py-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              02 / The Solution
            </p>
            <h2
              id="solution-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              {project.solutionHeading}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {project.solutionParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-2xl text-base leading-[1.75] text-[#52555A] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="automation-heading"
          className="space-y-9 border-t border-[#DCD8CF] py-14 sm:py-16"
        >
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              03 / How the Automation Works
            </p>
            <h2
              id="automation-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              {project.workflowHeading}
            </h2>
            <p className="max-w-2xl text-base leading-[1.75] text-[#52555A]">
              The live dashboard presents this connected path as active.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-y-7 md:grid-cols-4 md:gap-x-8 md:gap-y-0">
            {project.automationSteps.map((step, index) => (
              <li
                key={step.title}
                className="relative border-l-2 border-[#DCD8CF] py-1 pl-5 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pt-5"
              >
                <span className="mb-2 block font-mono-tech text-xs font-semibold text-[#C85322]">
                  0{index + 1}
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#111315] sm:text-xl">
                  {step.title}
                </h3>
                {index < project.automationSteps.length - 1 && (
                  <>
                    <ArrowDown
                      className="absolute -bottom-6 left-[-0.65rem] h-4 w-4 text-[#C85322] md:hidden"
                      aria-hidden="true"
                    />
                    <ArrowRight
                      className="absolute -right-6 top-[-0.55rem] hidden h-4 w-4 text-[#C85322] md:block"
                      aria-hidden="true"
                    />
                  </>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="features-heading"
          className="space-y-9 border-t border-[#DCD8CF] py-14 sm:py-16"
        >
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              04 / Key Features
            </p>
            <h2
              id="features-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              {project.featuresHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {project.features.map((feature, index) => (
              <article
                key={feature.title}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-[#E5E1D8] py-5 sm:gap-4 sm:py-6"
              >
                <span
                  className="pt-1 font-mono-tech text-xs font-semibold text-[#C85322]"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-[#111315]">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52555A] sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="showcase-heading"
          className="space-y-9 border-t border-[#DCD8CF] py-14 sm:py-16"
        >
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              05 / Application Overview
            </p>
            <h2
              id="showcase-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              A closer look at the system.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-10 md:grid-cols-3">
            {project.showcaseNotes.map((note, index) => (
              <article
                key={note.title}
                className="border-t border-[#E5E1D8] py-5 sm:py-6"
              >
                <span className="mb-4 block font-mono-tech text-xs font-semibold text-[#C85322]">
                  0{index + 1}
                </span>
                <h3 className="mb-2 font-display text-lg font-bold tracking-tight text-[#111315]">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52555A] sm:text-base">
                  {note.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="technology-heading"
          className="grid grid-cols-1 gap-8 border-t border-[#DCD8CF] py-14 sm:py-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              06 / Technology
            </p>
            <h2
              id="technology-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              The technologies behind the system.
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <dl className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
              {project.techGroups.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3 sm:gap-6"
                >
                  <dt className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.13em] text-[#6D7076]">
                    {group.category}
                  </dt>
                  <dd className="text-sm font-medium leading-relaxed text-[#111315] sm:col-span-2 sm:text-base">
                    {group.items.join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="max-w-2xl text-sm leading-relaxed text-[#6D7076]">
              {project.technologyNote}
            </p>
          </div>
        </section>

        <section
          aria-labelledby="approach-heading"
          className="grid grid-cols-1 gap-8 border-t border-[#DCD8CF] py-14 sm:py-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              07 / Development Approach
            </p>
            <h2
              id="approach-heading"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl"
            >
              {project.approachHeading}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {project.approachParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-2xl text-base leading-[1.75] text-[#52555A]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <footer className="space-y-9 border-t border-[#DCD8CF] py-14 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85322] sm:text-xs">
              Project Summary
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#111315] sm:text-4xl">
              {project.summaryHeading}
            </h2>
            <p className="max-w-2xl text-base leading-[1.75] text-[#52555A] sm:text-lg">
              {project.summaryText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b border-[#E5E1D8] pb-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111315] transition-colors hover:text-[#C85322] motion-reduce:transition-none"
            >
              <ArrowLeft className="h-4 w-4 text-[#C85322]" aria-hidden="true" />
              Back to Projects
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#F47745] px-4 py-2.5 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#F58A5F] motion-reduce:transition-none"
              >
                Open Live Application
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111315] transition-colors hover:text-[#C85322] motion-reduce:transition-none"
              >
                <FolderGit2 className="h-4 w-4 text-[#C85322]" aria-hidden="true" />
                GitHub Repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {nextProject && (
            <nav aria-label="More projects" className="flex justify-end">
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex flex-col items-end gap-1 text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6D7076]">
                  Next Project
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#C85322] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display text-lg font-bold text-[#111315] transition-colors group-hover:text-[#C85322] motion-reduce:transition-none">
                  {nextProject.title}
                </span>
              </Link>
            </nav>
          )}
        </footer>
      </main>
    </div>
  );
}
