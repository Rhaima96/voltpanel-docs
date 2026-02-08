<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const lineChartCode = `class RevenueChart extends ChartWidget
{
    protected static ?int $sort = 1;

    public static function make(): static
    {
        $widget = new static();

        return $widget
            ->heading('Revenue')
            ->type('line')
            ->labels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'])
            ->datasets([
                [
                    'label' => 'Revenue',
                    'data' => [1200, 1900, 3000, 5000, 2300, 4500],
                    'borderColor' => '#6366f1',
                    'fill' => true,
                    'backgroundColor' => 'rgba(99, 102, 241, 0.1)',
                ],
            ])
            ->columnSpan(2);
    }
}`

const barChartCode = `return $widget
    ->heading('Quarterly Sales')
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
    ->heading('Device Usage')
    ->type('doughnut')  // or 'pie'
    ->labels(['Desktop', 'Mobile', 'Tablet'])
    ->datasets([
        [
            'data' => [65, 30, 5],
            'backgroundColor' => ['#6366f1', '#22c55e', '#f59e0b'],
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
            $data->pluck('date')->map(fn ($d) => Carbon::parse($d)->format('M d'))->toArray()
        )
        ->datasets([
            [
                'label' => 'Daily Revenue',
                'data' => $data->pluck('total')->toArray(),
            ],
        ])
        ->columnSpan(2);
}`

const multipleDatasetsCode = `return $widget
    ->heading('Revenue vs Expenses')
    ->type('line')
    ->labels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'])
    ->datasets([
        [
            'label' => 'Revenue',
            'data' => [1200, 1900, 3000, 5000, 2300, 4500],
            'borderColor' => '#6366f1',
        ],
        [
            'label' => 'Expenses',
            'data' => [800, 1200, 1800, 2500, 1500, 2000],
            'borderColor' => '#ef4444',
        ],
    ]);`

const chartOptionsCode = `return $widget
    ->heading('Sales')
    ->type('bar')
    ->labels(['Q1', 'Q2', 'Q3', 'Q4'])
    ->datasets([
        ['label' => 'Sales', 'data' => [12000, 19000, 15000, 25000]],
    ])
    ->options([
        'scales' => [
            'y' => ['beginAtZero' => true],
        ],
        'plugins' => [
            'legend' => ['position' => 'bottom'],
        ],
    ]);`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('dashboard.chartsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('dashboard.chartsSubtitle') }}
    </p>

    <h2 id="chart-types">{{ t('dashboard.charts_chartTypesHeading') }}</h2>

    <h3 id="line-chart">{{ t('dashboard.charts_lineChartHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="lineChartCode"
    />

    <h3 id="bar-chart">{{ t('dashboard.charts_barChartHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="barChartCode"
    />

    <h3 id="pie-chart">{{ t('dashboard.charts_pieChartHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="pieChartCode"
    />

    <h2 id="dynamic-data">{{ t('dashboard.charts_dynamicDataHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="dynamicDataCode"
    />

    <h2 id="multiple-datasets">{{ t('dashboard.charts_multipleDatasetsHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="multipleDatasetsCode"
    />

    <h2 id="options">{{ t('dashboard.charts_chartOptionsHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="chartOptionsCode"
    />
  </div>
</template>
