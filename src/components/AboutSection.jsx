'use client';

import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  Trophy,
  Workflow,
} from 'lucide-react';

const EDUCATION_TIMELINE = [
  {
    id: 'hnd-computing',
    qualification: 'Pearson BTEC Level 5 HND in Computing (Software Engineering)',
    period: 'October 2024 – August 2026',
    institution: 'ESOFT Metro Campus',
    highlightLabel: 'Grade',
    highlightValue: 'Merit',
    highlightIcon: BadgeCheck,
    isFeatured: true,
  },
  {
    id: 'level-3-diploma',
    qualification: 'Level 3 Diploma in Information Technology',
    period: 'November 2023 – July 2024',
    institution: 'ESOFT Metro Campus',
    highlightLabel: 'Recognition',
    highlightValue: 'Top Performer Award',
    highlightIcon: Award,
    isFeatured: false,
  },
  {
    id: 'certificate-se',
    qualification: 'Certificate in Software Engineering',
    period: 'February 2023 – July 2023',
    institution: 'NIBM',
    highlightLabel: null,
    highlightValue: null,
    highlightIcon: null,
    isFeatured: false,
  },
];

const ACHIEVEMENTS = [
  {
    id: 'top-performer',
    program: 'ESOFT Level 3 Diploma',
    title: 'Top Performer Award',
    icon: Trophy,
  },
  {
    id: 'hnd-merit',
    program: 'Pearson BTEC Level 5 HND',
    title: 'Merit',
    icon: BadgeCheck,
  },
];

