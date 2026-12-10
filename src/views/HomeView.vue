<script setup lang="ts">
import About from '@/components/About.vue'
import AiDevelopment from '@/components/AiDevelopment.vue'
import Contact from '@/components/Contact.vue'
import Education from '@/components/Education.vue'
import Experience from '@/components/Experience.vue'
import Hero from '@/components/Hero.vue'
import Libraries from '@/components/Libraries.vue'
import PublishedApps from '@/components/PublishedApps.vue'
import Skills from '@/components/Skills.vue'
</script>

<template>
  <Hero />
  <About />
  <Skills />
  <!-- Sections render nothing when their data is empty. -->
  <Experience />
  <PublishedApps />
  <AiDevelopment />
  <Libraries />
  <Education />
  <Contact />
</template>
