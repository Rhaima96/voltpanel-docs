<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../i18n'

const props = defineProps({
  open: Boolean
})

const emit = defineEmits(['close'])

const router = useRouter()
const { t, currentLang } = useI18n()
const searchQuery = ref('')
const searchInput = ref(null)
const selectedIndex = ref(0)

// Documentation pages for search with translation keys
const pageDefinitions = [
  // Introduction
  { titleKey: 'nav.overview', path: '/docs/introduction/overview', sectionKey: 'nav.introduction', keywords: ['getting started', 'introduction', 'voltpanel', 'admin panel'] },
  { titleKey: 'nav.installation', path: '/docs/introduction/installation', sectionKey: 'nav.introduction', keywords: ['install', 'composer', 'setup', 'requirements'] },
  { titleKey: 'nav.configuration', path: '/docs/introduction/configuration', sectionKey: 'nav.introduction', keywords: ['config', 'settings', 'environment'] },

  // Resources
  { titleKey: 'nav.overview', path: '/docs/resources/overview', sectionKey: 'nav.resources', keywords: ['crud', 'model', 'eloquent'] },
  { titleKey: 'nav.creatingResources', path: '/docs/resources/creating-resources', sectionKey: 'nav.resources', keywords: ['create', 'new resource', 'artisan'] },
  { titleKey: 'nav.navigation', path: '/docs/resources/navigation', sectionKey: 'nav.resources', keywords: ['navigation', 'menu', 'sidebar'] },

  // Forms
  { titleKey: 'nav.overview', path: '/docs/forms/overview', sectionKey: 'nav.forms', keywords: ['form', 'input', 'fields'] },
  { titleKey: 'nav.textInput', path: '/docs/forms/text-input', sectionKey: 'nav.forms', keywords: ['text', 'input', 'string', 'email', 'password'] },
  { titleKey: 'nav.select', path: '/docs/forms/select', sectionKey: 'nav.forms', keywords: ['select', 'dropdown', 'options', 'relationship'] },
  { titleKey: 'nav.datePicker', path: '/docs/forms/date-picker', sectionKey: 'nav.forms', keywords: ['date', 'datetime', 'calendar', 'time'] },
  { titleKey: 'nav.fileUpload', path: '/docs/forms/file-upload', sectionKey: 'nav.forms', keywords: ['file', 'upload', 'image', 'attachment'] },
  { titleKey: 'nav.richEditor', path: '/docs/forms/rich-editor', sectionKey: 'nav.forms', keywords: ['wysiwyg', 'editor', 'html', 'rich text'] },
  { titleKey: 'nav.layout', path: '/docs/forms/layout', sectionKey: 'nav.forms', keywords: ['layout', 'grid', 'columns', 'section', 'tabs'] },

  // Tables
  { titleKey: 'nav.overview', path: '/docs/tables/overview', sectionKey: 'nav.tables', keywords: ['table', 'list', 'grid'] },
  { titleKey: 'nav.columns', path: '/docs/tables/columns', sectionKey: 'nav.tables', keywords: ['columns', 'text column', 'image column', 'badge'] },
  { titleKey: 'nav.filters', path: '/docs/tables/filters', sectionKey: 'nav.tables', keywords: ['filters', 'search', 'query'] },
  { titleKey: 'nav.sorting', path: '/docs/tables/sorting', sectionKey: 'nav.tables', keywords: ['sorting', 'order', 'asc', 'desc'] },

  // Actions
  { titleKey: 'nav.overview', path: '/docs/actions/overview', sectionKey: 'nav.actions', keywords: ['actions', 'buttons', 'operations'] },
  { titleKey: 'nav.bulkActions', path: '/docs/actions/bulk-actions', sectionKey: 'nav.actions', keywords: ['bulk', 'mass', 'multiple', 'batch'] },
  { titleKey: 'nav.customActions', path: '/docs/actions/custom-actions', sectionKey: 'nav.actions', keywords: ['custom', 'action', 'button'] },

  // Dashboard
  { titleKey: 'nav.overview', path: '/docs/dashboard/overview', sectionKey: 'nav.dashboard', keywords: ['dashboard', 'home', 'stats'] },
  { titleKey: 'nav.widgets', path: '/docs/dashboard/widgets', sectionKey: 'nav.dashboard', keywords: ['widgets', 'cards', 'statistics'] },
  { titleKey: 'nav.charts', path: '/docs/dashboard/charts', sectionKey: 'nav.dashboard', keywords: ['charts', 'graphs', 'analytics'] },

  // Authorization
  { titleKey: 'nav.overview', path: '/docs/authorization/overview', sectionKey: 'nav.authorization', keywords: ['auth', 'permission', 'access'] },
  { titleKey: 'nav.roles', path: '/docs/authorization/roles', sectionKey: 'nav.authorization', keywords: ['roles', 'permissions', 'rbac'] },
  { titleKey: 'nav.policies', path: '/docs/authorization/policies', sectionKey: 'nav.authorization', keywords: ['policy', 'gate', 'authorize'] },

  // Advanced
  { titleKey: 'nav.activityLog', path: '/docs/advanced/activity-log', sectionKey: 'nav.advanced', keywords: ['activity', 'log', 'audit', 'history'] },
  { titleKey: 'nav.multiTenancy', path: '/docs/advanced/multi-tenancy', sectionKey: 'nav.advanced', keywords: ['tenant', 'multi-tenant', 'saas'] },
  { titleKey: 'nav.exportImport', path: '/docs/advanced/export-import', sectionKey: 'nav.advanced', keywords: ['export', 'import', 'csv', 'excel'] },
  { titleKey: 'nav.mediaLibrary', path: '/docs/advanced/media-library', sectionKey: 'nav.advanced', keywords: ['media', 'files', 'images', 'upload'] },
  { titleKey: 'nav.comments', path: '/docs/advanced/comments', sectionKey: 'nav.advanced', keywords: ['comments', 'notes', 'feedback'] },
  { titleKey: 'nav.settings', path: '/docs/advanced/settings', sectionKey: 'nav.advanced', keywords: ['settings', 'options', 'configuration'] },
  { titleKey: 'nav.plugins', path: '/docs/advanced/plugins', sectionKey: 'nav.advanced', keywords: ['plugins', 'extend', 'modules'] },
]

