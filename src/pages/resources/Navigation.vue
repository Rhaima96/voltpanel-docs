<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeNavIcon = `protected static ?string $navigationIcon = 'document-text';`

const codeNavLabel = `protected static ?string $navigationLabel = 'Blog Posts';`

const codeNavLabelDynamic = `public static function getNavigationLabel(): string
{
    return __('Blog Posts');
}`

const codeNavGroup = `protected static ?string $navigationGroup = 'Content Management';`

const codeNavGroupMultiple = `// PostResource.php
protected static ?string $navigationGroup = 'Content';

// CategoryResource.php
protected static ?string $navigationGroup = 'Content';

// TagResource.php
protected static ?string $navigationGroup = 'Content';

// UserResource.php
protected static ?string $navigationGroup = 'User Management';`

const codeNavSort = `protected static ?int $navigationSort = 1;  // Lower numbers appear first`

const codeNavSortExample = `// DashboardPage.php
protected static ?int $navigationSort = 0;

// UserResource.php
protected static ?int $navigationSort = 1;

// PostResource.php
protected static ?int $navigationSort = 2;

// SettingsPage.php
protected static ?int $navigationSort = 99;  // Always last`

const codeNavBadge = `// Badge support is available through the panel's navigation configuration
// You can display record counts in the navigation label
public static function getNavigationLabel(): string
{
    $count = static::getModel()::count();
    return static::getPluralModelLabel() . " ({$count})";
}`

const codeHideNav = `protected static bool $shouldRegisterNavigation = false;`

const codeHideNavConditional = `public static function shouldRegisterNavigation(): bool
{
    return auth()->user()->can('viewAny', static::getModel());
}`

const codeActiveIcon = `// Set the navigation icon for the resource
protected static ?string $navigationIcon = 'document-text';`

const codeNavUrl = `// Get the URL for a resource page
public static function getUrl(string $name = 'index', array $parameters = []): string
{
    // Returns the URL for the specified resource page
    // e.g., PostResource::getUrl('edit', ['record' => $post])
}`

const codeSubNav = `// Use parent item navigation to nest resources
// In CategoryResource.php:
protected static ?string $navigationGroup = 'Content';

// In PostResource.php:
protected static ?string $navigationGroup = 'Content';
protected static ?string $navigationParentItem = 'Categories';`

const codePanelNav = `public function navigation(): array
{
    return [
        'grouped' => true,      // Group items by navigationGroup
        'collapsible' => true,  // Allow groups to collapse
    ];
}`

const codeFullExample = `<?php

namespace App\\VoltPanel\\Resources;

use App\\Models\\Post;
use Rhaima\\VoltPanel\\Resources\\Resource;

class PostResource extends Resource
{
    protected static ?string $model = Post::class;

    // Navigation configuration
    protected static ?string $navigationIcon = 'document-text';
    protected static ?string $navigationLabel = 'Blog Posts';
    protected static ?string $navigationGroup = 'Content Management';
    protected static ?int $navigationSort = 2;
    protected static ?string $navigationParentItem = null;

    // Customize the navigation label dynamically
    public static function getNavigationLabel(): string
    {
        return __('Blog Posts');
    }

    // Only show in nav if user can view posts
    public static function shouldRegisterNavigation(): bool
    {
        return auth()->user()->can('viewAny', Post::class);
    }

    // ... rest of resource
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('resources.navTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('resources.navSubtitle') }}
    </p>

    <h2 id="navigation-icon">{{ t('resources.navigationIcon') }}</h2>

    <p>{{ t('resources.navigationIconText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavIcon"
    />

    <p>{{ t('resources.heroiconsText') }}</p>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-2 my-4 text-sm">
      <code>home</code>
      <code>users</code>
      <code>document-text</code>
      <code>folder</code>
      <code>cog-6-tooth</code>
      <code>chart-bar</code>
      <code>shopping-cart</code>
      <code>tag</code>
      <code>photograph</code>
      <code>chat-bubble-left</code>
      <code>bell</code>
      <code>calendar</code>
    </div>

    <h2 id="navigation-label">{{ t('resources.navigationLabel') }}</h2>

    <p>{{ t('resources.navigationLabelText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavLabel"
    />

    <p>{{ t('resources.dynamicLabelsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavLabelDynamic"
    />

    <h2 id="navigation-group">{{ t('resources.navigationGroups') }}</h2>

    <p>{{ t('resources.navigationGroupsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavGroup"
    />

    <p>{{ t('resources.sameGroupText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavGroupMultiple"
    />

    <p>{{ t('resources.resultInSidebar') }}</p>
    <div class="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 font-mono text-sm my-4">
      <div class="font-bold text-gray-500 dark:text-gray-400 text-xs uppercase mb-2">Content</div>
      <div class="ml-4 space-y-1">
        <div>Posts</div>
        <div>Categories</div>
        <div>Tags</div>
      </div>
      <div class="font-bold text-gray-500 dark:text-gray-400 text-xs uppercase mb-2 mt-4">User Management</div>
      <div class="ml-4">
        <div>Users</div>
      </div>
    </div>

    <h2 id="navigation-sort">{{ t('resources.sortOrder') }}</h2>

    <p>{{ t('resources.sortOrderText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavSort"
    />

    <p>{{ t('resources.example') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavSortExample"
    />

    <h2 id="navigation-badge">{{ t('resources.navigationBadge') }}</h2>

    <p>{{ t('resources.navigationBadgeText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavBadge"
    />

    <p>{{ t('resources.badgeColorsAvailable') }} <code>primary</code>, <code>secondary</code>, <code>success</code>, <code>danger</code>, <code>warning</code>, <code>info</code></p>

    <h2 id="hiding-navigation">{{ t('resources.hidingFromNavigation') }}</h2>

    <p>{{ t('resources.hidingFromNavigationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeHideNav"
    />

    <p>{{ t('resources.conditionalHide') }}</p>

    <CodeBlock
      language="php"
      :code="codeHideNavConditional"
    />

    <h2 id="active-icon">{{ t('resources.activeNavigationIcon') }}</h2>

    <p>{{ t('resources.activeNavigationIconText') }}</p>

    <CodeBlock
      language="php"
      :code="codeActiveIcon"
    />

    <h2 id="navigation-url">{{ t('resources.customNavigationUrl') }}</h2>

    <p>{{ t('resources.customNavigationUrlText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavUrl"
    />

    <h2 id="sub-navigation">{{ t('resources.subNavigation') }}</h2>

    <p>{{ t('resources.subNavigationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeSubNav"
    />

    <h2 id="panel-navigation">{{ t('resources.panelLevelNavigation') }}</h2>

    <p>{{ t('resources.panelLevelNavigationText') }}</p>

    <CodeBlock
      language="php"
      filename="app/Panels/AdminPanel.php"
      :code="codePanelNav"
    />

    <h2 id="full-example">{{ t('resources.completeNavigationExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeFullExample"
    />

    <Callout type="info">
      {{ t('resources.navChangesCallout') }}
    </Callout>
  </div>
</template>
