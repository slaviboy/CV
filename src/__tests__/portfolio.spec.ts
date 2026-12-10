import { describe, expect, it } from 'vitest'

import { portfolio } from '../data/portfolio'
import { sections } from '../data/sections'

const ISO_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/

function allProjects() {
  return [...portfolio.aiDevelopment.projects, ...portfolio.libraries]
}

function allUrls(): string[] {
  return [
    ...portfolio.socials.map((social) => social.url),
    ...allProjects().flatMap((project) => project.links.map((link) => link.url)),
    ...portfolio.apps.map((app) => app.storeUrl),
  ]
}

describe('portfolio data', () => {
  it('has the core profile information', () => {
    expect(portfolio.profile.name).toBe('Stanislav Georgiev')
    expect(portfolio.profile.title).toBe('Android Developer')
    expect(portfolio.profile.email).toBe('slavi94slavi94@gmail.com')
  })

  it('uses unique project and app ids', () => {
    const ids = [...allProjects(), ...portfolio.apps].map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('only links to absolute https URLs', () => {
    for (const url of allUrls()) {
      expect(new URL(url).protocol).toBe('https:')
    }
  })

  it('gives every project screenshot descriptive alt text and dimensions', () => {
    for (const project of allProjects()) {
      if (!project.image) continue
      expect(project.image.alt.length).toBeGreaterThan(10)
      expect(project.image.width).toBeGreaterThan(0)
      expect(project.image.height).toBeGreaterThan(0)
    }
  })

  it('gives every app an icon, a description and described screenshots', () => {
    expect(portfolio.apps.length).toBeGreaterThan(0)
    for (const app of portfolio.apps) {
      expect(app.icon).toBeTruthy()
      expect(app.category).toBeTruthy()
      expect(app.tagline.length).toBeGreaterThan(10)
      expect(app.summary.length).toBeGreaterThan(20)
      expect(new URL(app.storeUrl).hostname).toBe('play.google.com')

      expect(app.description.every((section) => section.blocks.length > 0)).toBe(true)
      const texts = app.description.flatMap((section) =>
        section.blocks.flatMap((block) => (block.kind === 'list' ? block.items : [block.text])),
      )
      expect(texts.length).toBeGreaterThan(0)
      expect(texts.every((text) => text.trim().length > 0)).toBe(true)

      const screenshots = [...app.screenshots.phone, ...app.screenshots.tablet]
      expect(screenshots.length).toBeGreaterThan(0)
      for (const shot of screenshots) {
        expect(shot.src).toBeTruthy()
        expect(shot.alt.length).toBeGreaterThan(10)
        expect(shot.width).toBeGreaterThan(0)
        expect(shot.height).toBeGreaterThan(0)
      }
      expect(new Set(screenshots.map((shot) => shot.src)).size).toBe(screenshots.length)
    }
  })

  it('describes how AI is used day to day', () => {
    const { practices, toolkit } = portfolio.aiDevelopment
    expect(practices.length).toBeGreaterThan(0)
    expect(new Set(practices.map((practice) => practice.title)).size).toBe(practices.length)
    expect(new Set(toolkit).size).toBe(toolkit.length)
  })

  it('uses ISO year-month dates', () => {
    for (const item of portfolio.education) {
      expect(item.start).toMatch(ISO_MONTH)
      expect(item.end).toMatch(ISO_MONTH)
      expect(item.start < item.end).toBe(true)
    }
    for (const job of portfolio.experience) {
      expect(job.start).toMatch(ISO_MONTH)
      expect(job.end ?? job.start).toMatch(ISO_MONTH)
    }
  })

  it('only lists sections that have content', () => {
    const ids = sections.map((section) => section.id)
    expect(ids.includes('experience')).toBe(portfolio.experience.length > 0)
    expect(ids.includes('apps')).toBe(portfolio.apps.length > 0)
    expect(ids.includes('ai')).toBe(portfolio.aiDevelopment.projects.length > 0)
    expect(ids.includes('libraries')).toBe(portfolio.libraries.length > 0)
    expect(ids).not.toContain('projects')
    expect(ids).toContain('contact')
  })
})