// Translated pages (reactive)
const pages = computed(() => {
  void currentLang.value // trigger reactivity
  return pageDefinitions.map(page => ({
    title: t(page.titleKey),
    section: t(page.sectionKey),
    path: page.path,
    keywords: page.keywords,
  }))
})

const filteredResults = computed(() => {
  if (!searchQuery.value.trim()) return []

  const query = searchQuery.value.toLowerCase()

  return pages.value.filter(page => {
    const titleMatch = page.title.toLowerCase().includes(query)
    const sectionMatch = page.section.toLowerCase().includes(query)
    const keywordMatch = page.keywords.some(kw => kw.includes(query))
    return titleMatch || sectionMatch || keywordMatch
  }).slice(0, 10)
})

// Reset selected index when results change
watch(filteredResults, () => {
  selectedIndex.value = 0
})

// Focus input when modal opens
watch(() => props.open, (isOpen) => {
  if (isOpen) {
    searchQuery.value = ''
    selectedIndex.value = 0
    setTimeout(() => {
      searchInput.value?.focus()
    }, 100)
  }
})

function navigateTo(path) {
  router.push(path)
  emit('close')
}

function handleKeydown(e) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    selectedIndex.value = Math.min(selectedIndex.value + 1, filteredResults.value.length - 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    selectedIndex.value = Math.max(selectedIndex.value - 1, 0)
  } else if (e.key === 'Enter' && filteredResults.value[selectedIndex.value]) {
    e.preventDefault()
    navigateTo(filteredResults.value[selectedIndex.value].path)
  }
}

// Global keyboard shortcut
function handleGlobalKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    if (!props.open) {
      emit('close')
    }
  }
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 overflow-y-auto"
        @click.self="$emit('close')"
      >
        <!-- Backdrop -->
        <div class="fixed inset-0 bg-gray-900/50 backdrop-blur-sm" @click="$emit('close')"></div>

        <!-- Modal -->
        <div class="relative min-h-screen flex items-start justify-center pt-16 sm:pt-24 px-4">
          <Transition
            enter-active-class="duration-200 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
            leave-active-class="duration-150 ease-in"
            leave-from-class="opacity-100 scale-100"
            leave-to-class="opacity-0 scale-95"
          >
            <div
              v-if="open"
              class="relative w-full max-w-xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl ring-1 ring-gray-200 dark:ring-gray-800"
              @click.stop
            >
              <!-- Search input -->
              <div class="flex items-center gap-3 px-4 border-b border-gray-200 dark:border-gray-800">
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref="searchInput"
                  v-model="searchQuery"
                  type="text"
                  :placeholder="t('common.search')"
                  class="flex-1 py-4 text-base bg-transparent border-0 focus:ring-0 focus:outline-none text-gray-900 dark:text-white placeholder-gray-400"
                  @keydown="handleKeydown"
                />
                <kbd class="hidden sm:inline-flex items-center px-2 py-1 text-xs font-medium text-gray-400 bg-gray-100 dark:bg-gray-800 rounded">
                  ESC
                </kbd>
              </div>

              <!-- Results -->
              <div class="max-h-96 overflow-y-auto">
                <!-- No results -->
                <div v-if="searchQuery && filteredResults.length === 0" class="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  <svg class="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>{{ t('common.noResults') }} "<strong>{{ searchQuery }}</strong>"</p>
                </div>

                <!-- Results list -->
                <ul v-else-if="filteredResults.length > 0" class="py-2">
                  <li v-for="(result, index) in filteredResults" :key="result.path">
                    <button
                      class="w-full px-4 py-3 flex items-center gap-3 text-start transition-colors"
                      :class="index === selectedIndex ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800'"
                      @click="navigateTo(result.path)"
                      @mouseenter="selectedIndex = index"
                    >
                      <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div class="flex-1 min-w-0">
                        <div class="text-sm font-medium text-gray-900 dark:text-white">
                          {{ result.title }}
                        </div>
                        <div class="text-xs text-gray-500 dark:text-gray-400">
                          {{ result.section }}
                        </div>
                      </div>
                      <svg v-if="index === selectedIndex" class="w-4 h-4 text-gray-400 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </li>
                </ul>

                <!-- Empty state -->
                <div v-else class="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  <p class="text-sm">{{ t('common.searchPlaceholder') }}</p>
                </div>
              </div>

              <!-- Footer -->
              <div class="px-4 py-3 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div class="flex items-center gap-4">
                  <span class="flex items-center gap-1">
                    <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">↑</kbd>
                    <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">↓</kbd>
                    {{ t('common.navigateHint') }}
                  </span>
                  <span class="flex items-center gap-1">
                    <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">↵</kbd>
                    {{ t('common.selectHint') }}
                  </span>
                </div>
                <span class="flex items-center gap-1">
                  <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">esc</kbd>
                  {{ t('common.closeHint') }}
                </span>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
