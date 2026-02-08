<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const basicTableCode = `
use Rhaima\\VoltPanel\\Tables\\Table;
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\DateColumn;

public static function table(Table \$table): Table
{
    return \$table->columns([
        TextColumn::make('name')
            ->sortable()
            ->searchable(),

        TextColumn::make('email')
            ->sortable()
            ->searchable(),

        DateColumn::make('created_at')
            ->sortable(),
    ]);
}
`

const defaultSortCode = `
return \$table
    ->columns([
        TextColumn::make('name')
            ->sortable(),

        DateColumn::make('created_at')
            ->sortable(),  // Users can click column headers to sort
    ])
    ->sortable()  // Enable sorting globally
`

const paginationCode = `
return \$table
    ->columns([...])
    ->perPageOptions([10, 25, 50, 100])
    ->defaultPerPage(25)
`

const searchableCode = `
return \$table
    ->columns([
        TextColumn::make('title')->searchable(),
        TextColumn::make('author.name')->searchable(),
    ])
    ->searchable()
`

const relationshipColumnsCode = `
TextColumn::make('author.name')
    ->label('Author')
    ->sortable()
    ->searchable()

TextColumn::make('category.name')
    ->label('Category')
    ->sortable()
`

const rowActionsCode = `
use Rhaima\\VoltPanel\\Tables\\Actions\\ViewAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\EditAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\DeleteAction;

return \$table
    ->columns([...])
    ->actions([
        ViewAction::make('view'),

        EditAction::make('edit'),

        DeleteAction::make('delete'),
    ])
`

const bulkActionsCode = `
use Rhaima\\VoltPanel\\Actions\\BulkAction;
use Illuminate\\Database\\Eloquent\\Collection;

return \$table
    ->columns([...])
    ->bulkActions([
        BulkAction::make('delete')
            ->label('Delete Selected')
            ->icon('trash')
            ->color('danger')
            ->requiresConfirmation()
            ->action(fn (Collection \$records) => \$records->each->delete()),

        BulkAction::make('publish')
            ->label('Publish Selected')
            ->icon('check')
            ->action(fn (Collection \$records) =>
                \$records->each->update(['status' => 'published'])
            ),
    ])
`

const filtersCode = `
use Rhaima\\VoltPanel\\Tables\\Filters\\SelectFilter;
use Rhaima\\VoltPanel\\Tables\\Filters\\TernaryFilter;
use Rhaima\\VoltPanel\\Tables\\Filters\\Filter;

return \$table
    ->columns([...])
    ->filters([
        SelectFilter::make('status')
            ->options([
                'draft' => 'Draft',
                'published' => 'Published',
            ]),

        SelectFilter::make('category_id')
            ->label('Category')
            ->options(Category::pluck('name', 'id')->toArray()),

        TernaryFilter::make('is_featured')
            ->label('Featured'),

        Filter::make('recent')
            ->label('Recent Posts')
            ->query(fn (Builder \$query, \$value) =>
                \$query->where('created_at', '>=', now()->subDays(7))
            ),
    ])
`

