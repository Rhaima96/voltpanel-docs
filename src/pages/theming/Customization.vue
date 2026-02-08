<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeCustomFont = `$theme = Theme::make()
    ->primaryColor('#6366f1')
    ->font('Inter');`

const codeGoogleFont = `// In your layout blade file, load the font:
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

// Then set it in your theme:
$theme = Theme::make()->font('Inter');`

const codeCustomCss = `$theme = Theme::make()
    ->primaryColor('#6366f1')
    ->customCss([
        '.sidebar' => 'background: linear-gradient(180deg, #1e1b4b 0%, #312e81 100%);',
        '.nav-link:hover' => 'transform: translateX(4px); transition: transform 0.2s;',
        '.card' => 'border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);',
    ]);`

const codeCssVariablesTw3 = `/* Tailwind v3 - HSL format */
:root {
    --primary: 239 84% 67%;
    --primary-foreground: 0 0% 100%;
    --secondary: 240 5% 96%;
    --secondary-foreground: 240 6% 10%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 98%;
    --muted: 240 5% 96%;
    --muted-foreground: 240 4% 46%;
    --accent: 240 5% 96%;
    --accent-foreground: 240 6% 10%;
    --border: 240 6% 90%;
    --input: 240 6% 90%;
    --ring: 239 84% 67%;
    --radius: 0.5rem;
}

.dark {
    --primary: 239 84% 67%;
    --primary-foreground: 0 0% 100%;
    --secondary: 240 4% 16%;
    /* ... dark mode overrides */
}`

const codeCssVariablesTw4 = `/* Tailwind v4 - OKLCH format */
:root {
    --vp-primary: oklch(0.585 0.233 277.117);
    --vp-primary-hover: oklch(0.535 0.233 277.117);
    --vp-primary-text: oklch(1 0 0);
    --vp-success: oklch(0.723 0.191 142.542);
    --vp-danger: oklch(0.577 0.245 27.325);
    --vp-warning: oklch(0.769 0.188 70.08);
    --vp-info: oklch(0.623 0.214 259.815);
}`

const codeUseTheme = `import { useTheme } from '@/Composables/VoltPanel/useTheme'

const { theme, applyTheme, tailwindVersion, colorFormat } = useTheme()

// theme — computed ref with the current theme from Inertia props
console.log(theme.value)  // { colors: { primary: '#6366f1', ... }, font: 'Inter', customCss: {} }

// Apply theme to CSS variables (called automatically on mount & changes)
applyTheme()

// Detected Tailwind version (3 or 4)
console.log(tailwindVersion.value)

// Detected color format ('hex', 'hsl-raw', 'hsl-wrapped', or 'oklch')
console.log(colorFormat.value)`

const codeColorFormats = `// VoltPanel detects and supports multiple CSS variable formats:

// 1. Hex format
--vp-primary: #6366f1;

// 2. HSL raw (shadcn/ui style)
--primary: 239 84% 67%;

// 3. HSL wrapped
--primary: hsl(239 84% 67%);

// 4. OKLCH (Tailwind v4)
--vp-primary: oklch(0.585 0.233 277.117);`

const codeUtilityClasses = `/* VoltPanel provides utility classes for Tailwind v4 */
.vp-card {
    @apply bg-white dark:bg-gray-800 rounded-xl border
           border-gray-200 dark:border-gray-700 shadow-sm;
}

.vp-btn-primary {
    @apply bg-[var(--vp-primary)] text-white
           hover:bg-[var(--vp-primary-hover)]
           rounded-lg px-4 py-2 font-medium transition;
}

.vp-btn-danger {
    @apply bg-[var(--vp-danger)] text-white
           hover:opacity-90 rounded-lg px-4 py-2 font-medium;
}

.vp-input {
    @apply border border-gray-300 dark:border-gray-600
           rounded-lg px-3 py-2 bg-white dark:bg-gray-800
           focus:ring-2 focus:ring-[var(--vp-primary)];
}`

const codeContrastDetection = `// VoltPanel automatically calculates contrasting text colors
use Rhaima\\VoltPanel\\Theming\\Theme;

$theme = Theme::make()
    ->primaryColor('#6366f1');       // Dark color
    // primaryForeground auto-set to white

$theme = Theme::make()
    ->primaryColor('#fbbf24');       // Light color
    // primaryForeground auto-set to dark`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('theming.customizationTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('theming.customizationSubtitle') }}
    </p>

    <h2 id="custom-fonts">{{ t('theming.customFontsHeading') }}</h2>

    <p>{{ t('theming.customFontsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeCustomFont"
    />

    <p>{{ t('theming.googleFontsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeGoogleFont"
    />

    <h2 id="custom-css">{{ t('theming.customCssHeading') }}</h2>

    <p>{{ t('theming.customCssText') }}</p>

    <CodeBlock
      language="php"
      :code="codeCustomCss"
    />

    <p>{{ t('theming.customCssInjectionText') }}</p>

    <h2 id="css-variables">{{ t('theming.cssVariablesHeading') }}</h2>

    <p>{{ t('theming.cssVariablesText') }}</p>

    <h3 id="tailwind-v3">{{ t('theming.tailwindV3Heading') }}</h3>

    <p>{{ t('theming.tailwindV3Text') }}</p>

    <CodeBlock
      language="css"
      :code="codeCssVariablesTw3"
    />

    <h3 id="tailwind-v4">{{ t('theming.tailwindV4Heading') }}</h3>

    <p>{{ t('theming.tailwindV4Text') }}</p>

    <CodeBlock
      language="css"
      :code="codeCssVariablesTw4"
    />

    <h2 id="color-formats">{{ t('theming.colorFormatsHeading') }}</h2>

    <p>{{ t('theming.colorFormatsText') }}</p>

    <CodeBlock
      language="css"
      :code="codeColorFormats"
    />

    <h2 id="contrast-detection">{{ t('theming.contrastDetectionHeading') }}</h2>

    <p>{{ t('theming.contrastDetectionText') }}</p>

    <CodeBlock
      language="php"
      :code="codeContrastDetection"
    />

    <h2 id="utility-classes">{{ t('theming.utilityClassesHeading') }}</h2>

    <p>{{ t('theming.utilityClassesText') }}</p>

    <CodeBlock
      language="css"
      :code="codeUtilityClasses"
    />

    <h2 id="theme-composable">{{ t('theming.themeComposableHeading') }}</h2>

    <p>{{ t('theming.themeComposableText') }}</p>

    <CodeBlock
      language="javascript"
      :code="codeUseTheme"
    />

    <Callout type="info">
      {{ t('theming.customizationCallout') }}
    </Callout>
  </div>
</template>
