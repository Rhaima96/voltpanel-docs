<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const createPolicyCode = `php artisan make:policy PostPolicy --model=Post`

const policyMethodsCode = `<?php

namespace App\\Policies;

use App\\Models\\Post;
use App\\Models\\User;

class PostPolicy
{
    /**
     * Determine if the user can view any posts.
     */
    public function viewAny(User \$user): bool
    {
        return \$user->hasPermission('posts.view');
    }

    /**
     * Determine if the user can view a specific post.
     */
    public function view(User \$user, Post \$post): bool
    {
        // Allow if user has permission or owns the post
        return \$user->hasPermission('posts.view') ||
               \$post->author_id === \$user->id;
    }

    /**
     * Determine if the user can create posts.
     */
    public function create(User \$user): bool
    {
        return \$user->hasPermission('posts.create');
    }

    /**
     * Determine if the user can update a post.
     */
    public function update(User \$user, Post \$post): bool
    {
        // Admins can edit any post
        if (\$user->hasRole('admin')) {
            return true;
        }

        // Authors can edit their own posts
        return \$post->author_id === \$user->id &&
               \$user->hasPermission('posts.update');
    }

    /**
     * Determine if the user can delete a post.
     */
    public function delete(User \$user, Post \$post): bool
    {
        // Only admins can delete published posts
        if (\$post->status === 'published') {
            return \$user->hasRole('admin');
        }

        // Authors can delete their own drafts
        return \$post->author_id === \$user->id;
    }

    /**
     * Determine if the user can bulk delete posts.
     */
    public function deleteAny(User \$user): bool
    {
        return \$user->hasRole('admin');
    }

    /**
     * Determine if the user can restore a deleted post.
     */
    public function restore(User \$user, Post \$post): bool
    {
        return \$user->hasRole('admin');
    }

    /**
     * Determine if the user can permanently delete a post.
     */
    public function forceDelete(User \$user, Post \$post): bool
    {
        return \$user->hasRole('super_admin');
    }
}`

const registerPolicyCode = `<?php

namespace App\\Providers;

use App\\Models\\Post;
use App\\Policies\\PostPolicy;
use Illuminate\\Foundation\\Support\\Providers\\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    protected \$policies = [
        Post::class => PostPolicy::class,
    ];

    public function boot(): void
    {
        \$this->registerPolicies();
    }
}`

const resourceIntegrationCode = `class PostResource extends Resource
{
    // These methods use Laravel's built-in can() helper
    // which automatically checks the policy

    public static function canViewAny(): bool
    {
        return auth()->user()->can('viewAny', Post::class);
    }

    public static function canCreate(): bool
    {
        return auth()->user()->can('create', Post::class);
    }

    public static function canEdit(Model \$record): bool
    {
        return auth()->user()->can('update', \$record);
    }

    public static function canDelete(Model \$record): bool
    {
        return auth()->user()->can('delete', \$record);
    }
}`

const customAbilitiesCode = `/**
 * Determine if the user can publish a post.
 */
public function publish(User \$user, Post \$post): bool
{
    return \$user->hasPermission('posts.publish') &&
           \$post->status === 'draft';
}

/**
 * Determine if the user can feature a post.
 */
public function feature(User \$user, Post \$post): bool
{
    return \$user->hasRole(['admin', 'editor']);
}`

const useInActionsCode = `use Illuminate\\Support\\Facades\\Gate;

Action::make('publish')
    ->visible(fn (Post \$record) => auth()->user()->can('publish', \$record))
    ->action(function (Post \$record) {
        Gate::authorize('publish', \$record);
        \$record->publish();
    })`

const beforeMethodCode = `/**
 * Perform pre-authorization checks.
 */
public function before(User \$user, string \$ability): bool|null
{
    // Super admins can do anything
    if (\$user->hasRole('super_admin')) {
        return true;
    }

    // Return null to fall through to specific methods
    return null;
}`

const guestUsersCode = `/**
 * Determine if guests can view posts.
 */
public function viewAny(?User \$user): bool
{
    // Allow guests to view published posts
    return true;
}

public function view(?User \$user, Post \$post): bool
{
    // Guests can only view published posts
    if (\$post->status === 'published') {
        return true;
    }

    // Authenticated users might have more access
    return \$user && (\$user->hasPermission('posts.view') || \$post->author_id === \$user->id);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('authorization.policiesTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('authorization.policiesSubtitle') }}
    </p>

    <h2 id="creating-policies">{{ t('authorization.creatingPoliciesHeading') }}</h2>

    <p>{{ t('authorization.creatingPoliciesText') }}</p>

    <CodeBlock
      language="bash"
      :code="createPolicyCode"
    />

    <h2 id="policy-methods">{{ t('authorization.policyMethodsHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/Policies/PostPolicy.php"
      :code="policyMethodsCode"
    />

    <h2 id="registering-policies">{{ t('authorization.registeringPoliciesHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/Providers/AuthServiceProvider.php"
      :code="registerPolicyCode"
    />

    <h2 id="resource-integration">{{ t('authorization.resourceIntegrationHeading') }}</h2>

    <p>{{ t('authorization.resourceIntegrationText') }}</p>

    <CodeBlock
      language="php"
      :code="resourceIntegrationCode"
    />

    <h2 id="custom-abilities">{{ t('authorization.customAbilitiesHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/Policies/PostPolicy.php"
      :code="customAbilitiesCode"
    />

    <p>{{ t('authorization.customAbilitiesUseText') }}</p>

    <CodeBlock
      language="php"
      :code="useInActionsCode"
    />

    <h2 id="before-method">{{ t('authorization.beforeMethodHeading') }}</h2>

    <p>{{ t('authorization.beforeMethodText') }}</p>

    <CodeBlock
      language="php"
      :code="beforeMethodCode"
    />

    <h2 id="guest-users">{{ t('authorization.guestUsersHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="guestUsersCode"
    />

    <Callout type="info">
      {{ t('authorization.guestUsersCallout') }}
    </Callout>
  </div>
</template>
