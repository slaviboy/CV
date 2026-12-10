<script setup lang="ts">
import { ref } from 'vue'
import { Images } from '@lucide/vue'

import AppDetailsDialog from '@/components/AppDetailsDialog.vue'
import BrandIcon from '@/components/icons/BrandIcon.vue'
import type { AppScreenshot, PublishedApp } from '@/types/portfolio'
import { screenshotSummary } from '@/utils/apps'

/** The featured app: a large card with a screenshot preview. Opens the details dialog. */
const props = defineProps<{ app: PublishedApp }>()

const detailsOpen = ref(false)

const isLandscape = (shot?: AppScreenshot) => !!shot && shot.width >= shot.height
const { phone, tablet } = props.app.screenshots
/**
 * Decorative preview: a landscape screenshot (ideally a tablet one) with a phone screenshot in
 * front of it, or a row of phone screenshots when there is no landscape one.
 */
const back = [tablet[3], tablet[0], ...phone].find(isLandscape)
const front = [phone[1], phone[0]].find((shot) => shot && shot !== back)
const phoneRow = back ? [] : phone.slice(0, 3)
</script>

<template>
  <article
    class="card group relative grid gap-8 p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent-line hover:shadow-xl hover:shadow-black/5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-12 dark:hover:shadow-black/30"
  >
    <div class="flex flex-col">
      <div class="flex items-center gap-5">
        <img
          :src="app.icon"
          :alt="`${app.name} app icon`"
          width="96"
          height="96"
          loading="lazy"
          decoding="async"
          class="size-20 shrink-0 rounded-[1.35rem] shadow-lg ring-1 shadow-black/10 ring-black/5 sm:size-24 sm:rounded-[1.6rem]"
        />
        <div class="min-w-0">
          <p class="font-mono text-[11px] tracking-wider text-subtle uppercase">
            <span class="text-accent">Featured</span> · {{ app.category }}
          </p>
          <h3 class="mt-1 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            <!-- Stretched button: the whole card opens the screenshots and details. -->
            <button
              type="button"
              class="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
              aria-haspopup="dialog"
              @click="detailsOpen = true"
            >
              {{ app.name }}
              <span class="sr-only">: view screenshots and full description</span>
            </button>
          </h3>
          <p class="mt-1.5 text-sm leading-snug text-muted">{{ app.tagline }}</p>
        </div>
      </div>

      <p class="mt-6 leading-relaxed text-muted">{{ app.summary }}</p>

      <ul class="mt-5 flex flex-wrap gap-2" aria-label="Highlights">
        <li class="chip">{{ app.category }}</li>
        <li v-for="fact in app.facts" :key="fact.label" class="chip">{{ fact.value }}</li>
      </ul>

      <div class="mt-7 flex flex-wrap items-center gap-3">
        <!-- Visual call to action only: clicks land on the stretched button above. -->
        <span class="btn btn-primary pointer-events-none" aria-hidden="true">
          <Images :size="16" />
          Screenshots &amp; details
        </span>
        <a
          :href="app.storeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-secondary relative z-10"
        >
          <BrandIcon platform="google-play" :size="16" />
          Google Play
          <span class="sr-only">: {{ app.name }} (opens in a new tab)</span>
        </a>
      </div>
    </div>

    <div class="pointer-events-none relative isolate pt-2 pb-10 sm:pb-14" aria-hidden="true">
      <div class="absolute inset-x-6 top-6 bottom-0 -z-10 rounded-full bg-accent/15 blur-3xl" />
      <img
        v-if="back"
        :src="back.src"
        alt=""
        :width="back.width"
        :height="back.height"
        loading="lazy"
        decoding="async"
        class="w-[88%] rounded-xl border border-line shadow-xl shadow-black/10 transition-transform duration-500 ease-out group-hover:-translate-y-1"
      />
      <img
        v-if="back && front"
        :src="front.src"
        alt=""
        :width="front.width"
        :height="front.height"
        loading="lazy"
        decoding="async"
        class="absolute right-0 bottom-0 rounded-xl border border-line shadow-2xl shadow-black/25 transition-transform duration-500 ease-out group-hover:translate-y-1"
        :class="isLandscape(front) ? 'w-[58%]' : 'w-[26%]'"
      />
      <div v-if="phoneRow.length > 0" class="flex justify-center gap-4">
        <img
          v-for="shot in phoneRow"
          :key="shot.src"
          :src="shot.src"
          alt=""
          :width="shot.width"
          :height="shot.height"
          loading="lazy"
          decoding="async"
          class="w-[30%] rounded-xl border border-line shadow-xl shadow-black/15"
        />
      </div>
      <span
        class="absolute bottom-1 left-0 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted shadow-sm"
      >
        <Images :size="13" class="text-accent" />
        {{ screenshotSummary(app) }}
      </span>
    </div>

    <AppDetailsDialog v-model:open="detailsOpen" :app="app" />
  </article>
</template>
