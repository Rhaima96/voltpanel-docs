<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const basicSortingCode = `
TextColumn::make('name')
    ->sortable()

DateColumn::make('created_at')
    ->sortable()
`

const globalSortCode = `
// Enable sorting globally on the table
return \$table
    ->columns([
        TextColumn::make('name')
            ->sortable(),

        DateColumn::make('created_at')
            ->sortable(),
    ])
    ->sortable()
`

const relationshipSortingCode = `
// Sort by relationship column using dot notation
TextColumn::make('author.name')
    ->sortable()

TextColumn::make('category.name')
    ->sortable()
`

const disableSortingCode = `
TextColumn::make('description')
    // Not sortable by default (sortable is false)

TextColumn::make('actions')
    ->sortable(false)  // Explicitly disable
`

const searchAndSortCode = `
// Combine sorting with search
TextColumn::make('title')
    ->sortable()
    ->searchable()

TextColumn::make('author.name')
    ->label('Author')
    ->sortable()
    ->searchable()
`

const completeExampleCode = `
public static function table(Table \$table): Table
{
    return \$table
        ->columns([
            TextColumn::make('id')
                ->sortable(),

            TextColumn::make('title')
                ->sortable()
                ->searchable(),

            TextColumn::make('author.name')
                ->label('Author')
                ->sortable()
                ->searchable(),

            TextColumn::make('category.name')
                ->label('Category')
                ->sortable(),

            BadgeColumn::make('status')
                ->sortable()
                ->colors([
                    'secondary' => 'draft',
                    'success' => 'published',
                ]),

            DateColumn::make('published_at')
                ->label('Published')
                ->sortable()
                ->format('M d, Y'),

            DateColumn::make('created_at')
                ->label('Created')
                ->sortable()
                ->relative()
                ->toggleable()
                ->hidden(),
        ])
        ->sortable()
        ->searchable();
}
`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('tables.sortingTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('tables.sortingSubtitle') }}
    </p>

    <h2 id="basic-sorting">{{ t('tables.basicSortingHeading') }}</h2>

    <p>{{ t('tables.basicSortingText', { method: 'sortable()' }) }}</p>

    <CodeBlock
      language="php"
      :code="basicSortingCode"
    />

    <h2 id="global-sort">{{ t('tables.sortingDefaultSortHeading') }}</h2>

    <p>{{ t('tables.sortingDefaultSortText') }}</p>

    <CodeBlock
      language="php"
      :code="globalSortCode"
    />

    <h2 id="relationship-sorting">{{ t('tables.relationshipSortingHeading') }}</h2>

    <p>{{ t('tables.relationshipSortingText') }}</p>

    <CodeBlock
      language="php"
      :code="relationshipSortingCode"
    />

    <h2 id="disable-sorting">{{ t('tables.disableSortingHeading') }}</h2>

    <p>{{ t('tables.disableSortingText') }}</p>

    <CodeBlock
      language="php"
      :code="disableSortingCode"
    />

    <h2 id="search-and-sort">{{ t('tables.sortByMultipleColumnsHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="searchAndSortCode"
    />

    <h2 id="example">{{ t('tables.sortingCompleteExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="completeExampleCode"
    />
  </div>
</template>
