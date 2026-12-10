import { portfolio } from './portfolio'

export interface SectionLink {
  id: string
  label: string
}

/**
 * Page sections in display order. Sections without content (e.g. no experience entries yet)
 * are left out, so the navigation never links to an empty section.
 */
export const sections: SectionLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  ...(portfolio.experience.length > 0 ? [{ id: 'experience', label: 'Experience' }] : []),
  ...(portfolio.apps.length > 0 ? [{ id: 'apps', label: 'Apps' }] : []),
  ...(portfolio.aiDevelopment.projects.length > 0 ? [{ id: 'ai', label: 'AI' }] : []),
  ...(portfolio.libraries.length > 0 ? [{ id: 'libraries', label: 'Libraries' }] : []),
  ...(portfolio.education.length > 0 || portfolio.certifications.length > 0
    ? [{ id: 'education', label: 'Education' }]
    : []),
  { id: 'contact', label: 'Contact' },
]
