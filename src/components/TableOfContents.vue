<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../i18n'

const route = useRoute()
const { t, currentLang } = useI18n()
const headings = ref([])
const activeId = ref('')

const extractHeadings = () => {
  const content = document.querySelector('main')
  if (!content) return

  const elements = content.querySelectorAll('h2, h3')
  headings.value = Array.from(elements).map(el => ({
    id: el.id,
    text: el.textContent,
    level: parseInt(el.tagName.charAt(1))
  }))
}

const handleScroll = () => {
  const headingElements = headings.value.map(h => document.getElementById(h.id)).filter(Boolean)

  for (let i = headingElements.length - 1; i >= 0; i--) {
    const el = headingElements[i]
    const rect = el.getBoundingClientRect()
    if (rect.top <= 100) {
      activeId.value = el.id
      return
    }
  }

  if (headingElements.length > 0) {
    activeId.value = headingElements[0].id
  }
}

onMounted(() => {
  setTimeout(extractHeadings, 100)
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

watch(() => route.path, () => {
  setTimeout(extractHeadings, 100)
})

// Re-extract headings when language changes (headings text changes in DOM)
watch(currentLang, () => {
  setTimeout(extractHeadings, 150)
})

const scrollToHeading = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div v-if="headings.length > 0">
    <h4 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
      {{ t('common.onThisPage') }}
    </h4>
    <nav class="space-y-1">
      <a
        v-for="heading in headings"
        :key="heading.id"
        :href="`#${heading.id}`"
        :class="[
          'toc-link',
          { active: activeId === heading.id },
          heading.level === 3 ? 'pl-4' : ''
        ]"
        @click.prevent="scrollToHeading(heading.id)"
      >
        {{ heading.text }}
      </a>
    </nav>
  </div>
</template>
