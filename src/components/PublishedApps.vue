<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import AppCard from '@/components/AppCard.vue'
import AppTile from '@/components/AppTile.vue'
import BrandIcon from '@/components/icons/BrandIcon.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { portfolio } from '@/data/portfolio'
import { vReveal } from '@/directives/reveal'

const { apps, socials } = portfolio
const [featured, ...others] = apps
const googlePlay = socials.find((social) => social.platform === 'google-play')

const description =
  apps.length === 1
    ? 'Built and published on Google Play. Open it for screenshots and the full description.'
    : `${apps.length} apps I've built and published on Google Play. Open any app for its screenshots and full description.`
</script>

<template>
  <section v-if="featured" id="apps" class="section" aria-labelledby="apps-title">
    <div class="container-page">
      <SectionHeading
        id="apps-title"
        eyebrow="On Google Play"
        :title="apps.length === 1 ? 'My app' : 'Published apps'"
        :description="description"
      />

      <div v-reveal>
        <AppCard :app="featured" />
      </div>

      <ul v-if="others.length > 0" class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(app, index) in others" :key="app.id" v-reveal="(index % 3) * 60">
          <AppTile :app="app" />
        </li>
      </ul>

      <p v-if="googlePlay" v-reveal class="mt-8 flex justify-end">
        <a
          :href="googlePlay.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
        >
          <BrandIcon platform="google-play" :size="16" />
          Developer page on Google Play
          <ArrowUpRight :size="14" aria-hidden="true" />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </p>
    </div>
  </section>
</template>
