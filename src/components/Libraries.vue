<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import BrandIcon from '@/components/icons/BrandIcon.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { portfolio } from '@/data/portfolio'
import { vReveal } from '@/directives/reveal'

const { libraries, socials } = portfolio
const github = socials.find((social) => social.platform === 'github')
</script>

<template>
  <section
    v-if="libraries.length > 0"
    id="libraries"
    class="section"
    aria-labelledby="libraries-title"
  >
    <div class="container-page">
      <SectionHeading
        id="libraries-title"
        eyebrow="Open source"
        title="Libraries"
        description="Android libraries I share on GitHub, ready to add to a project through JitPack."
      />

      <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="(library, index) in libraries" :key="library.id" v-reveal="(index % 3) * 80">
          <ProjectCard :project="library" stretched-link="source" />
        </li>
      </ul>

      <a
        v-if="github"
        v-reveal
        :href="github.url"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
      >
        <BrandIcon platform="github" :size="16" />
        All repositories on GitHub
        <ArrowUpRight :size="14" aria-hidden="true" />
        <span class="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  </section>
</template>
