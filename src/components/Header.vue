<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SearchModal from './SearchModal.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { useI18n } from '../i18n'

defineProps({
  isDark: Boolean
})

defineEmits(['toggle-theme', 'toggle-sidebar'])

const { t } = useI18n()
const searchOpen = ref(false)

function openSearch() {
  searchOpen.value = true
}

function closeSearch() {
  searchOpen.value = false
}

// Global keyboard shortcut for Cmd/Ctrl+K
function handleKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="sticky top-0 z-40 w-full backdrop-blur flex-none border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95">
    <div class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Left: Logo and mobile menu -->
        <div class="flex items-center gap-4">
          <!-- Mobile menu button -->
          <button
            type="button"
            class="lg:hidden p-2 -ml-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            @click="$emit('toggle-sidebar')"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <!-- Logo -->
          <router-link to="/" class="flex items-center gap-3">
            <div class="h-8 rounded-lgflex items-center justify-center">
              <img class="h-8 text-white" src="/logo.png" alt="VoltPanel Logo" srcset="">
            </div>
            <span class="hidden sm:inline-flex items-center px-2 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300 rounded">
              v1.0
            </span>
          </router-link>
        </div>

        <!-- Center: Search -->
        <div class="hidden md:flex flex-1 max-w-lg mx-8">
          <button
            type="button"
            class="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-lg hover:ring-2 ring-primary-500 transition-shadow"
            @click="searchOpen = true"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>{{ t('header.search') }}</span>
            <kbd class="ml-auto hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-gray-200 dark:bg-gray-700 rounded">
              <span>⌘</span>K
            </kbd>
          </button>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center gap-1">
          <!-- Language Switcher -->
          <LanguageSwitcher />

          <!-- GitHub -->
          <a
            href="https://github.com/rhaima96/voltpanel"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            :title="t('header.github')"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>

          <!-- Theme toggle -->
          <button
            type="button"
            class="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            :title="t('header.toggleTheme')"
            @click="$emit('toggle-theme')"
          >
            <svg v-if="isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- Search Modal -->
  <SearchModal :open="searchOpen" @close="closeSearch" />
</template>
