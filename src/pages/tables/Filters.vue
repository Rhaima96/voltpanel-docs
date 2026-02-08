<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const selectFilterCode = `
use Rhaima\\VoltPanel\\Tables\\Filters\\SelectFilter;

SelectFilter::make('status')
    ->options([
        'draft' => 'Draft',
        'published' => 'Published',
        'archived' => 'Archived',
    ])
`

const selectFilterLabelCode = `
SelectFilter::make('category_id')
    ->label('Category')
    ->options(Category::pluck('name', 'id')->toArray())
`

const selectFilterDefaultCode = `
SelectFilter::make('status')
    ->options([
        'draft' => 'Draft',
        'published' => 'Published',
    ])
    ->default('published')
`

const ternaryFilterCode = `
use Rhaima\\VoltPanel\\Tables\\Filters\\TernaryFilter;

TernaryFilter::make('is_active')
    ->label('Active Status')

TernaryFilter::make('is_featured')
    ->label('Featured')
    ->trueLabel('Featured only')
    ->falseLabel('Not featured')
    ->nullLabel('All posts')
`

const customFilterCode = `
use Rhaima\\VoltPanel\\Tables\\Filters\\Filter;

// Simple boolean filter with custom query
Filter::make('recent')
    ->label('Recent Posts')
    ->query(fn (Builder \$query, \$value) =>
        \$query->where('created_at', '>=', now()->subDays(7))
    )

// Custom query filter
Filter::make('popular')
    ->label('Popular Posts')
    ->query(fn (Builder \$query, \$value) =>
        \$query->where('views', '>', 1000)
    )
`

const customFilterQueryCode = `
// Filter with custom where clause
Filter::make('has_comments')
    ->label('Has Comments')
    ->query(fn (Builder \$query, \$value) =>
        \$query->has('comments')
    )

// Filter by date range using query
Filter::make('this_month')
    ->label('This Month')
    ->query(fn (Builder \$query, \$value) =>
        \$query->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
    )
`

const completeExampleCode = `
use Rhaima\\VoltPanel\\Tables\\Filters\\Filter;
use Rhaima\\VoltPanel\\Tables\\Filters\\SelectFilter;
use Rhaima\\VoltPanel\\Tables\\Filters\\TernaryFilter;

public static function table(Table \$table): Table
{
    return \$table
        ->columns([...])
        ->filters([
            // Simple status filter
            SelectFilter::make('status')
                ->options([
                    'draft' => 'Draft',
                    'pending' => 'Pending Review',
                    'published' => 'Published',
                    'archived' => 'Archived',
                ]),

            // Category filter using model options
            SelectFilter::make('category_id')
                ->label('Category')
                ->options(Category::pluck('name', 'id')->toArray()),

            // Featured filter
            TernaryFilter::make('is_featured')
                ->label('Featured')
                ->trueLabel('Featured only')
                ->falseLabel('Not featured')
                ->nullLabel('All'),

            // Custom date filter
            Filter::make('recent')
                ->label('Last 7 Days')
                ->query(fn (Builder \$query, \$value) =>
                    \$query->where('created_at', '>=', now()->subDays(7))
                ),

            // Popular posts filter
            Filter::make('popular')
                ->label('Popular Posts')
                ->query(fn (Builder \$query, \$value) =>
                    \$query->where('views', '>', 1000)
                ),
        ]);
}
`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('tables.filtersTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('tables.filtersSubtitle') }}
    </p>

    <h2 id="select-filter">{{ t('tables.selectFilterHeading') }}</h2>

    <p>{{ t('tables.selectFilterText') }}</p>

    <CodeBlock
      language="php"
      :code="selectFilterCode"
    />

    <h3 id="relationship-filter">{{ t('tables.relationshipFilterHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="selectFilterLabelCode"
    />

    <h3 id="default-filter">{{ t('tables.multipleSelectionHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="selectFilterDefaultCode"
    />

    <h2 id="ternary-filter">{{ t('tables.ternaryFilterHeading') }}</h2>

    <p>{{ t('tables.ternaryFilterText') }}</p>

    <CodeBlock
      language="php"
      :code="ternaryFilterCode"
    />

    <h2 id="custom-filter">{{ t('tables.customFilterHeading') }}</h2>

    <p>{{ t('tables.customFilterText') }}</p>

    <CodeBlock
      language="php"
      :code="customFilterCode"
    />

    <h3 id="custom-query-filter">{{ t('tables.priceRangeFilterHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="customFilterQueryCode"
    />

    <h2 id="example">{{ t('tables.filtersCompleteExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="completeExampleCode"
    />

    <Callout type="info">
      {{ t('tables.filtersCalloutText') }}
    </Callout>
  </div>
</template>
