<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const configCode = `'authorization' => [
    'enabled' => true,
    'role_model' => \\Rhaima\\VoltPanel\\Models\\Role::class,
    'role_user_table' => 'role_user',
    'super_admin_role' => 'super_admin',
],`

const resourceAuthCode = `class PostResource extends Resource
{
    // Can user access the resource list?
    public static function canViewAny(): bool
    {
        return auth()->user()->can('viewAny', Post::class);
    }

    // Can user view a specific record?
    public static function canView(Model \$record): bool
    {
        return auth()->user()->can('view', \$record);
    }

    // Can user create new records?
    public static function canCreate(): bool
    {
        return auth()->user()->can('create', Post::class);
    }

    // Can user edit a specific record?
    public static function canEdit(Model \$record): bool
    {
        return auth()->user()->can('update', \$record);
    }

    // Can user delete a specific record?
    public static function canDelete(Model \$record): bool
    {
        return auth()->user()->can('delete', \$record);
    }

    // Can user perform bulk delete?
    public static function canDeleteAny(): bool
    {
        return auth()->user()->can('deleteAny', Post::class);
    }
}`

const simpleAuthCode = `class UserResource extends Resource
{
    public static function canViewAny(): bool
    {
        return auth()->user()->hasRole(['admin', 'manager']);
    }

    public static function canCreate(): bool
    {
        return auth()->user()->hasRole('admin');
    }

    public static function canDelete(Model \$record): bool
    {
        // Prevent users from deleting themselves
        if (\$record->id === auth()->id()) {
            return false;
        }

        return auth()->user()->hasRole('admin');
    }
}`

const policyCode = `<?php

namespace App\\Policies;

use App\\Models\\Post;
use App\\Models\\User;

class PostPolicy
{
    public function viewAny(User \$user): bool
    {
        return \$user->hasPermission('posts.view');
    }

    public function view(User \$user, Post \$post): bool
    {
        return \$user->hasPermission('posts.view') ||
               \$post->author_id === \$user->id;
    }

    public function create(User \$user): bool
    {
        return \$user->hasPermission('posts.create');
    }

    public function update(User \$user, Post \$post): bool
    {
        if (\$user->hasPermission('posts.update')) {
            return true;
        }

        // Authors can edit their own posts
        return \$post->author_id === \$user->id &&
               \$user->hasPermission('posts.update_own');
    }

    public function delete(User \$user, Post \$post): bool
    {
        if (\$user->hasRole('admin')) {
            return true;
        }

        return \$post->author_id === \$user->id &&
               \$user->hasPermission('posts.delete_own');
    }

    public function deleteAny(User \$user): bool
    {
        return \$user->hasRole('admin');
    }
}`

const registerPolicyCode = `protected \$policies = [
    Post::class => PostPolicy::class,
];`

const navigationAuthCode = `class SettingsResource extends Resource
{
    public static function shouldRegisterNavigation(): bool
    {
        return auth()->user()->hasRole('admin');
    }
}`

const pageAuthCode = `class SettingsPage extends Page
{
    public static function canAccess(): bool
    {
        return auth()->user()->hasPermission('settings.manage');
    }
}`

const actionAuthCode = `use Illuminate\\Support\\Facades\\Gate;

Action::make('publish')
    ->visible(fn (Model \$record) => auth()->user()->can('publish', \$record))
    ->action(function (Model \$record) {
        Gate::authorize('publish', \$record);  // Double-check on execution
        // ...
    })`

const widgetAuthCode = `// Widgets don't have built-in authorization methods.
// Control widget visibility in your dashboard layout instead:

class AnalyticsDashboard extends Dashboard
{
    public function widgets(): array
    {
        \$widgets = [];

        if (auth()->user()->hasPermission('analytics.view')) {
            \$widgets[] = RevenueChart::class;
        }

        return \$widgets;
    }
}`

const bulkAuthCode = `use Illuminate\\Support\\Facades\\Gate;

BulkAction::make('delete')
    ->visible(fn () => auth()->user()->can('deleteAny', Post::class))
    ->action(function (Collection \$records) {
        \$records->each(function (Model \$record) {
            Gate::authorize('delete', \$record);
            \$record->delete();
        });
    })`

const disableAuthCode = `'authorization' => [
    'enabled' => false,
],`

