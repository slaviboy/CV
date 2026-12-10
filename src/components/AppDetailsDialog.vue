<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useTemplateRef, watch } from 'vue'
import { ChevronLeft, ChevronRight, Check, Smartphone, Tablet, X } from '@lucide/vue'

import BrandIcon from '@/components/icons/BrandIcon.vue'
import { useReducedMotion } from '@/composables/useReducedMotion'
import type { AppDescriptionSection, AppDevice, PublishedApp } from '@/types/portfolio'
import { screenshotSummary } from '@/utils/apps'

/**
 * Modal with an app's store screenshots (one tab per device) and its full description.
 * Uses the native <dialog> element, so focus trapping, Escape and returning focus to the
 * trigger come from the browser. The content is only rendered while open, so the screenshots
 * are not downloaded until someone asks to see them.
 */
const props = defineProps<{ app: PublishedApp }>()
const open = defineModel<boolean>('open', { required: true })

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const strip = useTemplateRef<HTMLUListElement>('strip')
const reducedMotion = useReducedMotion()

const uid = useId()
const titleId = `${uid}-title`
const tabId = (device: AppDevice) => `${uid}-tab-${device}`
const panelId = `${uid}-panel`

const deviceLabels: Record<AppDevice, string> = { phone: 'Phone', tablet: 'Tablet' }
const deviceIcons = { phone: Smartphone, tablet: Tablet } as const

const devices = computed(() =>
  (['phone', 'tablet'] as const).filter((device) => props.app.screenshots[device].length > 0),
)
const activeDevice = ref<AppDevice>(devices.value[0] ?? 'phone')
const screenshots = computed(() => props.app.screenshots[activeDevice.value])

/** Untitled sections read as running text; runs of titled sections are laid out in columns. */
const descriptionRuns = computed(() => {
  const runs: { titled: boolean; sections: AppDescriptionSection[] }[] = []
  for (const section of props.app.description) {
    const titled = Boolean(section.title)
    const last = runs[runs.length - 1]
    if (last && last.titled === titled) last.sections.push(section)
    else runs.push({ titled, sections: [section] })
  }
  return runs
})

const facts = computed(() => [{ label: 'Category', value: props.app.category }, ...props.app.facts])

// Scroll state of the screenshot strip, read from the strip itself so it stays right for any mix
// of portrait and landscape screenshots, and for sets that fit without scrolling.
const canScrollBack = ref(false)
const canScrollForward = ref(false)
const overflows = computed(() => canScrollBack.value || canScrollForward.value)

function updateScrollState() {
  const element = strip.value
  if (!element) return
  const max = element.scrollWidth - element.clientWidth
  canScrollBack.value = element.scrollLeft > 1
  canScrollForward.value = element.scrollLeft < max - 1
}

function scrollPage(direction: 1 | -1) {
  const element = strip.value
  if (!element) return
  element.scrollBy({
    left: direction * element.clientWidth * 0.8,
    behavior: reducedMotion.value ? 'auto' : 'smooth',
  })
}

let resizeObserver: ResizeObserver | undefined

