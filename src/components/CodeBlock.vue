<script setup>
import { ref, onMounted, computed } from 'vue'

const props = defineProps({
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    default: 'php'
  },
  filename: {
    type: String,
    default: ''
  }
})

const highlightedCode = ref('')
const copied = ref(false)

onMounted(async () => {
  try {
    const { codeToHtml } = await import('shiki')
    highlightedCode.value = await codeToHtml(props.code.trim(), {
      lang: props.language,
      theme: 'github-dark'
    })
  } catch (e) {
    // Fallback to plain code if shiki fails
    highlightedCode.value = `<pre class="shiki"><code>${escapeHtml(props.code.trim())}</code></pre>`
  }
})

const escapeHtml = (str) => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

const copyCode = async () => {
  await navigator.clipboard.writeText(props.code.trim())
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

const languageLabel = computed(() => {
  const labels = {
    php: 'PHP',
    bash: 'Terminal',
    shell: 'Terminal',
    vue: 'Vue',
    javascript: 'JavaScript',
    js: 'JavaScript',
    json: 'JSON',
    html: 'HTML',
    css: 'CSS'
  }
  return labels[props.language] || props.language.toUpperCase()
})
</script>

<template>
  <div class="relative group my-6 rounded-lg overflow-hidden bg-gray-900">
    <!-- Header -->
    <div class="flex items-center justify-between px-4 py-2 bg-gray-800/50 border-b border-gray-700">
      <div class="flex items-center gap-3">
        <span class="text-xs font-medium text-gray-400">{{ languageLabel }}</span>
        <span v-if="filename" class="text-xs text-gray-500">{{ filename }}</span>
      </div>
      <button
        type="button"
        class="flex items-center gap-1.5 px-2 py-1 text-xs text-gray-400 hover:text-white bg-gray-700/50 hover:bg-gray-700 rounded transition-colors"
        @click="copyCode"
      >
        <svg v-if="!copied" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <svg v-else class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        {{ copied ? 'Copied!' : 'Copy' }}
      </button>
    </div>

    <!-- Code content -->
    <div class="overflow-x-auto" v-html="highlightedCode" />
  </div>
</template>
