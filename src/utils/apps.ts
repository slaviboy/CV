import type { AppDevice, PublishedApp } from '@/types/portfolio'

const DEVICES: AppDevice[] = ['phone', 'tablet']

/** "8 phone · 8 tablet", leaving out devices without screenshots. */
export function screenshotSummary(app: PublishedApp): string {
  return DEVICES.filter((device) => app.screenshots[device].length > 0)
    .map((device) => `${app.screenshots[device].length} ${device}`)
    .join(' · ')
}
