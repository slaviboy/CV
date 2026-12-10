<script setup lang="ts">
import { CalendarCheck, Puzzle, Rocket, SquareTerminal } from '@lucide/vue'
import type { Component } from 'vue'

import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { portfolio } from '@/data/portfolio'
import { vReveal } from '@/directives/reveal'
import type { AiPracticeIcon } from '@/types/portfolio'

const { intro, practices, toolkit, projects } = portfolio.aiDevelopment

const icons: Record<AiPracticeIcon, Component> = {
  daily: CalendarCheck,
  'ai-first': Rocket,
  harness: SquareTerminal,
  skills: Puzzle,
}
</script>

<template>
  <section v-if="projects.length > 0" id="ai" class="section" aria-labelledby="ai-title">
    <div class="container-page">
      <SectionHeading
        id="ai-title"
        eyebrow="AI-first development"
        title="Building with AI, every day"
        :description="intro"
      />

      <ul v-if="practices.length > 0" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(practice, index) in practices"
          :key="practice.title"
          v-reveal="(index % 4) * 60"
          class="card group relative flex flex-col p-5 transition-colors duration-300 hover:border-accent-line"
        >
          <div class="flex items-center justify-between">
            <span
              class="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent"
              aria-hidden="true"
            >
              <component :is="icons[practice.icon]" :size="20" />
            </span>
            <span class="font-mono text-xs text-subtle" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
          </div>
          <h3 class="mt-5 text-base font-semibold text-fg">{{ practice.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ practice.description }}</p>
        </li>
      </ul>

      <div
        v-if="toolkit.length > 0"
        v-reveal
        class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-dashed border-accent-line bg-accent-soft px-5 py-4"
      >
        <h3 class="font-mono text-xs font-medium tracking-[0.16em] text-accent uppercase">
          AI toolkit
        </h3>
        <ul class="flex flex-wrap gap-2" aria-label="AI toolkit">
          <li v-for="tool in toolkit" :key="tool" class="chip bg-surface text-[13px] text-fg">
            {{ tool }}
          </li>
        </ul>
      </div>

      <div class="mt-20">
        <div v-reveal class="mb-8">
          <h3 class="text-2xl font-semibold tracking-tight text-fg">Built with Claude</h3>
          <p class="mt-2 text-muted">
            Recent projects built AI-first, from 3D browser games and real-time music visuals to
            native Android, GPU physics simulations and a vector design editor for the web.
          </p>
        </div>

        <ul class="grid gap-6 sm:grid-cols-2">
          <li v-for="(project, index) in projects" :key="project.id" v-reveal="(index % 2) * 80">
            <ProjectCard :project="project" badge="Built with Claude" stretched-link="source" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
