/**
 * Content model for the portfolio. All content lives in `src/data/portfolio.ts`;
 * components only render what these types describe.
 */

export type SocialPlatform = 'github' | 'linkedin' | 'google-play' | 'email'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  url: string
  /** Short handle or address shown next to the icon, e.g. "slaviboy". */
  handle: string
}

export interface Profile {
  name: string
  /** Handle used as the wordmark in the navigation. */
  nickname: string
  title: string
  greeting: string
  location: string
  email: string
  /** One or two sentences for the hero. */
  intro: string
  /** Paragraphs for the About section. */
  about: string[]
  /** A few core technologies highlighted in the hero. */
  focus: string[]
  spokenLanguages: string[]
  /** Path relative to Vite's `public/` directory. */
  cvPdfPath?: string
}

export interface Stat {
  value: string
  label: string
}

export type SkillCategoryIcon =
  | 'languages'
  | 'android'
  | 'architecture'
  | 'concurrency'
  | 'networking'
  | 'data'
  | 'testing'
  | 'tools'

export interface Skill {
  name: string
  /** Optional qualifier, e.g. "GLES 2.0 / 3.0". */
  detail?: string
}

export interface SkillGroup {
  title: string
  icon: SkillCategoryIcon
  skills: Skill[]
}

export interface Experience {
  role: string
  company: string
  companyUrl?: string
  location?: string
  /** ISO year-month, e.g. "2021-03". */
  start: string
  /** ISO year-month, or omit for a current position. */
  end?: string
  description: string
  highlights?: string[]
  technologies?: string[]
}

export type ProjectCategory = 'android' | 'web'

export type ProjectLinkKind = 'source' | 'demo' | 'store' | 'video'

export interface ProjectLink {
  kind: ProjectLinkKind
  label: string
  url: string
}

export interface ProjectImage {
  /** Default screenshot (used in the light theme, and in both themes if `darkSrc` is omitted). */
  src: string
  /** Optional variant shown in the dark theme. */
  darkSrc?: string
  alt: string
  width: number
  height: number
}

export interface Project {
  id: string
  name: string
  category: ProjectCategory
  description: string
  technologies: string[]
  links: ProjectLink[]
  image?: ProjectImage
}

export interface OpenSourceProject {
  name: string
  description: string
  language: string
  url: string
  homepage?: string
}

export interface Education {
  degree: string
  institution: string
  location: string
  /** ISO year-month. */
  start: string
  /** ISO year-month. */
  end: string
  kind: 'university' | 'school'
}

export interface Certification {
  name: string
  issuer: string
  /** ISO year-month. */
  date: string
  credentialUrl?: string
}

export type AppDevice = 'phone' | 'tablet'

export interface AppScreenshot {
  src: string
  alt: string
  width: number
  height: number
}

/** A block of an app's store description: a paragraph (optionally with a short label) or a list. */
export type AppDescriptionBlock =
  { kind: 'text'; text: string; label?: string } | { kind: 'list'; items: string[] }

/** A part of an app's store description, split at the listing's own headings. */
export interface AppDescriptionSection {
  title?: string
  blocks: AppDescriptionBlock[]
}

export interface AppFact {
  label: string
  /** Self-describing value, also shown on its own as a chip on the card, e.g. "Free". */
  value: string
}

/** An app published on Google Play, shown in the Apps section with a details dialog. */
export interface PublishedApp {
  id: string
  name: string
  /** The store's short description. */
  tagline: string
  /** The store category, e.g. "Music & Audio". */
  category: string
  /** Square launcher icon. */
  icon: string
  /** The store's feature graphic (1024×500), used as the cover of the app's card. */
  cover?: string
  /** Opening paragraph of the store description, shown on the card and in the dialog. */
  summary: string
  /** The rest of the store description. */
  description: AppDescriptionSection[]
  facts: AppFact[]
  storeUrl: string
  /** Store screenshots per device. A device with no screenshots gets no tab. */
  screenshots: Record<AppDevice, AppScreenshot[]>
}

export type AiPracticeIcon = 'daily' | 'ai-first' | 'harness' | 'skills'

export interface AiPractice {
  title: string
  description: string
  icon: AiPracticeIcon
}

export interface AiDevelopment {
  /** Short introduction shown under the section heading. */
  intro: string
  /** How AI fits into the way I work, shown as cards above the projects. */
  practices: AiPractice[]
  /** AI tools and techniques, shown as chips. */
  toolkit: string[]
  projects: Project[]
}

export interface Portfolio {
  profile: Profile
  socials: SocialLink[]
  stats: Stat[]
  skillGroups: SkillGroup[]
  experience: Experience[]
  /** Published Google Play apps; the first is featured. Each card opens a details dialog. */
  apps: PublishedApp[]
  projects: Project[]
  aiDevelopment: AiDevelopment
  openSource: OpenSourceProject[]
  education: Education[]
  certifications: Certification[]
}
