<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicUsage = `use Rhaima\\VoltPanel\\Forms\\Components\\Select;

Select::make('status')
    ->options([
        'draft' => 'Draft',
        'review' => 'Under Review',
        'published' => 'Published',
    ])`

const codeSearchable = `Select::make('country')
    ->options(Country::pluck('name', 'id'))
    ->searchable()`

const codePlaceholder = `Select::make('category')
    ->options(Category::pluck('name', 'id'))
    ->placeholder('Select a category')`

const codeRelationship = `// BelongsTo relationship
Select::make('author_id')
    ->relationship('author', 'name')
    ->searchable()

// With query customization
Select::make('category_id')
    ->relationship(
        'category',
        'name',
        modifyQueryUsing: fn (Builder $query) => $query->where('is_active', true)
    )`

const codePreload = `Select::make('author_id')
    ->relationship('author', 'name')
    ->searchable()  // Options are loaded when the form renders`

const codeCreateOption = `// To allow creating new options inline, handle it
// in your model or controller logic after form submission
Select::make('category_id')
    ->relationship('category', 'name')
    ->searchable()`

const codeMultiSelect = `use Rhaima\\VoltPanel\\Forms\\Components\\Select;

// Use Select with multiple() for multi-select
Select::make('tags')
    ->options(Tag::pluck('name', 'id'))
    ->multiple()
    ->searchable()

// With relationship (BelongsToMany)
Select::make('tags')
    ->relationship('tags', 'name')
    ->multiple()`

const codeDependentSelects = `Select::make('country_id')
    ->label('Country')
    ->options(Country::pluck('name', 'id'))
    ->searchable(),

Select::make('state_id')
    ->label('State/Province')
    ->options(fn ($get) =>
        $get('country_id')
            ? State::where('country_id', $get('country_id'))->pluck('name', 'id')
            : []
    )
    ->searchable()
    ->dependsOn('country_id')
    ->visibleWhen('country_id', true, 'filled'),

Select::make('city_id')
    ->label('City')
    ->options(fn ($get) =>
        $get('state_id')
            ? City::where('state_id', $get('state_id'))->pluck('name', 'id')
            : []
    )
    ->searchable()
    ->dependsOn('state_id')
    ->visibleWhen('state_id', true, 'filled'),`

const codeNative = `// Simple select without search
Select::make('priority')
    ->options([
        'low' => 'Low',
        'medium' => 'Medium',
        'high' => 'High',
    ])`

const codeGrouped = `Select::make('timezone')
    ->options([
        'America' => [
            'America/New_York' => 'New York',
            'America/Chicago' => 'Chicago',
            'America/Los_Angeles' => 'Los Angeles',
        ],
        'Europe' => [
            'Europe/London' => 'London',
            'Europe/Paris' => 'Paris',
            'Europe/Berlin' => 'Berlin',
        ],
        'Asia' => [
            'Asia/Tokyo' => 'Tokyo',
            'Asia/Shanghai' => 'Shanghai',
            'Asia/Dubai' => 'Dubai',
        ],
    ])
    ->searchable()`

const codeCustomOption = `Select::make('user_id')
    ->relationship('user', 'name')
    ->getOptionLabelUsing(fn ($record) =>
        "{$record->name} ({$record->email})"
    )
    ->searchable()`

const codeDisabledOptions = `// Use options to only include the options you want available
Select::make('plan')
    ->options([
        'free' => 'Free',
        'pro' => 'Pro',
        // 'enterprise' => 'Enterprise', // Excluded
    ])`

const codeCompleteExample = `use Rhaima\\VoltPanel\\Forms\\Components\\Select;

public static function form(Form $form): Form
{
    return $form->schema([
        // Simple select
        Select::make('status')
            ->label('Publication Status')
            ->options([
                'draft' => 'Draft',
                'review' => 'Under Review',
                'published' => 'Published',
                'archived' => 'Archived',
            ])
            ->default('draft')
            ->required(),

        // Relationship select with search
        Select::make('author_id')
            ->label('Author')
            ->relationship('author', 'name')
            ->searchable()
            ->required(),

        // Category select
        Select::make('category_id')
            ->label('Category')
            ->relationship('category', 'name')
            ->searchable()
            ->required(),

        // Multiple tags
        Select::make('tags')
            ->label('Tags')
            ->relationship('tags', 'name')
            ->multiple()
            ->searchable()
            ->helperText('Select one or more tags'),

        // Dependent selects
        Select::make('country_id')
            ->label('Country')
            ->relationship('country', 'name')
            ->searchable()
            ->required(),

        Select::make('state_id')
            ->label('State')
            ->options(fn ($get) =>
                State::where('country_id', $get('country_id'))
                    ->pluck('name', 'id')
            )
            ->searchable()
            ->dependsOn('country_id')
            ->visibleWhen('country_id', true, 'filled')
            ->required(),
    ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.selectTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.selectSubtitle') }}
    </p>

    <h2 id="basic-usage">{{ t('forms.select_basicUsage') }}</h2>

    <CodeBlock
      language="php"
      :code="codeBasicUsage"
    />

    <h2 id="searchable">{{ t('forms.select_searchable') }}</h2>

    <p>{{ t('forms.select_searchableText') }}</p>

    <CodeBlock
      language="php"
      :code="codeSearchable"
    />

    <h2 id="placeholder">{{ t('forms.select_placeholder') }}</h2>

    <CodeBlock
      language="php"
      :code="codePlaceholder"
    />

    <h2 id="relationship">{{ t('forms.select_relationship') }}</h2>

    <p>{{ t('forms.select_relationshipText') }}</p>

    <CodeBlock
      language="php"
      :code="codeRelationship"
    />

    <h3 id="preload">{{ t('forms.select_preloadingOptions') }}</h3>

    <CodeBlock
      language="php"
      :code="codePreload"
    />

    <h2 id="create-option">{{ t('forms.select_createNewOption') }}</h2>

    <p>{{ t('forms.select_createNewOptionText') }}</p>

    <CodeBlock
      language="php"
      :code="codeCreateOption"
    />

    <h2 id="multi-select">{{ t('forms.select_multipleSelection') }}</h2>

    <p>{{ t('forms.select_multipleSelectionText') }}</p>

    <CodeBlock
      language="php"
      :code="codeMultiSelect"
    />

    <h2 id="dependent">{{ t('forms.select_dependentSelects') }}</h2>

    <p>{{ t('forms.select_dependentSelectsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeDependentSelects"
    />

    <h2 id="native">{{ t('forms.select_nativeSelect') }}</h2>

    <p>{{ t('forms.select_nativeSelectText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNative"
    />

    <h2 id="grouped">{{ t('forms.select_groupedOptions') }}</h2>

    <CodeBlock
      language="php"
      :code="codeGrouped"
    />

    <h2 id="custom-option">{{ t('forms.select_customOptionDisplay') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCustomOption"
    />

    <h2 id="disabled-options">{{ t('forms.select_disabledOptions') }}</h2>

    <CodeBlock
      language="php"
      :code="codeDisabledOptions"
    />

    <h2 id="example">{{ t('forms.select_completeExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCompleteExample"
    />
  </div>
</template>
