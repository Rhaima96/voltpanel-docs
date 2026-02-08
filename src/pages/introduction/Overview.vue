<script setup>
import { computed } from 'vue'
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t, currentLang } = useI18n()

// Force reactivity on language change
const _ = computed(() => currentLang.value)

const codeExample = `class PostResource extends Resource
{
    protected static ?string $model = Post::class;

    public static function form(Form $form): Form
    {
        return $form->schema([
            TextInput::make('title')->required(),
            RichEditor::make('content'),
            Select::make('status')->options([
                'draft' => 'Draft',
                'published' => 'Published',
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            TextColumn::make('title')->sortable()->searchable(),
            BadgeColumn::make('status'),
            DateColumn::make('created_at'),
        ]);
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('overview.title') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('overview.subtitle') }}
    </p>

    <h2 id="introduction">{{ t('overview.introduction') }}</h2>

    <p>{{ t('overview.introText') }}</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
      <div class="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
            <svg class="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold m-0">{{ t('overview.fastDev') }}</h3>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400 m-0">
          {{ t('overview.fastDevDesc') }}
        </p>
      </div>

      <div class="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
            <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold m-0">{{ t('overview.secure') }}</h3>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400 m-0">
          {{ t('overview.secureDesc') }}
        </p>
      </div>

      <div class="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
            <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold m-0">{{ t('overview.richComponents') }}</h3>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400 m-0">
          {{ t('overview.richComponentsDesc') }}
        </p>
      </div>

      <div class="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
            <svg class="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold m-0">{{ t('overview.customizable') }}</h3>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400 m-0">
          {{ t('overview.customizableDesc') }}
        </p>
      </div>
    </div>

    <h2 id="features">{{ t('overview.keyFeatures') }}</h2>

    <h3 id="crud-operations">{{ t('overview.zeroCrud') }}</h3>
    <p>{{ t('overview.zeroCrudDesc') }}</p>

    <CodeBlock language="php" :code="codeExample" />

    <h3 id="rich-forms">{{ t('overview.richForms') }}</h3>
    <p>{{ t('overview.richFormsDesc') }}</p>

    <h3 id="powerful-tables">{{ t('overview.powerfulTables') }}</h3>
    <p>{{ t('overview.powerfulTablesDesc') }}</p>

    <h3 id="dashboard-widgets">{{ t('overview.dashboardWidgets') }}</h3>
    <p>{{ t('overview.dashboardWidgetsDesc') }}</p>

    <h3 id="authorization">{{ t('overview.authRoles') }}</h3>
    <p>{{ t('overview.authRolesDesc') }}</p>

    <h3 id="activity-logging">{{ t('overview.activityLogging') }}</h3>
    <p>{{ t('overview.activityLoggingDesc') }}</p>

    <h3 id="export-import">{{ t('overview.exportImportFeature') }}</h3>
    <p>{{ t('overview.exportImportDesc') }}</p>

    <h3 id="multi-tenancy">{{ t('overview.multiTenancyFeature') }}</h3>
    <p>{{ t('overview.multiTenancyDesc') }}</p>

    <h2 id="requirements">{{ t('common.requirements') }}</h2>

    <ul>
      <li>PHP 8.2+</li>
      <li>Laravel 11.0 / 12.0</li>
      <li>Node.js 18+</li>
      <li>Composer 2.x</li>
    </ul>

    <h2 id="tech-stack">{{ t('overview.techStack') }}</h2>

    <div class="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>{{ t('overview.layer') }}</th>
            <th>{{ t('overview.technology') }}</th>
            <th>{{ t('overview.purpose') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{{ t('overview.backend') }}</td>
            <td>Laravel 11/12</td>
            <td>{{ t('overview.backendDesc') }}</td>
          </tr>
          <tr>
            <td>{{ t('overview.frontend') }}</td>
            <td>Vue 3</td>
            <td>{{ t('overview.frontendDesc') }}</td>
          </tr>
          <tr>
            <td>{{ t('overview.bridge') }}</td>
            <td>Inertia.js</td>
            <td>{{ t('overview.bridgeDesc') }}</td>
          </tr>
          <tr>
            <td>{{ t('overview.styling') }}</td>
            <td>Tailwind CSS</td>
            <td>{{ t('overview.stylingDesc') }}</td>
          </tr>
          <tr>
            <td>Charts</td>
            <td>Chart.js</td>
            <td>{{ t('overview.chartsDesc') }}</td>
          </tr>
          <tr>
            <td>Rich Editor</td>
            <td>Tiptap</td>
            <td>{{ t('overview.richEditorDesc') }}</td>
          </tr>
          <tr>
            <td>Export</td>
            <td>OpenSpout, DomPDF</td>
            <td>{{ t('overview.exportDesc') }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 id="getting-started">{{ t('common.gettingStarted') }}</h2>

    <p>
      {{ t('overview.gettingStartedText') }}
      <router-link to="/docs/introduction/installation" class="text-primary-600 dark:text-primary-400 hover:underline">
        {{ t('overview.installationGuide') }}
      </router-link>
      {{ t('overview.toGetStarted') }}
    </p>

    <Callout type="info" :title="t('common.needHelp')">
      {{ t('overview.needHelpText') }}
      <a href="https://github.com/rhaima96/voltpanel" target="_blank" rel="noopener">{{ t('overview.githubRepo') }}</a>
      {{ t('overview.forIssues') }}
    </Callout>
  </div>
</template>
