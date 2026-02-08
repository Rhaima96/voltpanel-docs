<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeEnableDarkMode = `// config/voltpanel.php

'theme' => [
    'dark_mode' => true,  // Enable dark mode toggle in the UI
],

// Or via the Panel class:
use Rhaima\\VoltPanel\\Panels\\Panel;

class AdminPanel extends Panel
{
    public function __construct()
    {
        parent::__construct('admin');

        $this->path('admin')
            ->darkMode(true);
    }
}`

const codeUseDarkMode = `import { useDarkMode } from '@/Composables/VoltPanel/useDarkMode'

const { isDark, toggle, setDark, tailwindVersion } = useDarkMode()

// Check current mode
console.log(isDark.value)  // true or false

// Toggle between light and dark
toggle()

// Explicitly set dark mode
setDark(true)   // Force dark
setDark(false)  // Force light

// Check detected Tailwind version
console.log(tailwindVersion.value)  // 3 or 4`

const codeDarkModeToggle = `<template>
  <DarkModeToggle />
</template>

<script setup>
import DarkModeToggle from '@/Components/VoltPanel/DarkModeToggle.vue'
<\/script>`

const codeDetectionStrategy = `// VoltPanel's dark mode detection priority:
// 1. User preference from localStorage ('voltpanel-dark-mode')
// 2. System preference (prefers-color-scheme: dark)
// 3. Default: light mode

// The composable handles this automatically:
const { isDark } = useDarkMode()

// Under the hood:
// - Checks localStorage.getItem('voltpanel-dark-mode')
// - Falls back to window.matchMedia('(prefers-color-scheme: dark)')
// - Adds/removes 'dark' class on document.documentElement`

const codeDarkModeClasses = `<!-- Tailwind dark mode utility classes -->
<div class="bg-white dark:bg-gray-900">
  <h1 class="text-gray-900 dark:text-white">Title</h1>
  <p class="text-gray-600 dark:text-gray-400">Content</p>

  <div class="border border-gray-200 dark:border-gray-700
              shadow-sm dark:shadow-gray-900/50">
    <span class="text-primary dark:text-primary-foreground">
      Themed text
    </span>
  </div>
</div>`

const codeListenEvents = `// Listen for dark mode changes (dispatched on window)
window.addEventListener('darkmode-change', (event) => {
    console.log('Dark mode:', event.detail.isDark)
    console.log('Tailwind version:', event.detail.tailwindVersion)

    // Update external libraries, charts, etc.
    if (event.detail.isDark) {
        chart.setTheme('dark')
    } else {
        chart.setTheme('light')
    }
})`

const codeTailwindConfig = `// tailwind.config.js
module.exports = {
    darkMode: 'class',  // Required: class-based dark mode
    // ...
}`

const codeCustomToggle = `<template>
  <button
    @click="toggle"
    class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
  >
    <SunIcon v-if="isDark" class="w-5 h-5 text-yellow-500" />
    <MoonIcon v-else class="w-5 h-5 text-gray-500" />
    <span class="sr-only">
      {{ isDark ? 'Switch to light mode' : 'Switch to dark mode' }}
    </span>
  </button>
</template>

<script setup>
import { useDarkMode } from '@/Composables/VoltPanel/useDarkMode'
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline'

const { isDark, toggle } = useDarkMode()
<\/script>`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('theming.darkModeTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('theming.darkModeSubtitle') }}
    </p>

    <h2 id="enabling">{{ t('theming.enablingDarkModeHeading') }}</h2>

    <p>{{ t('theming.enablingDarkModeText') }}</p>

    <CodeBlock
      language="php"
      :code="codeEnableDarkMode"
    />

    <h2 id="tailwind-config">{{ t('theming.tailwindConfigHeading') }}</h2>

    <p>{{ t('theming.tailwindConfigText') }}</p>

    <CodeBlock
      language="javascript"
      filename="tailwind.config.js"
      :code="codeTailwindConfig"
    />

    <h2 id="composable">{{ t('theming.darkModeComposableHeading') }}</h2>

    <p>{{ t('theming.darkModeComposableText') }}</p>

    <CodeBlock
      language="javascript"
      :code="codeUseDarkMode"
    />

    <table>
      <thead>
        <tr>
          <th>{{ t('theming.property') }}</th>
          <th>{{ t('theming.type') }}</th>
          <th>{{ t('theming.description') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>isDark</code></td>
          <td>Ref&lt;boolean&gt;</td>
          <td>{{ t('theming.isDarkDesc') }}</td>
        </tr>
        <tr>
          <td><code>toggle()</code></td>
          <td>Function</td>
          <td>{{ t('theming.toggleDesc') }}</td>
        </tr>
        <tr>
          <td><code>setDark(value)</code></td>
          <td>Function</td>
          <td>{{ t('theming.setDarkDesc') }}</td>
        </tr>
        <tr>
          <td><code>tailwindVersion</code></td>
          <td>Ref&lt;number&gt;</td>
          <td>{{ t('theming.tailwindVersionDesc') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="toggle-component">{{ t('theming.toggleComponentHeading') }}</h2>

    <p>{{ t('theming.toggleComponentText') }}</p>

    <CodeBlock
      language="vue"
      :code="codeDarkModeToggle"
    />

    <h2 id="detection-strategy">{{ t('theming.detectionStrategyHeading') }}</h2>

    <p>{{ t('theming.detectionStrategyText') }}</p>

    <CodeBlock
      language="javascript"
      :code="codeDetectionStrategy"
    />

    <ul>
      <li><strong>{{ t('theming.detectionStep1Label') }}</strong> — {{ t('theming.detectionStep1Desc') }}</li>
      <li><strong>{{ t('theming.detectionStep2Label') }}</strong> — {{ t('theming.detectionStep2Desc') }}</li>
      <li><strong>{{ t('theming.detectionStep3Label') }}</strong> — {{ t('theming.detectionStep3Desc') }}</li>
    </ul>

    <h2 id="dark-classes">{{ t('theming.darkClassesHeading') }}</h2>

    <p>{{ t('theming.darkClassesText') }}</p>

    <CodeBlock
      language="html"
      :code="codeDarkModeClasses"
    />

    <h2 id="custom-toggle">{{ t('theming.customToggleHeading') }}</h2>

    <p>{{ t('theming.customToggleText') }}</p>

    <CodeBlock
      language="vue"
      :code="codeCustomToggle"
    />

    <h2 id="events">{{ t('theming.darkModeEventsHeading') }}</h2>

    <p>{{ t('theming.darkModeEventsText') }}</p>

    <CodeBlock
      language="javascript"
      :code="codeListenEvents"
    />

    <Callout type="info">
      {{ t('theming.darkModeCallout') }}
    </Callout>
  </div>
</template>
