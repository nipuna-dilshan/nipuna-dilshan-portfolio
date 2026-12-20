import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from '@/data/projects';
import LeadFollowUpCaseStudy from '@/components/LeadFollowUpCaseStudy';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found — Nipuna Dilshan',
    };
  }

  return {
    title: `${project.title} — Case Study | Nipuna Dilshan`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prevProject, nextProject } = getAdjacentProjects(slug);
  const hasAnyExternalLink = Boolean(project.liveUrl || project.githubUrl);
  const totalFormatted = String(PROJECTS.length).padStart(2, '0');
  const displayHeadline = project.caseStudyHeadline || project.headline;
  const solutionParagraphs = project.solutionParagraphs?.length
    ? project.solutionParagraphs
    : [project.solution];
  const approachParagraphs = project.approachParagraphs?.length
    ? project.approachParagraphs
    : [project.developmentApproach];
  const workflowSteps = project.workflow || [];

  if (project.slug === 'lead-follow-up-management') {
    return (
      <LeadFollowUpCaseStudy
        project={project}
        nextProject={nextProject}
        totalFormatted={totalFormatted}
      />
    );
  }

  return (
    <div
      className={`min-h-screen bg-editorial-grid-light text-[#111315] selection:bg-[#F47745] selection:text-white overflow-x-clip ${
        project.slug === 'lead-follow-up-management'
          ? 'lead-follow-up-case-study'
          : ''
      }`}
    >
      {/* Global Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E1D8] bg-[#F7F5F0]/90 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#52555A] hover:text-[#111315] transition-colors group"
          >
            <ArrowLeft
              className="w-4 h-4 text-[#F47745] transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Projects</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-0.5 focus:outline-none"
            aria-label="Nipuna Dilshan - Home"
          >
            <span className="font-display font-extrabold text-lg tracking-tight text-[#111315]">
              NIPUNA
            </span>
            <span className="font-display font-extrabold text-lg text-[#F47745]">
              .
            </span>
          </Link>

          <span className="font-mono-tech text-xs text-[#6D7076]">
            {project.id} / {totalFormatted}
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* 01. Project Introduction */}
        <section
          aria-labelledby="case-study-title"
          className="pt-14 sm:pt-20 pb-14 sm:pb-18"
        >
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#6D7076]">
              <span className="text-[#C85322] font-semibold">
                01 // Project Introduction
              </span>
              <span className="text-[#C4BEB3]" aria-hidden="true">
                /
              </span>
              <span>{project.category}</span>
            </div>

            <h1
              id="case-study-title"
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.08] text-[#111315]"
            >
              {project.title}
            </h1>

            <p className="font-display font-semibold text-xl sm:text-2xl lg:text-[26px] text-[#F47745] tracking-tight leading-snug">
              {displayHeadline}
            </p>

            <p className="text-base sm:text-lg text-[#52555A] leading-[1.75] max-w-2xl">
              {project.shortDescription}
            </p>
          </div>

        </section>

        {/* 02. The Problem */}
        <section
          aria-labelledby="problem-heading"
          className="py-14 sm:py-18 border-t border-[#E5E1D8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
                02 // The Problem
              </p>
              <h2
                id="problem-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
              >
                {project.problemHeading || 'Operational Challenge'}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-[#52555A] leading-[1.75] max-w-2xl">
                {project.problemIntro || project.problem}
              </p>

              <ul className="divide-y divide-[#E5E1D8] border-t border-b border-[#E5E1D8]">
                {project.challengeDetails.map((detail) => (
                  <li
                    key={detail}
                    className="py-4 flex items-start gap-3.5 text-sm sm:text-base text-[#1F2328] leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#F47745] mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 03. The Solution */}
        <section
          aria-labelledby="solution-heading"
          className="py-14 sm:py-18 border-t border-[#E5E1D8] space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
                03 // The Solution
              </p>
              <h2
                id="solution-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
              >
                {project.solutionHeading || 'System Overview'}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {solutionParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base text-[#52555A] leading-[1.75] max-w-2xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {project.image && (
            <figure className="space-y-3 pt-2">
              <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden border border-[#E5E1D8] bg-white shadow-[0_14px_40px_-16px_rgba(17,19,21,0.14)]">
                <Image
                  src={project.image}
                  alt={project.imageAlt || `${project.title} interface`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="font-mono-tech text-xs text-[#6D7076]">
                {project.imageAlt || `${project.title} main workspace`}
              </figcaption>
            </figure>
          )}
        </section>

        {/* 04. How It Works (shown when workflow steps exist) */}
        {workflowSteps.length > 0 && (
          <section
            aria-labelledby="workflow-heading"
            className="py-14 sm:py-18 border-t border-[#E5E1D8] space-y-10"
          >
            <div className="max-w-2xl space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
                04 // How It Works
              </p>
              <h2
                id="workflow-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
              >
                {project.workflowHeading || 'Workflow Overview'}
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {workflowSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="pt-5 border-t-2 border-[#E5E1D8] space-y-2.5"
                >
                  <span className="font-mono-tech text-xs font-semibold text-[#F47745] block">
                    0{index + 1}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#111315] tracking-tight leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#52555A] leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 05. Key Features */}
        <section
          aria-labelledby="features-heading"
          className="py-14 sm:py-18 border-t border-[#E5E1D8] space-y-10"
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
              {workflowSteps.length > 0 ? '05' : '04'}{' / '}
              {project.isConcept ? 'Concept Scope' : 'Key Features'}
            </p>
            <h2
              id="features-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
            >
              {project.featuresHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
            {project.features.map((feature, index) => (
              <div
                key={feature.title}
                className="py-6 border-t border-[#E5E1D8] flex items-start gap-4"
              >
                <span className="font-mono-tech text-xs font-semibold text-[#F47745] pt-1 shrink-0">
                  0{index + 1}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#111315] tracking-tight leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#52555A] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06. Application Showcase */}
        <section
          aria-labelledby="showcase-heading"
          className="py-14 sm:py-18 border-t border-[#E5E1D8] space-y-10"
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
              {workflowSteps.length > 0 ? '06' : '05'}{' / '}Application Showcase
            </p>
            <h2
              id="showcase-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
            >
              Application Views
            </h2>
          </div>

          {project.gallery.length > 0 ? (
            <div className="space-y-12 sm:space-y-16">
              {project.gallery.map((shot) => (
                <figure key={shot.src} className="space-y-3">
                  <div className="relative aspect-16/10 w-full rounded-xl overflow-hidden border border-[#E5E1D8] bg-white shadow-[0_14px_40px_-16px_rgba(17,19,21,0.12)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt || project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-cover"
                    />
                  </div>
                  {shot.caption && (
                    <figcaption className="font-mono-tech text-xs text-[#6D7076]">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl space-y-2 border-t border-[#E5E1D8] pt-5 text-[#52555A]">
              <p className="font-display font-semibold text-base text-[#111315]">
                {project.isConcept
                  ? 'Concept visuals pending'
                  : project.image
                  ? 'No additional application screenshots are available'
                  : 'Application screenshots are not included'}
              </p>
              <p className="text-sm leading-relaxed text-[#52555A]">
                {project.isConcept
                  ? 'This is a concept exploration, so no application screenshots are shown.'
                  : 'Only actual application screenshots are shown here; no placeholder or stock imagery is used.'}
              </p>
            </div>
          )}
        </section>

        {/* 07. Technology Stack */}
        <section
          aria-labelledby="stack-heading"
          className="py-14 sm:py-18 border-t border-[#E5E1D8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
                {workflowSteps.length > 0 ? '07' : '06'}{' / '}Technology Stack
              </p>
              <h2
                id="stack-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
              >
                Confirmed Stack
              </h2>
            </div>

            <div className="lg:col-span-7">
              {project.techGroups.length > 0 ? (
                <dl className="divide-y divide-[#E5E1D8] border-t border-b border-[#E5E1D8]">
                  {project.techGroups.map((group) => (
                    <div
                      key={group.category}
                      className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6 items-baseline"
                    >
                      <dt className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6D7076]">
                        {group.category}
                      </dt>
                      <dd className="sm:col-span-2 text-sm sm:text-base font-medium text-[#111315] leading-relaxed">
                        {group.items.join(', ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div className="max-w-2xl space-y-1.5">
                  <p className="font-display font-semibold text-base text-[#111315]">
                    {project.isConcept
                      ? 'Stack not finalized for this concept'
                      : 'Technology details not listed'}
                  </p>
                  <p className="text-sm sm:text-base text-[#52555A] leading-relaxed">
                    {project.isConcept
                      ? 'Specific frameworks and databases remain unpinned while this stays a concept-level exploration.'
                      : 'The application repository is not part of this portfolio, so its technology stack cannot be verified here.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 08. Development Approach */}
        <section
          aria-labelledby="approach-heading"
          className="py-14 sm:py-18 border-t border-[#E5E1D8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
                {workflowSteps.length > 0 ? '08' : '07'}{' / '}Development Approach
              </p>
              <h2
                id="approach-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]"
              >
                {project.approachHeading || 'Engineering Focus'}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {approachParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base text-[#52555A] leading-[1.75] max-w-2xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 09. Project Summary & Navigation */}
        <footer className="py-14 sm:py-20 border-t border-[#E5E1D8] space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C85322] font-semibold">
                {workflowSteps.length > 0 ? '09' : '08'}{' / '}Project Summary
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight leading-[1.18]">
                {project.summaryHeading || 'Practical Operational Value'}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {project.summaryText && (
                <p className="text-base text-[#1F2328] leading-[1.75] max-w-2xl">
                  {project.summaryText}
                </p>
              )}

              {project.businessValue?.length > 0 && (
                <ul className="divide-y divide-[#E5E1D8] border-t border-b border-[#E5E1D8]">
                  {project.businessValue.map((value) => (
                    <li
                      key={value}
                      className="py-4 flex items-start gap-3.5 text-sm sm:text-base text-[#52555A] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#F47745] mt-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              )}

              {hasAnyExternalLink && (
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F47745] hover:bg-[#e26735] text-white font-semibold text-sm transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#FAF9F6] border border-[#E5E1D8] text-[#111315] font-semibold text-sm transition-colors"
                    >
                      <FolderGit2
                        className="w-4 h-4 text-[#F47745]"
                        aria-hidden="true"
                      />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Editorial Case Study Navigation */}
          <nav
            aria-label="More projects"
            className="pt-8 border-t border-[#E5E1D8] grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group inline-flex flex-col items-start gap-1.5"
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6D7076] inline-flex items-center gap-1.5">
                  <ArrowLeft
                    className="w-3.5 h-3.5 text-[#F47745] transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  Previous Project
                </span>
                <span className="font-display font-bold text-lg text-[#111315] group-hover:text-[#F47745] transition-colors">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <Link
                href="/#projects"
                className="group inline-flex flex-col items-start gap-1.5"
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6D7076] inline-flex items-center gap-1.5">
                  <ArrowLeft
                    className="w-3.5 h-3.5 text-[#F47745] transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  Portfolio
                </span>
                <span className="font-display font-bold text-lg text-[#111315] group-hover:text-[#F47745] transition-colors">
                  Back to All Projects
                </span>
              </Link>
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex flex-col sm:items-end sm:text-right gap-1.5"
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6D7076] inline-flex items-center gap-1.5">
                  Next Project
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#F47745] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display font-bold text-lg text-[#111315] group-hover:text-[#F47745] transition-colors">
                  {nextProject.title}
                </span>
              </Link>
            ) : (
              <Link
                href="/#projects"
                className="group inline-flex flex-col sm:items-end sm:text-right gap-1.5"
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6D7076] inline-flex items-center gap-1.5">
                  Portfolio
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#F47745] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display font-bold text-lg text-[#111315] group-hover:text-[#F47745] transition-colors">
                  Back to Projects
                </span>
              </Link>
            )}
          </nav>
        </footer>
      </main>
    </div>
  );
}
