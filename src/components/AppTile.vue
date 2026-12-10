<script setup lang="ts">
import { ref } from 'vue'
import { Images } from '@lucide/vue'

import AppDetailsDialog from '@/components/AppDetailsDialog.vue'
import BrandIcon from '@/components/icons/BrandIcon.vue'
import type { PublishedApp } from '@/types/portfolio'
import { screenshotSummary } from '@/utils/apps'

/** A compact app card: cover, icon and description. Opens the details dialog. */
defineProps<{ app: PublishedApp }>()

const detailsOpen = ref(false)
</script>

<template>
  <article
    class="card group relative flex h-full flex-col transition-[border-color,box-shadow] duration-300 hover:border-accent-line hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30"
  >
    <div
      class="pointer-events-none relative aspect-[1024/500] overflow-hidden rounded-t-[calc(1rem-1px)] border-b border-line bg-surface-2"
      aria-hidden="true"
    >
      <img
        v-if="app.cover"
        :src="app.cover"
        alt=""
        width="768"
        height="375"
        loading="lazy"
        decoding="async"
        class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>

    <div class="flex flex-1 flex-col px-5 pb-5">
      <div class="-mt-8 flex items-end gap-3">
        <img
          :src="app.icon"
          :alt="`${app.name} app icon`"
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
          class="pointer-events-none relative size-16 shrink-0 rounded-2xl border-4 border-surface bg-surface shadow-md"
        />
        <p class="pb-1 font-mono text-[11px] tracking-wider text-subtle uppercase">
          {{ app.category }}
        </p>
      </div>

      <h3 class="mt-3 text-lg font-semibold tracking-tight text-fg">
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
      <p class="mt-1 text-sm leading-snug font-medium text-fg/80">{{ app.tagline }}</p>
      <p class="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{{ app.summary }}</p>

      <div class="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
        <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle">
          <Images :size="14" class="text-accent" aria-hidden="true" />
          {{ screenshotSummary(app) }}
        </span>
        <a
          :href="app.storeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="relative z-10 inline-flex items-center gap-1.5 rounded text-sm font-medium text-fg transition-colors hover:text-accent"
        >
          <BrandIcon platform="google-play" :size="15" />
          Google Play
          <span class="sr-only">: {{ app.name }} (opens in a new tab)</span>
        </a>
      </div>
    </div>

    <AppDetailsDialog v-model:open="detailsOpen" :app="app" />
  </article>
</template>
