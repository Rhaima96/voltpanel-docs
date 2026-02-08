<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const registeringWidgetsCode = `<?php

namespace App\\Panels;

use App\\VoltPanel\\Widgets\\TotalUsers;
use App\\VoltPanel\\Widgets\\RevenueChart;
use App\\VoltPanel\\Widgets\\RecentActivity;
use Rhaima\\VoltPanel\\Panels\\Panel;

class AdminPanel extends Panel
{
    public function __construct()
    {
        parent::__construct('admin');

        $this->path('admin')
            ->widgets([
                TotalUsers::class,
                RevenueChart::class,
                RecentActivity::class,
            ]);
    }
}`

const widgetLayoutCode = `// Set column span via property
class StatsOverview extends Widget
{
    protected int | \\Closure | null $columnSpan = 2;  // Half width
}

// Or set via fluent method in make()
public static function make(): static
{
    $widget = new static();
    $widget->columnSpan(4);  // Full width
    return $widget;
}`

const widgetSortingCode = `class StatsOverview extends Widget
{
    protected static ?int $sort = 1;  // First
}

class RevenueChart extends Widget
{
    protected static ?int $sort = 2;  // Second
}

class RecentActivity extends Widget
{
    protected static ?int $sort = 3;  // Third
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('dashboard.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('dashboard.overviewSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('dashboard.overview_introductionHeading') }}</h2>

    <p>
      {{ t('dashboard.overview_introText') }}
    </p>

    <h2 id="registering-widgets">{{ t('dashboard.overview_registeringWidgetsHeading') }}</h2>

    <p>{{ t('dashboard.overview_registeringWidgetsText') }}</p>

    <CodeBlock
      language="php"
      filename="app/Panels/AdminPanel.php"
      :code="registeringWidgetsCode"
    />

    <h2 id="widget-layout">{{ t('dashboard.overview_widgetLayoutHeading') }}</h2>

    <p>{{ t('dashboard.overview_widgetLayoutText') }}</p>

    <CodeBlock
      language="php"
      :code="widgetLayoutCode"
    />

    <p>{{ t('dashboard.overview_columnSpanOptionsText') }}</p>
    <ul>
      <li><code>1</code> - {{ t('dashboard.overview_columnSpanQuarter') }}</li>
      <li><code>2</code> - {{ t('dashboard.overview_columnSpanHalf') }}</li>
      <li><code>3</code> - {{ t('dashboard.overview_columnSpanThreeQuarters') }}</li>
      <li><code>4</code> - {{ t('dashboard.overview_columnSpanFull') }}</li>
    </ul>

    <h2 id="widget-sorting">{{ t('dashboard.overview_widgetSortingHeading') }}</h2>

    <p>{{ t('dashboard.overview_widgetSortingText') }}</p>

    <CodeBlock
      language="php"
      :code="widgetSortingCode"
    />
  </div>
</template>
