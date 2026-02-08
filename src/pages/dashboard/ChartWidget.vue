<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'

const basicChartCode = `<?php

namespace App\\VoltPanel\\Widgets;

use Rhaima\\VoltPanel\\Widgets\\ChartWidget;

class RevenueChart extends ChartWidget
{
    protected static ?int $sort = 2;

    public static function make(): static
    {
        $widget = new static();

        return $widget
            ->heading('Revenue Overview')
            ->type('line')
            ->labels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'])
            ->datasets([
                [
                    'label' => 'Revenue',
                    'data' => [1200, 1900, 3000, 5000, 2300, 4500],
                ],
            ])
            ->columnSpan(2);
    }
}`

const lineChartCode = `return $widget
    ->type('line')
    ->labels(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
    ->datasets([
        [
            'label' => 'Page Views',
            'data' => [150, 230, 180, 290, 320, 250, 400],
            'borderColor' => '#6366f1',
            'fill' => false,
        ],
    ]);`

const barChartCode = `return $widget
    ->type('bar')
    ->labels(['Q1', 'Q2', 'Q3', 'Q4'])
    ->datasets([
        [
            'label' => 'Sales',
            'data' => [12000, 19000, 15000, 25000],
            'backgroundColor' => '#6366f1',
        ],
    ]);`

const pieChartCode = `return $widget
    ->type('doughnut')  // or 'pie'
    ->labels(['Desktop', 'Mobile', 'Tablet'])
    ->datasets([
        [
            'data' => [65, 30, 5],
            'backgroundColor' => ['#6366f1', '#22c55e', '#f59e0b'],
        ],
    ]);`

const areaChartCode = `return $widget
    ->type('line')
    ->labels(['Jan', 'Feb', 'Mar', 'Apr', 'May'])
    ->datasets([
        [
            'label' => 'Users',
            'data' => [100, 150, 200, 180, 250],
            'fill' => true,
            'backgroundColor' => 'rgba(99, 102, 241, 0.2)',
            'borderColor' => '#6366f1',
        ],
    ]);`

const multipleDatasetsCode = `return $widget
    ->heading('Revenue vs Expenses')
    ->type('line')
    ->labels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'])
    ->datasets([
        [
            'label' => 'Revenue',
            'data' => [1200, 1900, 3000, 5000, 2300, 4500],
            'borderColor' => '#6366f1',
            'backgroundColor' => 'rgba(99, 102, 241, 0.5)',
        ],
        [
            'label' => 'Expenses',
            'data' => [800, 1200, 1800, 2500, 1500, 2000],
            'borderColor' => '#ef4444',
            'backgroundColor' => 'rgba(239, 68, 68, 0.5)',
        ],
        [
            'label' => 'Profit',
            'data' => [400, 700, 1200, 2500, 800, 2500],
            'borderColor' => '#22c55e',
            'backgroundColor' => 'rgba(34, 197, 94, 0.5)',
        ],
    ]);`

const dynamicDataCode = `use App\\Models\\Order;
use Carbon\\Carbon;

public static function make(): static
{
    $widget = new static();

    $data = Order::query()
        ->selectRaw('DATE(created_at) as date, SUM(total) as total')
        ->where('created_at', '>=', now()->subDays(30))
        ->groupBy('date')
        ->orderBy('date')
        ->get();

    return $widget
        ->heading('Daily Revenue')
        ->type('line')
        ->labels(
            $data->pluck('date')->map(fn ($date) =>
                Carbon::parse($date)->format('M d')
            )->toArray()
        )
        ->datasets([
            [
                'label' => 'Daily Revenue',
                'data' => $data->pluck('total')->toArray(),
                'borderColor' => '#6366f1',
                'fill' => true,
                'backgroundColor' => 'rgba(99, 102, 241, 0.1)',
            ],
        ])
        ->columnSpan(2);
}`

const chartOptionsCode = `return $widget
    ->heading('Revenue')
    ->type('bar')
    ->labels(['Q1', 'Q2', 'Q3', 'Q4'])
    ->datasets([
        ['label' => 'Sales', 'data' => [12000, 19000, 15000, 25000]],
    ])
    ->options([
        'scales' => [
            'y' => [
                'beginAtZero' => true,
            ],
        ],
        'plugins' => [
            'legend' => [
                'display' => true,
                'position' => 'bottom',
            ],
        ],
        'responsive' => true,
        'maintainAspectRatio' => false,
    ]);`

const layoutConfigCode = `class RevenueChart extends ChartWidget
{
    protected static ?int $sort = 2;
    protected int | \\Closure | null $columnSpan = 2;  // Half width
}`

const completeExampleCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Order;
use Carbon\\Carbon;
use Carbon\\CarbonPeriod;
use Rhaima\\VoltPanel\\Widgets\\ChartWidget;

class SalesChart extends ChartWidget
{
    protected static ?int $sort = 2;

    public static function make(): static
    {
        $widget = new static();

        $days = 30;
        $startDate = now()->subDays($days);
        $endDate = now();

        // Create date range with all days
        $period = CarbonPeriod::create($startDate, $endDate);
        $dates = collect($period)->map(fn ($date) => $date->format('Y-m-d'));

        // Get orders grouped by date
        $orders = Order::query()
            ->selectRaw('DATE(created_at) as date, SUM(total) as total')
            ->where('status', 'completed')
            ->where('created_at', '>=', $startDate)
            ->groupBy('date')
            ->pluck('total', 'date');

        $orderCounts = Order::query()
            ->selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('status', 'completed')
            ->where('created_at', '>=', $startDate)
            ->groupBy('date')
            ->pluck('count', 'date');

        // Fill in missing dates with zeros
        $revenue = $dates->map(fn ($date) => $orders->get($date, 0));
        $counts = $dates->map(fn ($date) => $orderCounts->get($date, 0));

        return $widget
            ->heading('Sales Analytics')
            ->type('line')
            ->labels($dates->map(fn ($date) =>
                Carbon::parse($date)->format('M d')
            )->toArray())
            ->datasets([
                [
                    'label' => 'Revenue',
                    'data' => $revenue->toArray(),
                    'borderColor' => '#6366f1',
                    'backgroundColor' => 'rgba(99, 102, 241, 0.1)',
                    'fill' => true,
                    'yAxisID' => 'y',
                ],
                [
                    'label' => 'Orders',
                    'data' => $counts->toArray(),
                    'borderColor' => '#22c55e',
                    'backgroundColor' => 'rgba(34, 197, 94, 0.1)',
                    'fill' => true,
                    'yAxisID' => 'y1',
                ],
            ])
            ->options([
                'scales' => [
                    'y' => [
                        'type' => 'linear',
                        'display' => true,
                        'position' => 'left',
                        'beginAtZero' => true,
                    ],
                    'y1' => [
                        'type' => 'linear',
                        'display' => true,
                        'position' => 'right',
                        'beginAtZero' => true,
                        'grid' => ['drawOnChartArea' => false],
                    ],
                ],
                'plugins' => [
                    'legend' => ['position' => 'bottom'],
                ],
                'interaction' => [
                    'intersect' => false,
                    'mode' => 'index',
                ],
            ])
            ->columnSpan(2);
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>Chart Widget</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      Display data visualizations with Chart.js integration for line, bar, pie, and more chart types.
    </p>

    <h2 id="basic-chart">Basic Chart Widget</h2>

    <p>Configure chart widgets using the fluent <code>make()</code> method with <code>type()</code>, <code>labels()</code>, and <code>datasets()</code>:</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/RevenueChart.php"
      :code="basicChartCode"
    />

    <h2 id="chart-types">Chart Types</h2>

    <p>Set the chart type using the <code>type()</code> method:</p>

    <h3 id="line-chart">Line Chart</h3>

    <CodeBlock
      language="php"
      :code="lineChartCode"
    />

    <h3 id="bar-chart">Bar Chart</h3>

    <CodeBlock
      language="php"
      :code="barChartCode"
    />

    <h3 id="pie-chart">Pie / Doughnut Chart</h3>

    <CodeBlock
      language="php"
      :code="pieChartCode"
    />

    <h3 id="area-chart">Area Chart</h3>

    <CodeBlock
      language="php"
      :code="areaChartCode"
    />

    <h2 id="multiple-datasets">Multiple Datasets</h2>

    <CodeBlock
      language="php"
      :code="multipleDatasetsCode"
    />

    <h2 id="dynamic-data">Dynamic Data from Database</h2>

    <CodeBlock
      language="php"
      :code="dynamicDataCode"
    />

    <h2 id="chart-options">Chart Options</h2>

    <p>Pass Chart.js options using the <code>options()</code> method:</p>

    <CodeBlock
      language="php"
      :code="chartOptionsCode"
    />

    <h2 id="layout">Layout Configuration</h2>

    <CodeBlock
      language="php"
      :code="layoutConfigCode"
    />

    <h2 id="example">Complete Example</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/SalesChart.php"
      :code="completeExampleCode"
    />
  </div>
</template>
