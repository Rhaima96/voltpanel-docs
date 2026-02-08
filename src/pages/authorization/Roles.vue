<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const userModelCode = `<?php

namespace App\\Models;

use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Rhaima\\VoltPanel\\Authorization\\Traits\\HasRoles;

class User extends Authenticatable
{
    use HasRoles;

    // ...
}`

const roleModelCode = `use Rhaima\\VoltPanel\\Models\\Role;

// Create a role
\$role = Role::create([
    'name' => 'editor',
    'description' => 'Can manage content',
    'permissions' => [
        'posts.view',
        'posts.create',
        'posts.update',
        'posts.delete',
        'categories.view',
    ],
]);

// Role with all permissions (wildcard)
\$admin = Role::create([
    'name' => 'admin',
    'description' => 'Full access to everything',
    'permissions' => ['*'],  // Wildcard grants all permissions
]);`

const assigningRolesCode = `// Assign a single role
\$user->assignRole('editor');

// Assign multiple roles
\$user->assignRole(['editor', 'moderator']);

// Or via relationship
\$user->roles()->attach(\$role);
\$user->roles()->attach([\$roleId1, \$roleId2]);`

const removingRolesCode = `// Remove a single role
\$user->removeRole('editor');

// Remove multiple roles
\$user->removeRole(['editor', 'moderator']);

// Sync roles (replace all existing)
\$user->syncRoles(['admin']);`

const checkingRolesCode = `// Check if user has a specific role
if (\$user->hasRole('admin')) {
    // User is an admin
}

// Check if user has any of the given roles
if (\$user->hasAnyRole(['admin', 'manager'])) {
    // User is admin OR manager
}

// Check if user has all given roles
if (\$user->hasAllRoles(['editor', 'moderator'])) {
    // User has BOTH roles
}`

const definingPermissionsCode = `\$role = Role::create([
    'name' => 'content_manager',
    'permissions' => [
        // Resource permissions
        'posts.view',
        'posts.create',
        'posts.update',
        'posts.delete',

        // Custom permissions
        'analytics.view',
        'reports.export',
        'settings.manage',
    ],
]);`

const checkingPermissionsCode = `// Check a single permission
if (\$user->hasPermission('posts.create')) {
    // User can create posts
}

// The permission check looks through all user's roles
// A user with the 'admin' role and '*' permission has all permissions`

const wildcardPermissionsCode = `// Grant all permissions using the wildcard
\$superAdmin = Role::create([
    'name' => 'super_admin',
    'permissions' => ['*'],  // Wildcard grants ALL permissions
]);

// The '*' wildcard is the only supported wildcard.
// For granular access, list each permission explicitly:
\$postManager = Role::create([
    'name' => 'post_manager',
    'permissions' => [
        'posts.view',
        'posts.create',
        'posts.update',
        'posts.delete',
        'categories.view',
    ],
]);`

const superAdminConfigCode = `'authorization' => [
    'enabled' => true,
    'role_model' => \\Rhaima\\VoltPanel\\Models\\Role::class,
    'role_user_table' => 'role_user',
    'super_admin_role' => 'super_admin',
],`

const roleSeederCode = `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Rhaima\\VoltPanel\\Models\\Role;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin - full access
        Role::create([
            'name' => 'super_admin',
            'description' => 'Super Administrator with full access',
            'permissions' => ['*'],
        ]);

        // Admin - manage everything except settings
        Role::create([
            'name' => 'admin',
            'description' => 'Administrator',
            'permissions' => [
                'users.*',
                'posts.*',
                'categories.*',
                'tags.*',
                'comments.*',
                'analytics.view',
            ],
        ]);

        // Editor - manage content
        Role::create([
            'name' => 'editor',
            'description' => 'Content Editor',
            'permissions' => [
                'posts.view',
                'posts.create',
                'posts.update',
                'posts.delete',
                'categories.view',
                'tags.view',
                'tags.create',
                'comments.view',
                'comments.update',
                'comments.delete',
            ],
        ]);

        // Author - manage own content
        Role::create([
            'name' => 'author',
            'description' => 'Content Author',
            'permissions' => [
                'posts.view',
                'posts.create',
                'posts.update_own',
                'posts.delete_own',
                'categories.view',
                'tags.view',
            ],
        ]);

        // Viewer - read only
        Role::create([
            'name' => 'viewer',
            'description' => 'Read-only access',
            'permissions' => [
                'posts.view',
                'categories.view',
                'tags.view',
            ],
        ]);
    }
}`