const AREAS_OF_INTEREST = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    description: 'LLMs, RAG & AI Applications',
    icon: Cpu,
  },
  {
    id: 'intelligent-automation',
    title: 'Intelligent Automation',
    description: 'AI Agents & Workflow Automation',
    icon: Workflow,
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    description: 'Application Development & APIs',
    icon: Code2,
  },
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const timelineTrackRef = useRef(null);
  const timelineNodeRefs = useRef([]);
  const nodeProgressRef = useRef([]);
  const [reachedNodes, setReachedNodes] = useState([]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  const smoothLineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
    restDelta: 0.001,
  });

  const updateReachedNodes = useCallback((progress, thresholds) => {
    const next = thresholds.map(
      (threshold) => threshold !== null && progress >= threshold
    );

    setReachedNodes((current) =>
      current.length === next.length &&
      current.every((isReached, index) => isReached === next[index])
        ? current
        : next
    );
  }, []);

  const measureNodeProgress = useCallback(() => {
    const track = timelineTrackRef.current;
    if (!track) return;

    const trackRect = track.getBoundingClientRect();
    const thresholds = timelineNodeRefs.current.map((node) => {
      if (!node || trackRect.height === 0) return null;

      const nodeRect = node.getBoundingClientRect();
      const nodeCenter = nodeRect.top + nodeRect.height / 2;
      return Math.max(
        0,
        Math.min(1, (nodeCenter - trackRect.top) / trackRect.height)
      );
    });

    nodeProgressRef.current = thresholds;
    updateReachedNodes(smoothLineProgress.get(), thresholds);
  }, [smoothLineProgress, updateReachedNodes]);

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    const track = timelineTrackRef.current;
    if (!timeline || !track) return;

    measureNodeProgress();

    const resizeObserver = new ResizeObserver(measureNodeProgress);
    resizeObserver.observe(timeline);
    resizeObserver.observe(track);
    timelineNodeRefs.current.forEach((node) => {
      if (node) resizeObserver.observe(node);
    });
    window.addEventListener('resize', measureNodeProgress);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measureNodeProgress);
    };
  }, [measureNodeProgress]);

  useMotionValueEvent(smoothLineProgress, 'change', (progress) => {
    updateReachedNodes(progress, nodeProgressRef.current);
  });

  const viewportConfig = { once: true, amount: 0.15 };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative scroll-mt-24 py-20 sm:py-28 bg-editorial-grid-light text-[#111315] px-4 sm:px-6 lg:px-8 border-t border-b border-[#E5E1D8] overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto w-full relative z-10">
          {/* Section Header & Personal Introduction */}
          <header className="mb-12 sm:mb-16">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mb-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5E1D8] shadow-[0_2px_8px_rgba(17,19,21,0.03)]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#F47745]"
                  aria-hidden="true"
                />
                <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#52555A] font-medium">
                  05 // ABOUT
                </span>
              </div>
            </motion.div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
              <motion.h2
                id="about-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] tracking-tight leading-[1.1] text-[#111315]"
              >
                Education, Recognition &amp;{' '}
                <span className="text-[#F47745]">Focus.</span>
              </motion.h2>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="max-w-lg lg:border-l lg:border-[#DCD8CF] lg:pl-6"
              >
                <p className="text-sm sm:text-base text-[#52555A] leading-relaxed font-normal">
                  I&apos;m Nipuna Dilshan, an aspiring AI Engineer focused on building practical AI-powered software and automation systems. Below is the academic foundation behind my work and the areas I&apos;m actively deepening right now.
                </p>
              </motion.div>
            </div>
          </header>

          {/* Main Two-Column Responsive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Vertical Education Timeline */}
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="flex items-center justify-between gap-3 mb-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF4EE] border border-[#FADBC9] flex items-center justify-center text-[#F47745] shrink-0">
                    <GraduationCap
                      className="w-4.5 h-4.5 stroke-[1.9]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#111315] tracking-tight leading-tight">
                      Education
                    </h3>
                    <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#6D7076]">
                      Academic Timeline
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5E1D8] font-mono-tech text-[11px] font-medium text-[#52555A] shadow-[0_2px_8px_rgba(17,19,21,0.03)]">
                  03
                </span>
              </motion.div>

              <div ref={timelineRef} className="relative pl-8 sm:pl-10">
                {/* Vertical Spine Base Track */}
                <div
                  ref={timelineTrackRef}
                  className="absolute left-2.75 sm:left-3.25 top-6 bottom-6 w-0.5 bg-[#E2DDD3] rounded-full overflow-hidden"
                  aria-hidden="true"
                >
                  <motion.div
                    style={{
                      scaleY: prefersReducedMotion ? 1 : smoothLineProgress,
                    }}
                    className="w-full h-full bg-linear-to-b from-[#F47745] via-[#F47745] to-[#FF9B71] origin-top"
                  />
                </div>

                <ol className="space-y-5">
                  {EDUCATION_TIMELINE.map((item, index) => {
                    const HighlightIcon = item.highlightIcon;
                    const isActiveNode = item.isFeatured || reachedNodes[index];

                    return (
                      <motion.li
                        key={item.id}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 20 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportConfig}
                        transition={{
                          duration: 0.55,
                          delay: index * 0.08,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="relative"
                        onAnimationComplete={measureNodeProgress}
                      >
                        {/* Timeline Node */}
                        <span
                          ref={(node) => {
                            timelineNodeRefs.current[index] = node;
                          }}
                          className={`absolute -left-8 sm:-left-10 top-6 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F7F5F0] border-2 flex items-center justify-center z-10 shadow-[0_0_0_4px_#F7F5F0] transition-all duration-300 ${
                            isActiveNode
                              ? 'border-[#F47745] scale-105'
                              : 'border-[#D4CFC5]'
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                              isActiveNode ? 'bg-[#F47745]' : 'bg-[#C4BEB3]'
                            }`}
                          />
                        </span>

                        {/* Refined Horizontal Connector Tick */}
                        <span
                          className={`absolute -left-2 sm:-left-3 top-8.75 sm:top-9.25 w-2 sm:w-3 h-[1.5px] transition-colors duration-300 ${
                            isActiveNode ? 'bg-[#F47745]' : 'bg-[#E2DDD3]'
                          }`}
                          aria-hidden="true"
                        />

                        {/* Education Card */}
                        <article
                          className={`group relative rounded-2xl bg-white border p-5 sm:p-6 overflow-hidden shadow-[0_8px_28px_rgba(17,19,21,0.04)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(244,119,69,0.12)] ${
                            item.isFeatured
                              ? 'border-[#DCD6CA] hover:border-[#F47745]'
                              : 'border-[#E5E1D8] hover:border-[#F47745]'
                          }`}
                        >
                          {/* Top Orange Rim */}
                          <div
                            className={`pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] bg-linear-to-r from-transparent via-[#F47745] to-transparent transition-opacity duration-300 ${
                              item.isFeatured
                                ? 'opacity-55 group-hover:opacity-100'
                                : 'opacity-0 group-hover:opacity-100'
                            }`}
                            aria-hidden="true"
                          />

                          {/* Date Row & Optional Highlight Pill */}
                          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] sm:text-xs tracking-[0.06em] text-[#52555A] font-medium">
                              <Calendar
                                className="w-3.5 h-3.5 text-[#F47745] stroke-[1.9]"
                                aria-hidden="true"
                              />
                              {item.period}
                            </span>

                            {item.highlightValue && HighlightIcon && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF4EE] border border-[#FADBC9] font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] text-[#C85322]">
                                <HighlightIcon
                                  className="w-3 h-3 text-[#F47745] stroke-2"
                                  aria-hidden="true"
                                />
                                {item.highlightLabel}: {item.highlightValue}
                              </span>
                            )}
                          </div>

                          {/* Qualification Title */}
                          <h4 className="font-display font-bold text-base sm:text-[19px] text-[#111315] tracking-tight leading-snug mb-3">
                            {item.qualification}
                          </h4>

                          {/* Institution Metadata */}
                          <div className="flex items-center gap-2 text-sm text-[#52555A]">
                            <Building2
                              className="w-4 h-4 text-[#85878C] group-hover:text-[#F47745] stroke-[1.8] transition-colors shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-medium text-[#52555A]">
                              {item.institution}
                            </span>
                          </div>
                        </article>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Right Column: Achievements & Areas of Interest Panels */}
            <div className="lg:col-span-5 space-y-6">
              {/* Achievements Panel */}
              <motion.section
                aria-labelledby="achievements-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="group/panel relative rounded-2xl bg-white border border-[#E5E1D8] hover:border-[#F47745]/60 p-6 sm:p-7 overflow-hidden shadow-[0_8px_28px_rgba(17,19,21,0.04)] transition-all duration-250 hover:shadow-[0_16px_36px_rgba(17,19,21,0.06)]"
              >
                <div
                  className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] bg-linear-to-r from-transparent via-[#F47745] to-transparent opacity-0 group-hover/panel:opacity-90 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FFF4EE] border border-[#FADBC9] flex items-center justify-center text-[#F47745] shrink-0">
                      <Trophy
                        className="w-4.5 h-4.5 stroke-[1.9]"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3
                        id="achievements-heading"
                        className="font-display font-bold text-lg text-[#111315] tracking-tight leading-tight"
                      >
                        Achievements
                      </h3>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#6D7076]">
                        Academic Recognition
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {ACHIEVEMENTS.map((achievement) => {
                    const Icon = achievement.icon;
                    return (
                      <li
                        key={achievement.id}
                        className="group/item rounded-xl bg-[#FAF9F6] border border-[#EAE6DE] hover:border-[#F47745]/50 hover:bg-white p-4 flex items-center gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(244,119,69,0.08)]"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white border border-[#E5E1D8] group-hover/item:border-[#FADBC9] group-hover/item:bg-[#FFF4EE] flex items-center justify-center text-[#F47745] shrink-0 transition-colors duration-200">
                          <Icon
                            className="w-4.5 h-4.5 stroke-[1.9]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono-tech text-[11px] text-[#6D7076] leading-snug mb-0.5">
                            {achievement.program}
                          </p>
                          <p className="font-display font-bold text-sm sm:text-[15px] text-[#111315] tracking-tight leading-snug">
                            {achievement.title}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.section>

              {/* Areas of Interest Panel */}
              <motion.section
                aria-labelledby="interests-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="group/panel relative rounded-2xl bg-white border border-[#E5E1D8] hover:border-[#F47745]/60 p-6 sm:p-7 overflow-hidden shadow-[0_8px_28px_rgba(17,19,21,0.04)] transition-all duration-250 hover:shadow-[0_16px_36px_rgba(17,19,21,0.06)]"
              >
                <div
                  className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] bg-linear-to-r from-transparent via-[#F47745] to-transparent opacity-0 group-hover/panel:opacity-90 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF4EE] border border-[#FADBC9] flex items-center justify-center text-[#F47745] shrink-0">
                    <Compass
                      className="w-4.5 h-4.5 stroke-[1.9]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3
                      id="interests-heading"
                      className="font-display font-bold text-lg text-[#111315] tracking-tight leading-tight"
                    >
                      Areas of Interest
                    </h3>
                    <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#6D7076]">
                      What I&apos;m Exploring
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-[#EAE6DE]">
                  {AREAS_OF_INTEREST.map((interest) => {
                    const Icon = interest.icon;
                    return (
                      <li
                        key={interest.id}
                        className="group/item py-3.5 first:pt-1 last:pb-0 flex items-start gap-3.5 transition-colors duration-200"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-[#EAE6DE] group-hover/item:border-[#FADBC9] group-hover/item:bg-[#FFF4EE] flex items-center justify-center text-[#6D7076] group-hover/item:text-[#F47745] shrink-0 mt-0.5 transition-colors duration-200">
                          <Icon
                            className="w-4 h-4 stroke-[1.8]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm sm:text-[15px] text-[#111315] tracking-tight leading-snug">
                            {interest.title}
                          </p>
                          <p className="font-sans text-xs sm:text-[13px] text-[#52555A] leading-relaxed mt-0.5">
                            {interest.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.section>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
