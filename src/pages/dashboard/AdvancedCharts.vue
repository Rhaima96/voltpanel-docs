<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const basicAdvancedCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Post;
use Rhaima\\VoltPanel\\Widgets\\AdvancedChartWidget;

class PostsByCategory extends AdvancedChartWidget
{
    protected static ?int $sort = 3;

    public static function make(): static
    {
        $widget = new static();

        $posts = Post::query()
            ->selectRaw('category_id, COUNT(*) as count')
            ->groupBy('category_id')
            ->with('category')
            ->get();

        $labels = [];
        $values = [];

        foreach ($posts as $item) {
            $labels[] = $item->category?->name ?? 'Uncategorized';
            $values[] = $item->count;
        }

        return $widget
            ->heading('Posts by Category')
            ->description('Distribution of posts across categories')
            ->pie()
            ->labels($labels)
            ->datasets([
                ['label' => 'Posts', 'data' => $values],
            ])
            ->pastelColors()
            ->showExport()
            ->exportFilename('posts_by_category')
            ->columnSpan(2);
    }
}`

const propertiesCode = `// You can also set properties directly
class PostsByCategory extends AdvancedChartWidget
{
    protected ?string $heading = 'Posts by Category';
    protected ?string $description = 'Distribution of posts across categories';
    protected string $type = 'pie';
    protected string $colorScheme = 'pastel';
    protected bool $showExport = true;
    protected string $exportFilename = 'posts_by_category';
    protected static ?int $sort = 3;

    public static function make(): static
    {
        $widget = new static();

        // Set labels and datasets in make()
        $widget->labels(['Tech', 'Design', 'Marketing']);
        $widget->datasets([
            ['label' => 'Posts', 'data' => [42, 28, 15]],
        ]);
        $widget->columnSpan(2);

        return $widget;
    }
}`

const typeShortcutsCode = `// Type shortcut methods (instead of ->type('...'))
$widget->line();        // Line chart
$widget->bar();         // Bar chart
$widget->pie();         // Pie chart
$widget->doughnut();    // Doughnut chart
$widget->scatter();     // Scatter plot
$widget->bubble();      // Bubble chart
$widget->radar();       // Radar chart
$widget->polarArea();   // Polar area chart`

const colorSchemesCode = `// Predefined color schemes
$widget->pastelColors();    // colorScheme('pastel')
$widget->vibrantColors();   // colorScheme('vibrant')
$widget->earthColors();     // colorScheme('earth')
$widget->oceanColors();     // colorScheme('ocean')
$widget->sunsetColors();    // colorScheme('sunset')

// Or set a custom scheme
$widget->colorScheme('custom');`

const chartHelpersCode = `// Stack bar/line datasets
$widget->bar()->stacked();

// Horizontal bar chart
$widget->bar()->horizontal();

// Smooth line curves
$widget->line()->smooth();

// Hide legend
$widget->hideLegend();

// Position legend
$widget->legendPosition('bottom');  // 'top', 'bottom', 'left', 'right'

// Time series X axis
$widget->timeSeries('day');  // 'hour', 'day', 'week', 'month', 'year'`

const exportCode = `// Enable chart export
$widget->showExport()
    ->exportFilename('revenue_report');`

const realtimeCode = `// Enable realtime updates (polls every 3 seconds by default)
$widget->realtime(true, 5000);  // Update every 5 seconds`

const fromModelCode = `use Rhaima\\VoltPanel\\Widgets\\AdvancedChartWidget;

// Static helper to create chart data from a model
$chartData = AdvancedChartWidget::fromModel(
    model: \\App\\Models\\Order::class,
    dateColumn: 'created_at',
    valueColumn: 'id',
    groupBy: 'day',
    days: 30
);

// Returns: ['labels' => [...], 'datasets' => [...]]

// Use in make():
return $widget
    ->heading('Orders (Last 30 Days)')
    ->line()
    ->labels($chartData['labels'])
    ->datasets($chartData['datasets'])
    ->smooth();`

const aggregateByStatusCode = `// Static helper to aggregate by a status column
$chartData = AdvancedChartWidget::aggregateByStatus(
    model: \\App\\Models\\Order::class,
    statusColumn: 'status'
);

return $widget
    ->heading('Orders by Status')
    ->doughnut()
    ->labels($chartData['labels'])
    ->datasets($chartData['datasets'])
    ->pastelColors();`

const statsChartCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Order;
use App\\Models\\Product;
use Rhaima\\VoltPanel\\Widgets\\StatsChartWidget;

class OrdersByStatus extends StatsChartWidget
{
    protected static ?int $sort = 4;

    public static function make(): static
    {
        // Quick status distribution chart
        return StatsChartWidget::statusDistribution(
            Order::class,
            'status'
        )
            ->heading('Orders by Status')
            ->pastelColors()
            ->columnSpan(2);
    }
}`

const statsChartHelpersCode = `// Count by column (bar chart)
StatsChartWidget::countByColumn(
    model: Order::class,
    column: 'status',
    label: 'Orders',
    limit: 10
)->heading('Order Status');

