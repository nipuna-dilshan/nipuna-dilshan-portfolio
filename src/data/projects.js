/**
 * Portfolio Projects & Case Studies Data
 *
 * Asset & Configuration Guide:
 * - Add real screenshots to `public/projects/` and set `image` / `gallery` paths below.
 * - Configure `liveUrl` and `githubUrl` when ready; links are hidden while null.
 * - Add verified technologies inside `techGroups` once confirmed for each project.
 */

export const PROJECTS = [
  {
    id: '01',
    slug: 'lead-follow-up-management',
    status: 'LIVE PROJECT',
    category: 'Software System',
    isConcept: false,
    title: 'Lead Follow-up Management System',
    headline: 'Never Lose Track of a Lead Again.',
    caseStudyHeadline:
      'Turning scattered enquiries into an organized follow-up workflow.',
    shortDescription:
      'A centralized workspace designed to help manage business enquiries, track lead progress, organize consultations and coordinate follow-up activities.',
    caseStudyTags: ['Lead Management', 'Automation', 'CRM'],
    cardProblem:
      'Incoming leads and follow-up dates easily get missed across scattered chats and spreadsheets.',
    cardSolution:
      'Unifies lead profiles, pipeline status, and follow-up scheduling into one clear workspace.',
    problemHeading: 'Managing leads shouldn’t be complicated.',
    problemIntro:
      'When enquiry details are spread across different channels, it becomes harder to see each lead’s status, remember the next action, and find the context from earlier conversations.',
    problem:
      'Lead information, follow-up schedules, consultation details, and customer interactions can be difficult to manage when they are spread across disconnected tools.',
    solutionHeading: 'Everything in one organized workspace.',
    solution:
      'The system brings lead management, status tracking, consultation scheduling, and follow-up activities into one centralized interface.',
    solutionParagraphs: [
      'A shared dashboard gives the operator a clear overview of incoming enquiries and the work around them. Lead status, consultation scheduling, and follow-up activity sit within the same workspace, so the next step is easier to find.',
    ],
    workflowHeading: 'Connecting the enquiry to the follow-up process.',
    automationSteps: [
      { title: 'Website Form' },
      { title: 'Supabase' },
      { title: 'n8n' },
      { title: 'Gmail + Cal.com' },
    ],
    workflow: [
      {
        title: 'Capture a lead',
        description:
          'Record incoming inquiries and prospect details in one structured repository.',
      },
      {
        title: 'Organize pipeline status',
        description:
          'Place each prospect in a clear stage so active opportunities stay easy to review.',
      },
      {
        title: 'Schedule follow-ups',
        description:
          'Track upcoming follow-up dates and pending actions before outreach slips.',
      },
      {
        title: 'Review customer interactions',
        description:
          'Keep past conversations and notes alongside each profile to inform the next step.',
      },
    ],
    // Set to e.g. '/projects/lead-followup-dashboard.png' once real asset is placed in public/projects/
    image: '/lead-management-web.jpeg',
    imageAlt:
      'Business Growth CRM dashboard showing enquiry overview, recent leads, and automation status',
    requiredAssetHint: 'public/projects/lead-followup-dashboard.png',
    gallery: [],
    // Set actual URLs when available; null links remain hidden in UI
    liveUrl: 'https://lead-followup-management-system.vercel.app/admin',
    githubUrl: null,
    // Keep domain focus tags until the exact technology stack is confirmed
    cardTags: ['Lead Organization', 'Pipeline Tracking', 'Follow-up Scheduling'],
    challengeDetails: [
      'Lead information can become scattered across different communication channels.',
      'Tracking the current status of each enquiry can become difficult.',
      'Follow-up activities and consultation schedules need proper organization.',
      'Previous interactions and next actions need to remain accessible.',
    ],
    solutionDetails: [
      'Unifies incoming prospects into one structured workspace where each lead has a clear status, assigned context, and scheduled next step.',
      'Keeps follow-up dates visible and actionable so teams can prioritize daily outreach instead of manually searching through scattered lists.',
      'Organizes interaction history alongside lead profiles, giving a clear overview of the active sales pipeline.',
    ],
    featuresHeading: 'Designed around everyday lead management.',
    features: [
      {
        title: 'Dashboard Overview',
        description:
          'Summarizes total enquiries, leads needing attention, active consultations, and booked sessions.',
      },
      {
        title: 'Lead Management',
        description:
          'Presents recent enquiries with contact details, areas of interest, status, and date or session context.',
      },
      {
        title: 'Follow-up Organization',
        description:
          'Keeps attention-needed leads and follow-up status visible from the admin workspace.',
      },
      {
        title: 'Consultation Management',
        description:
          'Brings active consultations and booked sessions together with a dedicated calendar view.',
      },
    ],
    showcaseNotes: [
      {
        title: 'Overview statistics',
        description:
          'The dashboard summarizes enquiries, items needing attention, active consultations, and booked sessions.',
      },
      {
        title: 'Recent leads',
        description:
          'A single table shows prospect details, interests, current status, and related dates or sessions.',
      },
      {
        title: 'Automation status',
        description:
          'The dashboard labels the Form → Supabase → n8n → Gmail + Cal.com path as active.',
      },
    ],
    techGroups: [
      { category: 'Data', items: ['Supabase'] },
      { category: 'Automation', items: ['n8n'] },
      { category: 'Email & scheduling', items: ['Gmail', 'Cal.com'] },
    ],
    technologyNote:
      'Supabase is visible in the live application’s data requests; the dashboard identifies the automation services above. The application source repository is not included here, so its frontend framework and server-side stack cannot be verified.',
    approachHeading: 'Structure follows the work.',
    developmentApproach:
      'Organized around lead records, pipeline status, scheduled follow-ups, and customer interaction history, keeping the information needed for each next step together.',
    approachParagraphs: [
      'The admin interface opens with a concise overview, then separates lead review from calendar work. Summary counts and attention cues stay at the top level, while dedicated Leads and Calendar destinations provide a clear path into individual records and scheduled consultations.',
    ],
    summaryHeading: 'A clearer place to keep enquiries moving.',
    summaryText:
      'The system brings enquiry details, lead progress, consultation scheduling, and follow-up coordination into a single workspace, making the process easier to review and act on.',
    businessValue: [],
  },
  {
    id: '02',
    slug: 'business-management-platform',
    status: 'CONCEPT / DEMO',
    category: 'Concept Product Architecture',
    isConcept: true,
    title: 'Business Management Platform',
    headline: 'Bring Your Business Operations Together.',
    shortDescription:
      'A concept business platform designed to simplify everyday operations, organize records, and improve activity visibility.',
    cardProblem:
      'Teams lose time piecing together updates across disconnected spreadsheets and separate tools.',
    cardSolution:
      'Brings customer records, daily operations, and reporting views into one structured interface.',
    problem:
      'Growing businesses frequently rely on disconnected tools for customer records, daily task tracking, and operational visibility, forcing owners to piece together updates manually.',
    solution:
      'A unified operational concept workspace bringing customer records, activity oversight, and structured reporting views together under one consistent interface.',
    image: null,
    imageAlt: 'Business Management Platform concept overview',
    requiredAssetHint: null,
    gallery: [],
    liveUrl: null,
    githubUrl: null,
    cardTags: ['Concept Architecture', 'Operations Overview', 'Customer Records'],
    challengeDetails: [
      'Switching between separate customer lists, spreadsheets, and reporting tools slows down everyday decision-making.',
      'Lack of a unified operational overview makes it harder for teams to spot bottlenecks or track active work cleanly.',
    ],
    solutionDetails: [
      'Models an integrated operational layout where business overview metrics, customer records, and reporting views share one predictable navigation structure.',
      'Focuses on clean information hierarchy so managers can inspect key activities without navigating cluttered enterprise menus.',
    ],
    featuresHeading: 'Concept Scope & Demonstrated Areas',
    features: [
      {
        title: 'Business Operations Overview',
        description:
          'Concept workspace organizing day-to-day operational status and priority activities in one place.',
      },
      {
        title: 'Customer Management View',
        description:
          'Structured customer directory concept linking client profiles with active operational context.',
      },
      {
        title: 'Activity Tracking & Coordination',
        description:
          'Clean workflow views intended to keep team responsibilities and status updates transparent.',
      },
      {
        title: 'Structured Reporting Layout',
        description:
          'Editorial reporting interface concept focused on clear operational summaries.',
      },
    ],
    techGroups: [],
    developmentApproach:
      'Structured as a concept exploration focused on reducing interface noise in business software—organizing high-density operational data with clear typographic hierarchy and modular card boundaries.',
    businessValue: [
      'Intended to minimize context switching across separate internal spreadsheets and tools.',
      'Designed to improve operational visibility for small and growing teams.',
      'Establishes a scalable UI blueprint adaptable to custom company workflows.',
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}

export function getAdjacentProjects(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { prevProject: null, nextProject: null };
  }

  return {
    prevProject: index > 0 ? PROJECTS[index - 1] : null,
    nextProject: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