const fullExampleCode = `
use Rhaima\\VoltPanel\\Tables\\Table;
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\DateColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BadgeColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BooleanColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\ImageColumn;
use Rhaima\\VoltPanel\\Tables\\Actions\\ViewAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\EditAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\DeleteAction;
use Rhaima\\VoltPanel\\Actions\\BulkAction;
use Rhaima\\VoltPanel\\Tables\\Filters\\SelectFilter;
use Rhaima\\VoltPanel\\Tables\\Filters\\TernaryFilter;

public static function table(Table \$table): Table
{
    return \$table
        ->columns([
            ImageColumn::make('featured_image')
                ->circular()
                ->width(40)
                ->height(40),

            TextColumn::make('title')
                ->sortable()
                ->searchable()
                ->limit(40),

            TextColumn::make('author.name')
                ->label('Author')
                ->sortable()
                ->searchable(),

            BadgeColumn::make('status')
                ->colors([
                    'secondary' => 'draft',
                    'warning' => 'review',
                    'success' => 'published',
                ]),

            TextColumn::make('category.name')
                ->label('Category')
                ->sortable(),

            BooleanColumn::make('is_featured')
                ->label('Featured'),

            DateColumn::make('published_at')
                ->label('Published')
                ->format('M d, Y')
                ->sortable(),

            DateColumn::make('created_at')
                ->relative()
                ->sortable()
                ->toggleable(false),
        ])
        ->filters([
            SelectFilter::make('status')
                ->options([
                    'draft' => 'Draft',
                    'review' => 'Under Review',
                    'published' => 'Published',
                ]),

            SelectFilter::make('category_id')
                ->label('Category')
                ->options(Category::pluck('name', 'id')->toArray()),

            TernaryFilter::make('is_featured'),
        ])
        ->actions([
            ViewAction::make('view'),

            EditAction::make('edit'),

            DeleteAction::make('delete'),
        ])
        ->bulkActions([
            BulkAction::make('publish')
                ->label('Publish')
                ->icon('check')
                ->action(fn (Collection \$records) =>
                    \$records->each->update(['status' => 'published'])
                ),

            BulkAction::make('delete')
                ->label('Delete')
                ->icon('trash')
                ->color('danger')
                ->requiresConfirmation()
                ->action(fn (Collection \$records) => \$records->each->delete()),
        ])
        ->searchable()
        ->perPageOptions([10, 25, 50])
        ->defaultPerPage(10);
}
`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('tables.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('tables.overviewSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('tables.introductionHeading') }}</h2>

    <p>
      {{ t('tables.introductionText') }}
    </p>

    <h2 id="basic-table">{{ t('tables.basicTableHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="basicTableCode"
    />

    <h2 id="column-types">{{ t('tables.availableColumnTypesHeading') }}</h2>

    <table>
      <thead>
        <tr>
          <th>{{ t('tables.columnTypeHeader') }}</th>
          <th>{{ t('tables.descriptionHeader') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><router-link to="/docs/tables/columns">TextColumn</router-link></td>
          <td>{{ t('tables.textColumnDesc') }}</td>
        </tr>
        <tr>
          <td>DateColumn</td>
          <td>{{ t('tables.dateColumnDesc') }}</td>
        </tr>
        <tr>
          <td>BooleanColumn</td>
          <td>{{ t('tables.booleanColumnDesc') }}</td>
        </tr>
        <tr>
          <td>BadgeColumn</td>
          <td>{{ t('tables.badgeColumnDesc') }}</td>
        </tr>
        <tr>
          <td>ImageColumn</td>
          <td>{{ t('tables.imageColumnDesc') }}</td>
        </tr>
        <tr>
          <td>IconColumn</td>
          <td>{{ t('tables.iconColumnDesc') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="table-configuration">{{ t('tables.tableConfigurationHeading') }}</h2>

    <h3 id="default-sort">{{ t('tables.defaultSortHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="defaultSortCode"
    />

    <h3 id="pagination">{{ t('tables.paginationHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="paginationCode"
    />

    <h3 id="searchable">{{ t('tables.searchableTableHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="searchableCode"
    />

    <h2 id="relationships">{{ t('tables.relationshipColumnsHeading') }}</h2>

    <p>{{ t('tables.relationshipColumnsText') }}</p>

    <CodeBlock
      language="php"
      :code="relationshipColumnsCode"
    />

    <h2 id="row-actions">{{ t('tables.rowActionsHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="rowActionsCode"
    />

    <h2 id="bulk-actions">{{ t('tables.bulkActionsHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="bulkActionsCode"
    />

    <h2 id="filters">{{ t('tables.filtersHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="filtersCode"
    />

    <h2 id="full-example">{{ t('tables.completeExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="fullExampleCode"
    />

    <h2 id="next-steps">{{ t('tables.nextStepsHeading') }}</h2>

    <ul>
      <li><router-link to="/docs/tables/columns">{{ t('tables.nextStepsColumns') }}</router-link> - {{ t('tables.nextStepsColumnsDesc') }}</li>
      <li><router-link to="/docs/tables/filters">{{ t('tables.nextStepsFilters') }}</router-link> - {{ t('tables.nextStepsFiltersDesc') }}</li>
      <li><router-link to="/docs/tables/sorting">{{ t('tables.nextStepsSorting') }}</router-link> - {{ t('tables.nextStepsSortingDesc') }}</li>
      <li><router-link to="/docs/actions/overview">{{ t('tables.nextStepsActions') }}</router-link> - {{ t('tables.nextStepsActionsDesc') }}</li>
    </ul>
  </div>
</template>