// Status distribution (doughnut chart)
StatsChartWidget::statusDistribution(
    model: Order::class,
    statusColumn: 'status'
)->heading('Status Breakdown');

// Percentage distribution (pie chart)
StatsChartWidget::percentageDistribution(
    model: Order::class,
    column: 'payment_method',
    label: 'Payment Methods'
)->heading('Payment Methods');

// Top items ranking (horizontal bar chart)
StatsChartWidget::topItems(
    model: Product::class,
    nameColumn: 'name',
    valueColumn: 'sales_count',
    limit: 10,
    label: 'Sales'
)->heading('Top Products');`

const timeSeriesCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Order;
use App\\Models\\User;
use Rhaima\\VoltPanel\\Widgets\\TimeSeriesChartWidget;

class DailyOrdersChart extends TimeSeriesChartWidget
{
    protected static ?int $sort = 5;

    public static function make(): static
    {
        // Quick daily counts chart
        return TimeSeriesChartWidget::dailyCounts(
            model: Order::class,
            label: 'Daily Orders',
            days: 30,
            dateColumn: 'created_at'
        )
            ->heading('Orders (Last 30 Days)')
            ->oceanColors()
            ->columnSpan(2);
    }
}`

const timeSeriesCompareCode = `// Compare multiple models on the same time axis
return TimeSeriesChartWidget::compare(
    models: [
        'New Users' => User::class,
        'New Orders' => Order::class,
    ],
    days: 30
)
    ->heading('Users vs Orders')
    ->columnSpan(2);`

const completeExampleCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Order;
use Carbon\\Carbon;
use Rhaima\\VoltPanel\\Widgets\\AdvancedChartWidget;

class RevenueAnalytics extends AdvancedChartWidget
{
    protected static ?int $sort = 2;

    public static function make(): static
    {
        $widget = new static();

        $data = Order::query()
            ->selectRaw('DATE(created_at) as date, SUM(total) as total')
            ->where('status', 'completed')
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return $widget
            ->heading('Revenue Analytics')
            ->description('Last 30 days of completed orders')
            ->line()
            ->smooth()
            ->labels(
                $data->pluck('date')->map(
                    fn ($d) => Carbon::parse($d)->format('M d')
                )->toArray()
            )
            ->datasets([
                [
                    'label' => 'Revenue',
                    'data' => $data->pluck('total')->toArray(),
                    'fill' => true,
                ],
            ])
            ->legendPosition('bottom')
            ->vibrantColors()
            ->showExport()
            ->exportFilename('revenue_analytics')
            ->columnSpan(2);
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('dashboard.advancedChartsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('dashboard.advancedChartsSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('dashboard.advancedCharts_introHeading') }}</h2>

    <p>{{ t('dashboard.advancedCharts_introText') }}</p>

    <h2 id="basic-usage">{{ t('dashboard.advancedCharts_basicUsageHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/PostsByCategory.php"
      :code="basicAdvancedCode"
    />

    <h3 id="properties">{{ t('dashboard.advancedCharts_propertiesHeading') }}</h3>

    <p>{{ t('dashboard.advancedCharts_propertiesText') }}</p>

    <CodeBlock
      language="php"
      :code="propertiesCode"
    />

    <h2 id="chart-types">{{ t('dashboard.advancedCharts_typeShortcutsHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="typeShortcutsCode"
    />

    <h2 id="color-schemes">{{ t('dashboard.advancedCharts_colorSchemesHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="colorSchemesCode"
    />

    <h2 id="chart-helpers">{{ t('dashboard.advancedCharts_chartHelpersHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="chartHelpersCode"
    />

    <h2 id="export">{{ t('dashboard.advancedCharts_exportHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="exportCode"
    />

    <h2 id="realtime">{{ t('dashboard.advancedCharts_realtimeHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="realtimeCode"
    />

    <h2 id="model-helpers">{{ t('dashboard.advancedCharts_modelHelpersHeading') }}</h2>

    <h3 id="from-model">fromModel()</h3>

    <CodeBlock
      language="php"
      :code="fromModelCode"
    />

    <h3 id="aggregate-by-status">aggregateByStatus()</h3>

    <CodeBlock
      language="php"
      :code="aggregateByStatusCode"
    />

    <h2 id="stats-chart-widget">{{ t('dashboard.advancedCharts_statsChartHeading') }}</h2>

    <p>{{ t('dashboard.advancedCharts_statsChartText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/OrdersByStatus.php"
      :code="statsChartCode"
    />

    <h3 id="stats-chart-helpers">{{ t('dashboard.advancedCharts_statsChartHelpersHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="statsChartHelpersCode"
    />

    <h2 id="time-series-widget">{{ t('dashboard.advancedCharts_timeSeriesHeading') }}</h2>

    <p>{{ t('dashboard.advancedCharts_timeSeriesText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/DailyOrdersChart.php"
      :code="timeSeriesCode"
    />

    <h3 id="time-series-compare">{{ t('dashboard.advancedCharts_timeSeriesCompareHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="timeSeriesCompareCode"
    />

    <h2 id="complete-example">{{ t('dashboard.advancedCharts_completeExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/RevenueAnalytics.php"
      :code="completeExampleCode"
    />
  </div>
</template>
