<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicStructure = `<?php

namespace App\\VoltPanel\\Resources;

use App\\Models\\Post;
use Rhaima\\VoltPanel\\Resources\\Resource;
use Rhaima\\VoltPanel\\Forms\\Form;
use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;
use Rhaima\\VoltPanel\\Forms\\Components\\RichEditor;
use Rhaima\\VoltPanel\\Forms\\Components\\Select;
use Rhaima\\VoltPanel\\Tables\\Table;
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BadgeColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\DateColumn;

class PostResource extends Resource
{
    /**
     * The Eloquent model this resource manages.
     */
    protected static ?string $model = Post::class;

    /**
     * The icon displayed in navigation.
     */
    protected static ?string $navigationIcon = 'document-text';

    /**
     * Define the form schema for create/edit pages.
     */
    public static function form(Form $form): Form
    {
        return $form->schema([
            TextInput::make('title')
                ->required()
                ->maxLength(255),

            RichEditor::make('content')
                ->required(),

            Select::make('status')
                ->options([
                    'draft' => 'Draft',
                    'published' => 'Published',
                ])
                ->default('draft'),
        ]);
    }

    /**
     * Define the table configuration for the list page.
     */
    public static function table(Table $table): Table
    {
        return $table->columns([
            TextColumn::make('title')
                ->sortable()
                ->searchable(),

            BadgeColumn::make('status')
                ->sortable(),

            DateColumn::make('created_at')
                ->sortable(),
        ]);
    }
}`

const codeRegisterResources = `<?php

namespace App\\Panels;

use App\\VoltPanel\\Resources\\PostResource;
use App\\VoltPanel\\Resources\\UserResource;
use App\\VoltPanel\\Resources\\CategoryResource;
use Rhaima\\VoltPanel\\Panels\\Panel;

class AdminPanel extends Panel
{
    public function __construct()
    {
        parent::__construct('admin');

        $this->path('admin')
            ->resources([
                PostResource::class,
                UserResource::class,
                CategoryResource::class,
            ]);
    }
}`

const codeModelBinding = `protected static ?string $model = \\App\\Models\\Post::class;`

const codeCustomQuery = `// Override canViewAny or use policy to control access
public static function canViewAny(): bool
{
    return auth()->check();
}

// Use table filters to scope records
public static function table(Table $table): Table
{
    return $table
        ->filters([
            SelectFilter::make('status')
                ->options([
                    'published' => 'Published',
                    'draft' => 'Draft',
                ]),
        ]);
}`

const codeEagerLoading = `// Eager loading is handled automatically when using relationship columns
// e.g., TextColumn::make('author.name') will eager load the author relationship

// You can also define eager loading in your Eloquent model:
// In Post.php model:
protected $with = ['author', 'category'];`

const codeGlobalSearch = `/**
 * Attributes that are globally searchable.
 */
public static function getGloballySearchableAttributes(): array
{
    return ['title', 'content', 'author.name'];
}

/**
 * Customize how the record appears in search results.
 */
public static function getGlobalSearchResultTitle(Model $record): string
{
    return $record->title;
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('resources.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('resources.overviewSubtitle') }}
    </p>

    <h2 id="what-are-resources">{{ t('resources.whatAreResources') }}</h2>

    <p>{{ t('resources.whatAreResourcesText') }}</p>

    <ul>
      <li><strong>{{ t('resources.forms') }}</strong> - {{ t('resources.formsDesc') }}</li>
      <li><strong>{{ t('resources.tables') }}</strong> - {{ t('resources.tablesDesc') }}</li>
      <li><strong>{{ t('nav.navigation') }}</strong> - {{ t('resources.navigationDesc') }}</li>
      <li><strong>{{ t('nav.authorization') }}</strong> - {{ t('resources.authorizationDesc') }}</li>
      <li><strong>{{ t('nav.actions') }}</strong> - {{ t('resources.actionsDesc') }}</li>
    </ul>

    <h2 id="basic-structure">{{ t('resources.basicStructure') }}</h2>

    <p>{{ t('resources.basicStructureText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Resources/PostResource.php"
      :code="codeBasicStructure"
    />

    <h2 id="resource-pages">{{ t('resources.resourcePages') }}</h2>

    <p>{{ t('resources.resourcePagesText') }}</p>

    <table>
      <thead>
        <tr>
          <th>{{ t('resources.page') }}</th>
          <th>{{ t('resources.url') }}</th>
          <th>{{ t('configuration.description') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ t('resources.listIndex') }}</td>
          <td><code>/admin/posts</code></td>
          <td>{{ t('resources.listDesc') }}</td>
        </tr>
        <tr>
          <td>{{ t('resources.create') }}</td>
          <td><code>/admin/posts/create</code></td>
          <td>{{ t('resources.createDesc') }}</td>
        </tr>
        <tr>
          <td>{{ t('resources.view') }}</td>
          <td><code>/admin/posts/{id}</code></td>
          <td>{{ t('resources.viewDesc') }}</td>
        </tr>
        <tr>
          <td>{{ t('resources.edit') }}</td>
          <td><code>/admin/posts/{id}/edit</code></td>
          <td>{{ t('resources.editDesc') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="registering-resources">{{ t('resources.registeringResources') }}</h2>

    <p>{{ t('resources.registeringResourcesText') }}</p>

    <CodeBlock
      language="php"
      filename="app/Panels/AdminPanel.php"
      :code="codeRegisterResources"
    />

    <h2 id="model-binding">{{ t('resources.modelBinding') }}</h2>

    <p>{{ t('resources.modelBindingText') }}</p>

    <CodeBlock
      language="php"
      :code="codeModelBinding"
    />

    <Callout type="info">
      {{ t('resources.modelBindingCallout') }}
    </Callout>

    <h2 id="customizing-queries">{{ t('resources.customizingQueries') }}</h2>

    <p>{{ t('resources.customizingQueriesText') }}</p>

    <CodeBlock
      language="php"
      :code="codeCustomQuery"
    />

    <h2 id="eager-loading">{{ t('resources.eagerLoading') }}</h2>

    <p>{{ t('resources.eagerLoadingText') }}</p>

    <CodeBlock
      language="php"
      :code="codeEagerLoading"
    />

    <h2 id="global-search">{{ t('resources.globalSearchTitle') }}</h2>

    <p>{{ t('resources.globalSearchText') }}</p>

    <CodeBlock
      language="php"
      :code="codeGlobalSearch"
    />

    <h2 id="next-steps">{{ t('resources.nextSteps') }}</h2>

    <p>{{ t('resources.nextStepsText') }}</p>

    <ul>
      <li>
        <router-link to="/docs/resources/creating-resources">{{ t('resources.creatingResourcesLink') }}</router-link>
        - {{ t('resources.creatingResourcesDesc') }}
      </li>
      <li>
        <router-link to="/docs/resources/navigation">{{ t('resources.navigationLink') }}</router-link>
        - {{ t('resources.navigationLinkDesc') }}
      </li>
      <li>
        <router-link to="/docs/forms/overview">{{ t('resources.formsLink') }}</router-link>
        - {{ t('resources.formsLinkDesc') }}
      </li>
      <li>
        <router-link to="/docs/tables/overview">{{ t('resources.tablesLink') }}</router-link>
        - {{ t('resources.tablesLinkDesc') }}
      </li>
    </ul>
  </div>
</template>
