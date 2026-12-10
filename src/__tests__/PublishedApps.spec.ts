import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import PublishedApps from '../components/PublishedApps.vue'
import { portfolio } from '../data/portfolio'
import type { PublishedApp } from '../types/portfolio'

const featured = portfolio.apps[0]!
const withTablet = portfolio.apps.find((app) => app.screenshots.tablet.length > 0)!
const phoneOnly = portfolio.apps.find((app) => app.screenshots.tablet.length === 0)

// jsdom has no modal dialog support yet, so stand in for the browser's showModal() and close().
const dialogPrototype = HTMLDialogElement.prototype
const originalShowModal = dialogPrototype.showModal
const originalClose = dialogPrototype.close

function mountApps() {
  return mount(PublishedApps, { attachTo: document.body })
}

async function openDetails(wrapper: ReturnType<typeof mountApps>, app: PublishedApp) {
  const button = wrapper
    .findAll('button[aria-haspopup="dialog"]')
    .find((candidate) => candidate.text().startsWith(app.name))!
  await button.trigger('click')
  return wrapper.findAll('dialog').find((dialog) => dialog.attributes('open') !== undefined)!
}

describe('Published apps', () => {
  beforeEach(() => {
    dialogPrototype.showModal = function (this: HTMLDialogElement) {
      this.setAttribute('open', '')
    }
    dialogPrototype.close = function (this: HTMLDialogElement) {
      this.removeAttribute('open')
      this.dispatchEvent(new Event('close'))
    }
  })

  afterEach(() => {
    dialogPrototype.showModal = originalShowModal
    dialogPrototype.close = originalClose
    document.body.innerHTML = ''
  })

  it('shows a card with icon, description and store link for every app', () => {
    const wrapper = mountApps()

    expect(wrapper.findAll('button[aria-haspopup="dialog"]')).toHaveLength(portfolio.apps.length)
    const icons = wrapper
      .findAll('img')
      .map((img) => [img.attributes('alt'), img.attributes('src')])
    for (const app of portfolio.apps) {
      // Matched by value: jsdom's selector engine trips over "&" in attribute selectors.
      expect(icons).toContainEqual([`${app.name} app icon`, app.icon])
      expect(wrapper.text()).toContain(app.summary)
      expect(wrapper.find(`a[href="${app.storeUrl}"]`).exists()).toBe(true)
    }
    // Screenshots are not part of the page until a dialog is opened.
    expect(wrapper.find('dialog img').exists()).toBe(false)
  })

  it('opens a dialog with phone and tablet screenshots and the full description', async () => {
    const wrapper = mountApps()
    const dialog = await openDetails(wrapper, withTablet)

    const phoneShots = dialog.findAll('ul[aria-label$="phone screenshots"] img')
    expect(phoneShots).toHaveLength(withTablet.screenshots.phone.length)
    expect(phoneShots[0]!.attributes('alt')).toContain('on a phone')

    const tabs = dialog.findAll('[role="tab"]')
    expect(tabs.map((tab) => tab.text())).toEqual([
      expect.stringContaining('Phone'),
      expect.stringContaining('Tablet'),
    ])
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')

    await tabs[1]!.trigger('click')
    expect(tabs[1]!.attributes('aria-selected')).toBe('true')
    const tabletShots = dialog.findAll('ul[aria-label$="tablet screenshots"] img')
    expect(tabletShots).toHaveLength(withTablet.screenshots.tablet.length)
    expect(tabletShots[0]!.attributes('alt')).toContain('on a tablet')

    expect(dialog.text()).toContain(withTablet.summary)
    const titles = withTablet.description.flatMap((section) => section.title ?? [])
    const texts = withTablet.description.flatMap((section) =>
      section.blocks.flatMap((block) => (block.kind === 'list' ? block.items : [block.text])),
    )
    for (const text of [...titles, ...texts]) expect(dialog.text()).toContain(text)
  })

  it.skipIf(!phoneOnly)(
    'shows phone screenshots without device tabs for a phone-only app',
    async () => {
      const app = phoneOnly!
      const wrapper = mountApps()
      const dialog = await openDetails(wrapper, app)

      expect(dialog.find('[role="tablist"]').exists()).toBe(false)
      expect(dialog.findAll('ul[aria-label$="phone screenshots"] img')).toHaveLength(
        app.screenshots.phone.length,
      )
    },
  )

  it('closes the dialog from the close button', async () => {
    const wrapper = mountApps()
    const dialog = await openDetails(wrapper, featured)

    await dialog.get('button[aria-label="Close"]').trigger('click')

    expect(dialog.attributes('open')).toBeUndefined()
    expect(dialog.find('img').exists()).toBe(false)
  })
})
