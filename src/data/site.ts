/* ------------------------------------------------------------------
   SITE SETTINGS + THE LABEL SYSTEM
   Everything the blog uses to label ("code") posts lives in this file.
   ------------------------------------------------------------------ */

export const SITE = {
  name: 'Liviu',
  title: 'Liviu — Passion Project process log',
  description:
    'The process blog of my UX passion project: plan, research, decisions and reflections, labelled so you can find anything fast.',
  year: '2026–2027',
};

/* 1. POST TYPE — one per post. Matches the assignment brief. */
export const TYPE_KEYS = [
  'plan-of-attack',
  'target-job',
  'whiteboard',
  'influencers',
  'muchness',
  'process',
] as const;
export type TypeKey = (typeof TYPE_KEYS)[number];

export const TYPES: Record<TypeKey, { label: string; code: string; question: string; color: string }> = {
  'plan-of-attack': {
    label: 'Plan of attack',
    code: 'POA',
    question: 'What are your goals, milestones and criteria of success?',
    color: '#8ec3d4',
  },
  'target-job': {
    label: 'Target job',
    code: 'JOB',
    question: 'Which job are you aiming for, and how do your skills match it?',
    color: '#d6b56c',
  },
  whiteboard: {
    label: 'Whiteboard challenge',
    code: 'WBC',
    question: 'How do you break down a design brief?',
    color: '#a596e0',
  },
  influencers: {
    label: 'Influencers',
    code: 'INF',
    question: 'Who inspires you, and how do you keep up with the industry?',
    color: '#86c497',
  },
  muchness: {
    label: 'Muchness',
    code: 'MCH',
    question: 'What have you done that makes you stand out?',
    color: '#e08aaf',
  },
  process: {
    label: 'Process',
    code: 'PRC',
    question: 'What did you do, decide and learn during the project?',
    color: '#b9bcc4',
  },
};

/* 2. DESIGN PHASE — zero or more per post. */
export const PHASE_KEYS = ['research', 'define', 'ideate', 'prototype', 'test', 'reflect'] as const;
export type PhaseKey = (typeof PHASE_KEYS)[number];
export const PHASES: Record<PhaseKey, string> = {
  research: 'Research',
  define: 'Define',
  ideate: 'Ideate',
  prototype: 'Prototype',
  test: 'Test',
  reflect: 'Reflect',
};

/* 3. STATUS — one per post. */
export const STATUS_KEYS = ['done', 'ongoing', 'planned'] as const;
export type StatusKey = (typeof STATUS_KEYS)[number];
export const STATUSES: Record<StatusKey, string> = {
  done: 'Done',
  ongoing: 'Ongoing',
  planned: 'Planned',
};

/* 4. LEARNING OUTCOMES (OLR) — filtered on their own page. */
export const OUTCOME_CODES = [
  'OLR01-I-1',
  'OLR02-T-3',
  'OLR02-I-1',
  'OLR03-I-2',
  'OLR05-I-3',
  'OLR07-I-1',
  'OLR10-I-1',
] as const;
export type OutcomeCode = (typeof OUTCOME_CODES)[number];

export const OUTCOMES: { code: OutcomeCode; short: string; text: string }[] = [
  {
    code: 'OLR01-I-1',
    short: 'Concept from insight',
    text: 'The student synthesises insights about a complex challenge into a compelling digital interactive concept.',
  },
  {
    code: 'OLR02-T-3',
    short: 'Questioning my workflow',
    text: 'The student critically questions their own workflow and the choices they have made.',
  },
  {
    code: 'OLR02-I-1',
    short: 'Justified process choices',
    text: 'The student justifies process-related choices in relation to the briefing, strategy and intended end result.',
  },
  {
    code: 'OLR03-I-2',
    short: 'Holistic perspective',
    text: 'The student adopts a holistic perspective when designing applications and experiences.',
  },
  {
    code: 'OLR05-I-3',
    short: 'Inclusive & empathetic',
    text: 'The student creates from an inclusive and empathetic mindset in all phases of a project.',
  },
  {
    code: 'OLR07-I-1',
    short: 'Personal development plan',
    text: 'The student maintains a personal development plan for future career ambitions in an (inter)national context.',
  },
  {
    code: 'OLR10-I-1',
    short: 'Resilience & growth',
    text: 'The student demonstrates a resilient attitude by turning challenges into growth.',
  },
];
