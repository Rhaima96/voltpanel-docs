import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'
import { initI18n } from './i18n'

// Initialize i18n (language and RTL direction)
initI18n()

// Import all page components
import Introduction from './pages/introduction/Overview.vue'
import Installation from './pages/introduction/Installation.vue'
import Configuration from './pages/introduction/Configuration.vue'

import ResourcesOverview from './pages/resources/Overview.vue'
import CreatingResources from './pages/resources/CreatingResources.vue'
import ResourceNavigation from './pages/resources/Navigation.vue'

import FormsOverview from './pages/forms/Overview.vue'
import TextInput from './pages/forms/TextInput.vue'
import Select from './pages/forms/Select.vue'
import DatePicker from './pages/forms/DatePicker.vue'
import FileUpload from './pages/forms/FileUpload.vue'
import RichEditor from './pages/forms/RichEditor.vue'
import FormLayout from './pages/forms/Layout.vue'

import TablesOverview from './pages/tables/Overview.vue'
import Columns from './pages/tables/Columns.vue'
import Filters from './pages/tables/Filters.vue'
import Sorting from './pages/tables/Sorting.vue'

import ActionsOverview from './pages/actions/Overview.vue'
import BulkActions from './pages/actions/BulkActions.vue'
import CustomActions from './pages/actions/CustomActions.vue'

import DashboardOverview from './pages/dashboard/Overview.vue'
import Widgets from './pages/dashboard/Widgets.vue'
import Charts from './pages/dashboard/Charts.vue'
import AdvancedCharts from './pages/dashboard/AdvancedCharts.vue'

import AuthorizationOverview from './pages/authorization/Overview.vue'
import Roles from './pages/authorization/Roles.vue'
import Policies from './pages/authorization/Policies.vue'

import ThemingOverview from './pages/theming/Overview.vue'
import ThemingCustomization from './pages/theming/Customization.vue'
import DarkMode from './pages/theming/DarkMode.vue'

import ActivityLog from './pages/advanced/ActivityLog.vue'
import MultiTenancy from './pages/advanced/MultiTenancy.vue'
import ExportImport from './pages/advanced/ExportImport.vue'
import MediaLibrary from './pages/advanced/MediaLibrary.vue'
import Comments from './pages/advanced/Comments.vue'
import Settings from './pages/advanced/Settings.vue'
import Plugins from './pages/advanced/Plugins.vue'

const routes = [
  { path: '/', redirect: '/docs/introduction/overview' },

  // Introduction
  { path: '/docs/introduction/overview', component: Introduction, meta: { title: 'Overview' } },
  { path: '/docs/introduction/installation', component: Installation, meta: { title: 'Installation' } },
  { path: '/docs/introduction/configuration', component: Configuration, meta: { title: 'Configuration' } },

  // Resources
  { path: '/docs/resources/overview', component: ResourcesOverview, meta: { title: 'Resources Overview' } },
  { path: '/docs/resources/creating-resources', component: CreatingResources, meta: { title: 'Creating Resources' } },
  { path: '/docs/resources/navigation', component: ResourceNavigation, meta: { title: 'Navigation' } },

  // Forms
  { path: '/docs/forms/overview', component: FormsOverview, meta: { title: 'Forms Overview' } },
  { path: '/docs/forms/text-input', component: TextInput, meta: { title: 'Text Input' } },
  { path: '/docs/forms/select', component: Select, meta: { title: 'Select' } },
  { path: '/docs/forms/date-picker', component: DatePicker, meta: { title: 'Date Picker' } },
  { path: '/docs/forms/file-upload', component: FileUpload, meta: { title: 'File Upload' } },
  { path: '/docs/forms/rich-editor', component: RichEditor, meta: { title: 'Rich Editor' } },
  { path: '/docs/forms/layout', component: FormLayout, meta: { title: 'Form Layout' } },

  // Tables
  { path: '/docs/tables/overview', component: TablesOverview, meta: { title: 'Tables Overview' } },
  { path: '/docs/tables/columns', component: Columns, meta: { title: 'Columns' } },
  { path: '/docs/tables/filters', component: Filters, meta: { title: 'Filters' } },
  { path: '/docs/tables/sorting', component: Sorting, meta: { title: 'Sorting' } },

  // Actions
  { path: '/docs/actions/overview', component: ActionsOverview, meta: { title: 'Actions Overview' } },
  { path: '/docs/actions/bulk-actions', component: BulkActions, meta: { title: 'Bulk Actions' } },
  { path: '/docs/actions/custom-actions', component: CustomActions, meta: { title: 'Custom Actions' } },

  // Dashboard
  { path: '/docs/dashboard/overview', component: DashboardOverview, meta: { title: 'Dashboard Overview' } },
  { path: '/docs/dashboard/widgets', component: Widgets, meta: { title: 'Widgets' } },
  { path: '/docs/dashboard/charts', component: Charts, meta: { title: 'Charts' } },
  { path: '/docs/dashboard/advanced-charts', component: AdvancedCharts, meta: { title: 'Advanced Charts' } },

  // Authorization
  { path: '/docs/authorization/overview', component: AuthorizationOverview, meta: { title: 'Authorization Overview' } },
  { path: '/docs/authorization/roles', component: Roles, meta: { title: 'Roles & Permissions' } },
  { path: '/docs/authorization/policies', component: Policies, meta: { title: 'Policies' } },

  // Theming
  { path: '/docs/theming/overview', component: ThemingOverview, meta: { title: 'Theming Overview' } },
  { path: '/docs/theming/customization', component: ThemingCustomization, meta: { title: 'Customization' } },
  { path: '/docs/theming/dark-mode', component: DarkMode, meta: { title: 'Dark Mode' } },

  // Advanced
  { path: '/docs/advanced/activity-log', component: ActivityLog, meta: { title: 'Activity Log' } },
  { path: '/docs/advanced/multi-tenancy', component: MultiTenancy, meta: { title: 'Multi-Tenancy' } },
  { path: '/docs/advanced/export-import', component: ExportImport, meta: { title: 'Export & Import' } },
  { path: '/docs/advanced/media-library', component: MediaLibrary, meta: { title: 'Media Library' } },
  { path: '/docs/advanced/comments', component: Comments, meta: { title: 'Comments' } },
  { path: '/docs/advanced/settings', component: Settings, meta: { title: 'Settings' } },
  { path: '/docs/advanced/plugins', component: Plugins, meta: { title: 'Plugins' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - VoltPanel Docs` : 'VoltPanel Documentation'
  next()
})

const app = createApp(App)
app.use(router)
app.mount('#app')