watch(strip, (element) => {
  resizeObserver?.disconnect()
  if (!element || typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(updateScrollState)
  resizeObserver.observe(element)
})

onBeforeUnmount(() => resizeObserver?.disconnect())

watch(
  open,
  async (isOpen) => {
    const element = dialog.value
    if (!element) return
    if (isOpen && !element.open) {
      activeDevice.value = devices.value[0] ?? 'phone'
      element.showModal()
      await nextTick()
      updateScrollState()
    } else if (!isOpen && element.open) {
      element.close()
    }
  },
  { flush: 'post' },
)

/** Clicks on the <dialog> element itself can only come from the backdrop around the panel. */
function onDialogClick(event: MouseEvent) {
  if (event.target === dialog.value) open.value = false
}

async function selectDevice(device: AppDevice, { focus = false } = {}) {
  activeDevice.value = device
  await nextTick()
  updateScrollState()
  if (focus) document.getElementById(tabId(device))?.focus()
}

/** Roving focus between the device tabs with the arrow, Home and End keys. */
function onTabKeydown(event: KeyboardEvent) {
  const list = devices.value
  const current = list.indexOf(activeDevice.value)
  const next: Record<string, number> = {
    ArrowRight: (current + 1) % list.length,
    ArrowLeft: (current - 1 + list.length) % list.length,
    Home: 0,
    End: list.length - 1,
  }
  const index = next[event.key]
  const device = index === undefined ? undefined : list[index]
  if (!device) return
  event.preventDefault()
  selectDevice(device, { focus: true })
}
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="titleId"
    class="app-dialog m-auto h-dvh max-h-none w-full max-w-none flex-col overflow-hidden border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm open:flex sm:h-fit sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)] sm:max-w-5xl sm:rounded-2xl sm:border"
    @close="open = false"
    @click="onDialogClick"
  >
    <template v-if="open">
      <header class="flex shrink-0 items-center gap-4 border-b border-line px-5 py-4 sm:px-6">
        <img
          :src="app.icon"
          alt=""
          width="56"
          height="56"
          class="size-12 shrink-0 rounded-xl ring-1 ring-black/5 sm:size-14 sm:rounded-2xl"
        />
        <div class="min-w-0 flex-1">
          <h2 :id="titleId" class="truncate text-lg font-semibold tracking-tight sm:text-xl">
            {{ app.name }}
          </h2>
          <p class="line-clamp-1 text-sm text-muted">{{ app.tagline }}</p>
        </div>
        <a
          :href="app.storeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary hidden sm:inline-flex"
        >
          <BrandIcon platform="google-play" :size="16" />
          Google Play
          <span class="sr-only">(opens in a new tab)</span>
        </a>
        <button
          type="button"
          class="icon-btn shrink-0"
          aria-label="Close"
          autofocus
          @click="open = false"
        >
          <X :size="20" aria-hidden="true" />
        </button>
      </header>

      <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-6">
        <div class="flex min-h-10 flex-wrap items-center justify-between gap-3">
          <div
            v-if="devices.length > 1"
            role="tablist"
            aria-label="Screenshots by device"
            class="inline-flex rounded-full border border-line-strong p-1"
            @keydown="onTabKeydown"
          >
            <button
              v-for="device in devices"
              :id="tabId(device)"
              :key="device"
              type="button"
              role="tab"
              :aria-selected="activeDevice === device"
              :aria-controls="panelId"
              :tabindex="activeDevice === device ? 0 : -1"
              class="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200"
              :class="activeDevice === device ? 'bg-fg text-bg' : 'text-muted hover:text-fg'"
              @click="selectDevice(device)"
            >
              <component :is="deviceIcons[device]" :size="15" aria-hidden="true" />
              {{ deviceLabels[device] }}
              <span class="font-mono text-xs opacity-60">{{ app.screenshots[device].length }}</span>
            </button>
          </div>
          <p v-else class="flex items-center gap-2 text-sm font-medium text-muted">
            <component :is="deviceIcons[activeDevice]" :size="15" aria-hidden="true" />
            {{ deviceLabels[activeDevice] }} screenshots
            <span class="font-mono text-xs opacity-60">{{ screenshots.length }}</span>
          </p>

          <div v-if="overflows" class="hidden gap-2 sm:flex">
            <button
              type="button"
              class="inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-fg transition-[opacity,background-color] duration-200 hover:bg-surface-2 disabled:opacity-35"
              :disabled="!canScrollBack"
              aria-label="Scroll screenshots back"
              @click="scrollPage(-1)"
            >
              <ChevronLeft :size="18" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-fg transition-[opacity,background-color] duration-200 hover:bg-surface-2 disabled:opacity-35"
              :disabled="!canScrollForward"
              aria-label="Scroll screenshots forward"
              @click="scrollPage(1)"
            >
              <ChevronRight :size="18" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          :id="panelId"
          :role="devices.length > 1 ? 'tabpanel' : undefined"
          :aria-labelledby="devices.length > 1 ? tabId(activeDevice) : undefined"
          class="-mx-5 mt-5 sm:-mx-6"
        >
          <!-- Keyed by device so switching tabs starts again at the first screenshot. Each slide
               is sized from its own aspect ratio; auto margins centre a set that fits. -->
          <ul
            ref="strip"
            :key="activeDevice"
            class="app-strip flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-3 [--strip-h:min(52vh,24rem)] sm:scroll-px-6 sm:gap-4 sm:px-6 sm:[--strip-h:min(58vh,32rem)] [&>li:first-child]:ml-auto [&>li:last-child]:mr-auto"
            :tabindex="overflows ? 0 : -1"
            :aria-label="`${app.name} ${deviceLabels[activeDevice].toLowerCase()} screenshots`"
            @scroll.passive="updateScrollState"
          >
            <li
              v-for="(shot, index) in screenshots"
              :key="shot.src"
              class="shrink-0 snap-start"
              :style="{
                width: `min(86%, calc(var(--strip-h) * ${shot.width} / ${shot.height}))`,
                aspectRatio: `${shot.width} / ${shot.height}`,
              }"
            >
              <img
                :src="shot.src"
                :alt="shot.alt"
                :width="shot.width"
                :height="shot.height"
                :loading="index < 3 ? 'eager' : 'lazy'"
                decoding="async"
                class="size-full rounded-xl border border-line bg-surface-2 object-cover"
              />
            </li>
          </ul>
        </div>

        <div class="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div>
            <h3 class="text-xl font-semibold tracking-tight">About this app</h3>
            <p class="mt-3 text-base leading-relaxed text-muted sm:text-lg">{{ app.summary }}</p>

            <template v-for="(run, runIndex) in descriptionRuns" :key="runIndex">
              <div v-if="run.titled" class="mt-8 gap-x-8 sm:columns-2">
                <section
                  v-for="section in run.sections"
                  :key="section.title"
                  class="mb-7 break-inside-avoid"
                >
                  <h4
                    class="font-mono text-[11px] font-medium tracking-[0.16em] text-accent uppercase"
                  >
                    {{ section.title }}
                  </h4>
                  <template v-for="(block, blockIndex) in section.blocks" :key="blockIndex">
                    <ul v-if="block.kind === 'list'" class="mt-3 space-y-2">
                      <li
                        v-for="item in block.items"
                        :key="item"
                        class="flex gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <Check :size="16" class="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        {{ item }}
                      </li>
                    </ul>
                    <p v-else class="mt-3 text-sm leading-relaxed text-muted">
                      <strong v-if="block.label" class="font-semibold text-fg">
                        {{ block.label }}.
                      </strong>
                      {{ block.text }}
                    </p>
                  </template>
                </section>
              </div>

              <div
                v-else
                class="mt-6 space-y-3 text-sm leading-relaxed text-muted"
                :class="{ 'border-t border-line pt-6': runIndex > 0 }"
              >
                <template v-for="(section, sectionIndex) in run.sections" :key="sectionIndex">
                  <template v-for="(block, blockIndex) in section.blocks" :key="blockIndex">
                    <ul v-if="block.kind === 'list'" class="space-y-2">
                      <li v-for="item in block.items" :key="item" class="flex gap-2.5">
                        <Check :size="16" class="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        {{ item }}
                      </li>
                    </ul>
                    <p v-else>
                      <strong v-if="block.label" class="font-semibold text-fg">
                        {{ block.label }}.
                      </strong>
                      {{ block.text }}
                    </p>
                  </template>
                </template>
              </div>
            </template>
          </div>

          <aside class="lg:sticky lg:top-0 lg:self-start">
            <dl class="card divide-y divide-line px-5">
              <div v-for="fact in facts" :key="fact.label" class="py-3.5">
                <dt class="font-mono text-[11px] tracking-wider text-subtle uppercase">
                  {{ fact.label }}
                </dt>
                <dd class="mt-1 text-sm font-medium text-fg">{{ fact.value }}</dd>
              </div>
              <div class="py-3.5">
                <dt class="font-mono text-[11px] tracking-wider text-subtle uppercase">
                  Screenshots
                </dt>
                <dd class="mt-1 text-sm font-medium text-fg">{{ screenshotSummary(app) }}</dd>
              </div>
            </dl>
            <a
              :href="app.storeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary mt-4 w-full"
            >
              <BrandIcon platform="google-play" :size="16" />
              Get it on Google Play
              <span class="sr-only">(opens in a new tab)</span>
            </a>
          </aside>
        </div>
      </div>
    </template>
  </dialog>
</template>
