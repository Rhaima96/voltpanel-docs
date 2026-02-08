<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
import TableOfContents from './components/TableOfContents.vue'

const route = useRoute()
const sidebarOpen = ref(false)
const isDark = ref(false)

onMounted(() => {
  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})

watch(isDark, (newValue) => {
  if (newValue) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
})

// Close sidebar when route changes
watch(() => route.path, () => {
  sidebarOpen.value = false
})

const toggleTheme = () => {
  isDark.value = !isDark.value
}
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-950">
    <!-- Header -->
    <Header
      :is-dark="isDark"
      @toggle-theme="toggleTheme"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
    />

    <!-- Mobile sidebar backdrop -->
    <Transition name="fade">
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
        @click="sidebarOpen = false"
      />
    </Transition>

    <div class="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
      <div class="flex">
        <!-- Sidebar -->
        <Transition name="slide">
          <aside
            v-show="sidebarOpen"
            class="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 pt-16 lg:hidden overflow-y-auto"
          >
            <Sidebar />
          </aside>
        </Transition>

        <!-- Desktop sidebar -->
        <aside class="hidden lg:block w-64 shrink-0">
          <div class="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto py-8 pr-4">
            <Sidebar />
          </div>
        </aside>

        <!-- Main content -->
        <main class="flex-1 min-w-0 py-8 lg:px-8">
          <div class="max-w-3xl">
            <router-view />
          </div>
        </main>

        <!-- Table of contents -->
        <aside class="hidden xl:block w-56 shrink-0">
          <div class="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto py-8 pl-8">
            <TableOfContents />
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>
