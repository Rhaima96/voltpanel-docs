<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../i18n'

const route = useRoute()
const { t, currentLang } = useI18n()

// Include currentLang.value access to make this reactive when language changes
const navigation = computed(() => {
  // Access currentLang to trigger reactivity on language change
  void currentLang.value
  return [
  {
    title: t('nav.introduction'),
    items: [
      { title: t('nav.overview'), path: '/docs/introduction/overview' },
      { title: t('nav.installation'), path: '/docs/introduction/installation' },
      { title: t('nav.configuration'), path: '/docs/introduction/configuration' },
    ]
  },
  {
    title: t('nav.resources'),
    items: [
      { title: t('nav.overview'), path: '/docs/resources/overview' },
      { title: t('nav.creatingResources'), path: '/docs/resources/creating-resources' },
      { title: t('nav.navigation'), path: '/docs/resources/navigation' },
    ]
  },
  {
    title: t('nav.forms'),
    items: [
      { title: t('nav.overview'), path: '/docs/forms/overview' },
      { title: t('nav.textInput'), path: '/docs/forms/text-input' },
      { title: t('nav.select'), path: '/docs/forms/select' },
      { title: t('nav.datePicker'), path: '/docs/forms/date-picker' },
      { title: t('nav.fileUpload'), path: '/docs/forms/file-upload' },
      { title: t('nav.richEditor'), path: '/docs/forms/rich-editor' },
      { title: t('nav.layout'), path: '/docs/forms/layout' },
    ]
  },
  {
    title: t('nav.tables'),
    items: [
      { title: t('nav.overview'), path: '/docs/tables/overview' },
      { title: t('nav.columns'), path: '/docs/tables/columns' },
      { title: t('nav.filters'), path: '/docs/tables/filters' },
      { title: t('nav.sorting'), path: '/docs/tables/sorting' },
    ]
  },
  {
    title: t('nav.actions'),
    items: [
      { title: t('nav.overview'), path: '/docs/actions/overview' },
      { title: t('nav.bulkActions'), path: '/docs/actions/bulk-actions' },
      { title: t('nav.customActions'), path: '/docs/actions/custom-actions' },
    ]
  },
  {
    title: t('nav.dashboard'),
    items: [
      { title: t('nav.overview'), path: '/docs/dashboard/overview' },
      { title: t('nav.widgets'), path: '/docs/dashboard/widgets' },
      { title: t('nav.charts'), path: '/docs/dashboard/charts' },
      { title: t('nav.advancedCharts'), path: '/docs/dashboard/advanced-charts' },
    ]
  },
  {
    title: t('nav.authorization'),
    items: [
      { title: t('nav.overview'), path: '/docs/authorization/overview' },
      { title: t('nav.roles'), path: '/docs/authorization/roles' },
      { title: t('nav.policies'), path: '/docs/authorization/policies' },
    ]
  },
  {
    title: t('nav.theming'),
    items: [
      { title: t('nav.overview'), path: '/docs/theming/overview' },
      { title: t('nav.customization'), path: '/docs/theming/customization' },
      { title: t('nav.darkMode'), path: '/docs/theming/dark-mode' },
    ]
  },
  {
    title: t('nav.advanced'),
    items: [
      { title: t('nav.activityLog'), path: '/docs/advanced/activity-log' },
      { title: t('nav.multiTenancy'), path: '/docs/advanced/multi-tenancy' },
      { title: t('nav.exportImport'), path: '/docs/advanced/export-import' },
      { title: t('nav.mediaLibrary'), path: '/docs/advanced/media-library' },
      { title: t('nav.comments'), path: '/docs/advanced/comments' },
      { title: t('nav.settings'), path: '/docs/advanced/settings' },
      { title: t('nav.plugins'), path: '/docs/advanced/plugins' },
    ]
  },
]})

const isActive = (path) => route.path === path
</script>

<template>
  <nav class="space-y-6">
    <div v-for="group in navigation" :key="group.title">
      <h3 class="nav-group-title">{{ group.title }}</h3>
      <ul class="mt-2 space-y-1">
        <li v-for="item in group.items" :key="item.path">
          <router-link
            :to="item.path"
            :class="['nav-link', { active: isActive(item.path) }]"
          >
            {{ item.title }}
          </router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>