const roleResourceCode = `<?php

namespace App\\VoltPanel\\Resources;

use Rhaima\\VoltPanel\\Models\\Role;
use Rhaima\\VoltPanel\\Resources\\Resource;
use Rhaima\\VoltPanel\\Forms\\Form;
use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;
use Rhaima\\VoltPanel\\Forms\\Components\\Textarea;
use Rhaima\\VoltPanel\\Forms\\Components\\MultiSelect;
use Rhaima\\VoltPanel\\Tables\\Table;
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BadgeColumn;

class RoleResource extends Resource
{
    protected static ?string \$model = Role::class;
    protected static ?string \$navigationIcon = 'shield-check';
    protected static ?string \$navigationGroup = 'User Management';

    public static function form(Form \$form): Form
    {
        return \$form->schema([
            TextInput::make('name')
                ->required()
                ->unique(table: 'roles', ignoreId: true)
                ->rules(['alpha_dash']),

            Textarea::make('description')
                ->rows(2),

            MultiSelect::make('permissions')
                ->options(static::getAvailablePermissions())
                ->searchable()
                ->helperText('Select permissions for this role'),
        ]);
    }

    public static function table(Table \$table): Table
    {
        return \$table
            ->columns([
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),

                TextColumn::make('description')
                    ->limit(50),

                BadgeColumn::make('permissions')
                    ->getStateUsing(fn (\$record) => count(\$record->permissions ?? []))
                    ->suffix(' permissions')
                    ->color('primary'),

                TextColumn::make('users_count')
                    ->counts('users')
                    ->label('Users')
                    ->sortable(),
            ]);
    }

    protected static function getAvailablePermissions(): array
    {
        return [
            'users.view' => 'View Users',
            'users.create' => 'Create Users',
            'users.update' => 'Update Users',
            'users.delete' => 'Delete Users',
            'posts.view' => 'View Posts',
            'posts.create' => 'Create Posts',
            'posts.update' => 'Update Posts',
            'posts.delete' => 'Delete Posts',
            'categories.view' => 'View Categories',
            'categories.create' => 'Create Categories',
            'categories.update' => 'Update Categories',
            'categories.delete' => 'Delete Categories',
            'settings.manage' => 'Manage Settings',
            'analytics.view' => 'View Analytics',
            '*' => 'All Permissions (Super Admin)',
        ];
    }

    // Only super admins can manage roles
    public static function canViewAny(): bool
    {
        return auth()->user()->hasRole('super_admin');
    }
}`

const middlewareCode = `// VoltPanel does not provide a role middleware.
// Authorization is handled through Resource and Page methods:

// Resource authorization
class UserResource extends Resource
{
    public static function canViewAny(): bool
    {
        return auth()->user()->hasRole('admin');
    }
}

// Page authorization
class SettingsPage extends Page
{
    public static function canAccess(): bool
    {
        return auth()->user()->hasRole('admin');
    }
}

// For custom routes, use standard Laravel middleware or gates.`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('authorization.rolesTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('authorization.rolesSubtitle') }}
    </p>

    <h2 id="setup">{{ t('authorization.settingUpHeading') }}</h2>

    <p>{{ t('authorization.settingUpText').split('{code}')[0] }}<code>{{ t('authorization.settingUpCode') }}</code>{{ t('authorization.settingUpText').split('{code}')[1] }}</p>

    <CodeBlock
      language="php"
      filename="app/Models/User.php"
      :code="userModelCode"
    />

    <h2 id="role-model">{{ t('authorization.roleModelHeading') }}</h2>

    <p>{{ t('authorization.roleModelText') }}</p>

    <CodeBlock
      language="php"
      :code="roleModelCode"
    />

    <h2 id="assigning-roles">{{ t('authorization.assigningRolesHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="assigningRolesCode"
    />

    <h2 id="removing-roles">{{ t('authorization.removingRolesHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="removingRolesCode"
    />

    <h2 id="checking-roles">{{ t('authorization.checkingRolesHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="checkingRolesCode"
    />

    <h2 id="permissions">{{ t('authorization.permissionsHeading') }}</h2>

    <h3 id="defining-permissions">{{ t('authorization.definingPermissionsHeading') }}</h3>

    <p>{{ t('authorization.definingPermissionsText') }}</p>

    <CodeBlock
      language="php"
      :code="definingPermissionsCode"
    />

    <h3 id="checking-permissions">{{ t('authorization.checkingPermissionsHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="checkingPermissionsCode"
    />

    <h3 id="wildcard">{{ t('authorization.wildcardPermissionsHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="wildcardPermissionsCode"
    />

    <h2 id="super-admin">{{ t('authorization.superAdminHeading') }}</h2>

    <p>{{ t('authorization.superAdminText') }}</p>

    <CodeBlock
      language="php"
      filename="config/voltpanel.php"
      :code="superAdminConfigCode"
    />

    <p>{{ t('authorization.superAdminNote') }}</p>

    <h2 id="seeding">{{ t('authorization.seedingHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="database/seeders/RoleSeeder.php"
      :code="roleSeederCode"
    />

    <h2 id="role-resource">{{ t('authorization.roleResourceHeading') }}</h2>

    <p>{{ t('authorization.roleResourceText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Resources/RoleResource.php"
      :code="roleResourceCode"
    />

    <h2 id="middleware">{{ t('authorization.middlewareHeading') }}</h2>

    <p>{{ t('authorization.middlewareText') }}</p>

    <CodeBlock
      language="php"
      :code="middlewareCode"
    />

    <Callout type="info">
      {{ t('authorization.middlewareCallout') }}
    </Callout>
  </div>
</template>
