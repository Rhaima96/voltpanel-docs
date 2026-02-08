<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const statsWidgetCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\User;
use Rhaima\\VoltPanel\\Widgets\\StatsOverviewWidget;

class TotalUsers extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    public static function make(): static
    {
        $widget = new static();
        $widget->columnSpan(3);

        return $widget
            ->heading('Total Users')
            ->value((string) User::count())
            ->description('+12% from last month')
            ->icon('heroicon-o-users')
            ->color('primary');
    }
}`

const chartWidgetCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Order;
use Rhaima\\VoltPanel\\Widgets\\ChartWidget;

class RevenueChart extends ChartWidget
{
    protected static ?int $sort = 2;

    public static function make(): static
    {
        $widget = new static();

        $data = Order::selectRaw('MONTH(created_at) as month, SUM(total) as total')
            ->whereYear('created_at', now()->year)
            ->groupBy('month')
            ->pluck('total', 'month');

        return $widget
            ->heading('Revenue')
            ->type('line')
            ->labels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'])
            ->datasets([
                [
                    'label' => 'Revenue',
                    'data' => $data->values()->toArray(),
                    'borderColor' => '#6366f1',
                ],
            ])
            ->columnSpan(2);
    }
}`

const activityWidgetCode = `<?php

namespace App\\VoltPanel\\Widgets;

use Rhaima\\VoltPanel\\Widgets\\ActivityLogWidget;

class RecentActivity extends ActivityLogWidget
{
    protected static ?int $sort = 3;
    protected ?int $limit = 10;
    protected ?string $logName = 'default';

    public static function make(): static
    {
        return new static();
    }
}`

const generateWidgetCode = `php artisan voltpanel:widget CustomWidget`

const customWidgetCode = `<?php

namespace App\\VoltPanel\\Widgets;

use Rhaima\\VoltPanel\\Widgets\\Widget;

class CustomWidget extends Widget
{
    protected static ?int $sort = 1;
    protected int | \\Closure | null $columnSpan = 2;

    public static function make(): static
    {
        return new static();
    }

    public function getData(): array
    {
        return [
            'items' => $this->fetchData(),
        ];
    }

    protected function fetchData(): array
    {
        // Your custom data fetching logic
        return [];
    }
}`

const columnSpanCode = `// Set column span via property
class MyWidget extends Widget
{
    protected int | \\Closure | null $columnSpan = 1;  // Quarter width (default)
}

// Or set via fluent method in make()
public static function make(): static
{
    $widget = new static();
    $widget->columnSpan(2);  // Half width
    return $widget;
}`

const sortOrderCode = `class FirstWidget extends Widget
{
    protected static ?int $sort = 1;
}

class SecondWidget extends Widget
{
    protected static ?int $sort = 2;
}`

const registeringCode = `// In your Panel class constructor
$this->widgets([
    \\App\\VoltPanel\\Widgets\\TotalUsers::class,
    \\App\\VoltPanel\\Widgets\\RevenueChart::class,
    \\App\\VoltPanel\\Widgets\\RecentActivity::class,
]);`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('dashboard.widgetsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('dashboard.widgetsSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('dashboard.widgets_introductionHeading') }}</h2>

    <p>
      {{ t('dashboard.widgets_introText') }}
    </p>

    <h2 id="widget-types">{{ t('dashboard.widgets_widgetTypesHeading') }}</h2>

    <h3 id="stats-widget">{{ t('dashboard.widgets_statsWidgetHeading') }}</h3>

    <p>{{ t('dashboard.widgets_statsWidgetText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/TotalUsers.php"
      :code="statsWidgetCode"
    />

    <h3 id="chart-widget">{{ t('dashboard.widgets_chartWidgetHeading') }}</h3>

    <p>{{ t('dashboard.widgets_chartWidgetText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/RevenueChart.php"
      :code="chartWidgetCode"
    />

    <h3 id="activity-widget">{{ t('dashboard.widgets_activityWidgetHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="activityWidgetCode"
    />

    <h2 id="creating-widgets">{{ t('dashboard.widgets_creatingWidgetsHeading') }}</h2>

    <p>{{ t('dashboard.widgets_generateWidgetText') }}</p>

    <CodeBlock
      language="bash"
      :code="generateWidgetCode"
    />

    <p>{{ t('dashboard.widgets_createManuallyText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/CustomWidget.php"
      :code="customWidgetCode"
    />

    <h2 id="layout">{{ t('dashboard.widgets_layoutHeading') }}</h2>

    <h3 id="column-span">{{ t('dashboard.widgets_columnSpanHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="columnSpanCode"
    />

    <h3 id="sorting">{{ t('dashboard.widgets_sortOrderHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="sortOrderCode"
    />

    <h2 id="registering">{{ t('dashboard.widgets_registeringHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/Panels/AdminPanel.php"
      :code="registeringCode"
    />
  </div>
</template>
