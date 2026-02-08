<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicConfig = `// config/voltpanel.php

'theme' => [
    'primary_color' => '#6366f1',  // Indigo
    'dark_mode' => true,           // Enable dark mode toggle
],`

const codeThemeClass = `use Rhaima\\VoltPanel\\Theming\\Theme;

$theme = Theme::make('custom')
    ->primaryColor('#6366f1')
    ->successColor('#22c55e')
    ->dangerColor('#ef4444')
    ->warningColor('#f59e0b')
    ->infoColor('#3b82f6');`

const codePanelTheme = `<?php

namespace App\\Panels;

use Rhaima\\VoltPanel\\Panels\\Panel;
use Rhaima\\VoltPanel\\Theming\\Theme;

class AdminPanel extends Panel
{
    public function __construct()
    {
        parent::__construct('admin');

        $this->path('admin')
            ->primaryColor('#6366f1')
            ->darkMode(true)
            ->theme(
                Theme::make('custom')
                    ->primaryColor('#6366f1')
                    ->primaryForeground('#ffffff')
                    ->font('Inter')
            );
    }
}`

const codeColorMethods = `$theme = Theme::make('custom')
    ->primaryColor('#6366f1')        // Main brand color
    ->primaryForeground('#ffffff')   // Text on primary backgrounds

    ->successColor('#22c55e')        // Success state color
    ->successForeground('#ffffff')

    ->dangerColor('#ef4444')         // Error/destructive color
    ->dangerForeground('#ffffff')

    ->warningColor('#f59e0b')        // Warning state color
    ->warningForeground('#ffffff')

    ->infoColor('#3b82f6')           // Information color
    ->infoForeground('#ffffff');`

const codeBulkColors = `$theme = Theme::make('custom')
    ->colors([
        'primary' => '#6366f1',
        'success' => '#22c55e',
        'danger' => '#ef4444',
        'warning' => '#f59e0b',
        'info' => '#3b82f6',
    ]);`

const codeToArray = `$themeData = $theme->toArray();

// Returns:
// [
//     'colors' => [
//         'primary' => '#6366f1',
//         'success' => '#22c55e',
//         ...
//     ],
//     'font' => 'Inter',
//     'customCss' => [],
// ]`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('theming.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('theming.overviewSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('theming.introHeading') }}</h2>

    <p>{{ t('theming.introText') }}</p>

    <ul>
      <li><strong>{{ t('theming.introFeature1Label') }}</strong> — {{ t('theming.introFeature1Desc') }}</li>
      <li><strong>{{ t('theming.introFeature2Label') }}</strong> — {{ t('theming.introFeature2Desc') }}</li>
      <li><strong>{{ t('theming.introFeature3Label') }}</strong> — {{ t('theming.introFeature3Desc') }}</li>
      <li><strong>{{ t('theming.introFeature4Label') }}</strong> — {{ t('theming.introFeature4Desc') }}</li>
      <li><strong>{{ t('theming.introFeature5Label') }}</strong> — {{ t('theming.introFeature5Desc') }}</li>
    </ul>

    <h2 id="basic-configuration">{{ t('theming.basicConfigHeading') }}</h2>

    <p>{{ t('theming.basicConfigText') }}</p>

    <CodeBlock
      language="php"
      filename="config/voltpanel.php"
      :code="codeBasicConfig"
    />

    <table>
      <thead>
        <tr>
          <th>{{ t('theming.option') }}</th>
          <th>{{ t('theming.type') }}</th>
          <th>{{ t('theming.default') }}</th>
          <th>{{ t('theming.description') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>primary_color</code></td>
          <td>string</td>
          <td><code>#6366f1</code></td>
          <td>{{ t('theming.primaryColorDesc') }}</td>
        </tr>
        <tr>
          <td><code>dark_mode</code></td>
          <td>boolean</td>
          <td><code>true</code></td>
          <td>{{ t('theming.darkModeDesc') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="theme-class">{{ t('theming.themeClassHeading') }}</h2>

    <p>{{ t('theming.themeClassText') }}</p>

    <CodeBlock
      language="php"
      :code="codeThemeClass"
    />

    <h2 id="panel-integration">{{ t('theming.panelIntegrationHeading') }}</h2>

    <p>{{ t('theming.panelIntegrationText') }}</p>

    <CodeBlock
      language="php"
      :code="codePanelTheme"
    />

    <h2 id="color-system">{{ t('theming.colorSystemHeading') }}</h2>

    <p>{{ t('theming.colorSystemText') }}</p>

    <CodeBlock
      language="php"
      :code="codeColorMethods"
    />

    <p>{{ t('theming.bulkColorsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeBulkColors"
    />

    <h2 id="exporting-theme">{{ t('theming.exportingHeading') }}</h2>

    <p>{{ t('theming.exportingText') }}</p>

    <CodeBlock
      language="php"
      :code="codeToArray"
    />

    <Callout type="info">
      {{ t('theming.overviewCallout') }}
    </Callout>
  </div>
</template>