const completeExampleCode = `<?php

namespace App\\VoltPanel\\Resources;

use App\\Models\\Order;
use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\Resources\\Resource;

class OrderResource extends Resource
{
    protected static ?string \$model = Order::class;

    // Only managers and admins can see orders
    public static function canViewAny(): bool
    {
        return auth()->user()->hasAnyRole(['admin', 'manager', 'support']);
    }

    // Anyone with viewAny can view individual orders
    public static function canView(Model \$record): bool
    {
        return static::canViewAny();
    }

    // Only managers and admins can create orders
    public static function canCreate(): bool
    {
        return auth()->user()->hasAnyRole(['admin', 'manager']);
    }

    // Only admins can edit orders, unless it's a pending order
    public static function canEdit(Model \$record): bool
    {
        if (auth()->user()->hasRole('admin')) {
            return true;
        }

        // Managers can edit pending orders
        return auth()->user()->hasRole('manager') &&
               \$record->status === 'pending';
    }

    // Only admins can delete orders
    public static function canDelete(Model \$record): bool
    {
        return auth()->user()->hasRole('admin');
    }

    // Only admins can bulk delete
    public static function canDeleteAny(): bool
    {
        return auth()->user()->hasRole('admin');
    }

    // Only show in navigation for authorized users
    public static function shouldRegisterNavigation(): bool
    {
        return static::canViewAny();
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('authorization.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('authorization.overviewSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('authorization.introductionHeading') }}</h2>

    <p>
      {{ t('authorization.introductionText') }}
    </p>

    <h2 id="enabling">{{ t('authorization.enablingHeading') }}</h2>

    <p>{{ t('authorization.enablingText') }}</p>

    <CodeBlock
      language="php"
      filename="config/voltpanel.php"
      :code="configCode"
    />

    <h2 id="resource-authorization">{{ t('authorization.resourceAuthHeading') }}</h2>

    <p>{{ t('authorization.resourceAuthText') }}</p>

    <CodeBlock
      language="php"
      :code="resourceAuthCode"
    />

    <h2 id="simple-authorization">{{ t('authorization.simpleAuthHeading') }}</h2>

    <p>{{ t('authorization.simpleAuthText') }}</p>

    <CodeBlock
      language="php"
      :code="simpleAuthCode"
    />

    <h2 id="policies">{{ t('authorization.policiesHeading') }}</h2>

    <p>{{ t('authorization.policiesText') }}</p>

    <CodeBlock
      language="php"
      filename="app/Policies/PostPolicy.php"
      :code="policyCode"
    />

    <p>{{ t('authorization.registerPolicyText').split('{code}')[0] }}<code>{{ t('authorization.registerPolicyCode') }}</code>{{ t('authorization.registerPolicyText').split('{code}')[1] }}</p>

    <CodeBlock
      language="php"
      :code="registerPolicyCode"
    />

    <h2 id="navigation">{{ t('authorization.navigationAuthHeading') }}</h2>

    <p>{{ t('authorization.navigationAuthText') }}</p>

    <CodeBlock
      language="php"
      :code="navigationAuthCode"
    />

    <h2 id="page-authorization">{{ t('authorization.pageAuthHeading') }}</h2>

    <p>{{ t('authorization.pageAuthText') }}</p>

    <CodeBlock
      language="php"
      :code="pageAuthCode"
    />

    <h2 id="action-authorization">{{ t('authorization.actionAuthHeading') }}</h2>

    <p>{{ t('authorization.actionAuthText') }}</p>

    <CodeBlock
      language="php"
      :code="actionAuthCode"
    />

    <h2 id="widget-authorization">{{ t('authorization.widgetAuthHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="widgetAuthCode"
    />

    <h2 id="bulk-authorization">{{ t('authorization.bulkAuthHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="bulkAuthCode"
    />

    <h2 id="disable-authorization">{{ t('authorization.disableAuthHeading') }}</h2>

    <p>{{ t('authorization.disableAuthText') }}</p>

    <CodeBlock
      language="php"
      filename="config/voltpanel.php"
      :code="disableAuthCode"
    />

    <Callout type="danger">
      {{ t('authorization.disableAuthWarning') }}
    </Callout>

    <h2 id="example">{{ t('authorization.completeExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Resources/OrderResource.php"
      :code="completeExampleCode"
    />
  </div>
</template>
