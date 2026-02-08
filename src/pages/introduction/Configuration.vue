<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codePath = `'path' => 'admin',`

const codeMiddleware = `'middleware' => ['web', 'auth'],`

const codeBranding = `'branding' => [
    'name' => 'My Admin Panel',
    'logo' => '/images/logo.png',
    'favicon' => '/favicon.ico',
],`

const codeTheme = `'theme' => [
    'primary_color' => '#6366f1',  // Indigo
    'dark_mode' => true,           // Enable dark mode toggle
],`

const codeNavigation = `'navigation' => [
    'grouped' => true,       // Group resources by category
    'collapsible' => true,   // Allow groups to collapse
],`

const codeGlobalSearch = `'global_search' => [
    'enabled' => true,
    'keybinding' => ['ctrl', 'k'],  // or ['cmd', 'k'] on Mac
],`

const codeAuthorization = `'authorization' => [
    'enabled' => true,
    'role_model' => \\Rhaima\\VoltPanel\\Models\\Role::class,
    'role_user_table' => 'role_user',
    'super_admin_role' => 'super_admin',
],`

const codeActivityLog = `'activity_log' => [
    'enabled' => true,
    'model' => \\Rhaima\\VoltPanel\\Models\\Activity::class,
    'table_name' => 'activity_log',
    'log_name' => 'voltpanel',
    'clean_old_logs_after_days' => 90,
],`

const codeImportExport = `'import_export' => [
    'enabled' => true,
    'chunk_size' => 1000,      // Records per chunk
    'queue_exports' => false,  // Queue large exports
    'queue_imports' => false,  // Queue large imports
],`

const codeMultiTenancy = `'multi_tenancy' => [
    'enabled' => true,
    'tenants_table' => 'tenants',
    'tenant_user_table' => 'tenant_user',
    'identify_by_subdomain' => false,
    'identify_by_domain' => false,
    'tenant_column' => 'tenant_id',
],`

const codeMedia = `'media' => [
    'enabled' => true,
    'table_name' => 'media',
    'disk' => 'public',
    'path' => 'media',
],`

const codeSettings = `'settings' => [
    'enabled' => true,
    'model' => \\Rhaima\\VoltPanel\\Models\\SystemSetting::class,
    'table_name' => 'settings',
    'cache_enabled' => true,
    'cache_ttl' => 3600, // 1 hour
],`

const codeFullConfig = `<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Admin Path
    |--------------------------------------------------------------------------
    */
    'path' => env('VOLTPANEL_PATH', 'admin'),

    /*
    |--------------------------------------------------------------------------
    | Middleware
    |--------------------------------------------------------------------------
    */
    'middleware' => ['web', 'auth'],

    /*
    |--------------------------------------------------------------------------
    | Auth Guard
    |--------------------------------------------------------------------------
    */
    'auth' => [
        'guard' => env('VOLTPANEL_AUTH_GUARD', 'web'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Branding
    |--------------------------------------------------------------------------
    */
    'branding' => [
        'name' => env('APP_NAME', 'VoltPanel'),
        'logo' => '/logo.png',
        'favicon' => '/favicon.ico',
    ],

    /*
    |--------------------------------------------------------------------------
    | Theme
    |--------------------------------------------------------------------------
    */
    'theme' => [
        'primary_color' => '#6366f1',
        'dark_mode' => true,
    ],

    /*
    |--------------------------------------------------------------------------
    | Navigation
    |--------------------------------------------------------------------------
    */
    'navigation' => [
        'grouped' => true,
        'collapsible' => true,
    ],

    /*
    |--------------------------------------------------------------------------
    | Global Search
    |--------------------------------------------------------------------------
    */
    'global_search' => [
        'enabled' => true,
        'keybinding' => ['ctrl', 'k'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Authorization
    |--------------------------------------------------------------------------
    */
    'authorization' => [
        'enabled' => true,
        'role_model' => \\Rhaima\\VoltPanel\\Models\\Role::class,
        'role_user_table' => 'role_user',
        'super_admin_role' => 'super_admin',
    ],

    /*
    |--------------------------------------------------------------------------
    | Activity Log
    |--------------------------------------------------------------------------
    */
    'activity_log' => [
        'enabled' => true,
        'model' => \\Rhaima\\VoltPanel\\Models\\Activity::class,
        'table_name' => 'activity_log',
        'log_name' => 'voltpanel',
        'clean_old_logs_after_days' => 90,
    ],

    /*
    |--------------------------------------------------------------------------
    | Import & Export
    |--------------------------------------------------------------------------
    */
    'import_export' => [
        'enabled' => true,
        'chunk_size' => 1000,
        'queue_exports' => false,
        'queue_imports' => false,
    ],

    /*
    |--------------------------------------------------------------------------
    | Settings
    |--------------------------------------------------------------------------
    */
    'settings' => [
        'enabled' => true,
        'model' => \\Rhaima\\VoltPanel\\Models\\SystemSetting::class,
        'table_name' => 'settings',
        'cache_enabled' => true,
        'cache_ttl' => 3600,
    ],

    /*
    |--------------------------------------------------------------------------
    | Multi-Tenancy
    |--------------------------------------------------------------------------
    */
    'multi_tenancy' => [
        'enabled' => true,
        'tenants_table' => 'tenants',
        'tenant_user_table' => 'tenant_user',
        'identify_by_subdomain' => false,
        'identify_by_domain' => false,
        'tenant_column' => 'tenant_id',
    ],

    /*
    |--------------------------------------------------------------------------
    | Media Library
    |--------------------------------------------------------------------------
    */
    'media' => [
        'enabled' => true,
        'table_name' => 'media',
        'disk' => 'public',
        'path' => 'media',
    ],

    /*
    |--------------------------------------------------------------------------
    | Plugins
    |--------------------------------------------------------------------------
    */
    'plugins' => [
        'enabled' => true,
        'path' => base_path('voltpanel-plugins'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Comments
    |--------------------------------------------------------------------------
    */
    'comments' => [
        'enabled' => true,
        'table_name' => 'comments',
        'mentions_enabled' => true,
    ],
];`

const codeEnvVars = `VOLTPANEL_PATH=admin`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('configuration.title') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('configuration.subtitle') }}
    </p>

    <h2 id="config-file">{{ t('configuration.configFile') }}</h2>

    <p>
      {{ t('configuration.configFileText') }} <code>config/voltpanel.php</code>.
      {{ t('configuration.configFileDesc') }}
    </p>

    <h2 id="path">{{ t('configuration.adminPath') }}</h2>

    <p>{{ t('configuration.adminPathText') }}</p>

    <CodeBlock
      language="php"
      :code="codePath"
    />

    <p>{{ t('configuration.adminPathDesc') }} <code>https://yourapp.com/admin</code>.</p>

    <h2 id="middleware">{{ t('configuration.middleware') }}</h2>

    <p>{{ t('configuration.middlewareText') }}</p>

    <CodeBlock
      language="php"
      :code="codeMiddleware"
    />

    <p>{{ t('configuration.middlewareDesc') }}</p>

    <h2 id="branding">{{ t('configuration.branding') }}</h2>

    <p>{{ t('configuration.brandingText') }}</p>

    <CodeBlock
      language="php"
      :code="codeBranding"
    />

    <table>
      <thead>
        <tr>
          <th>{{ t('configuration.option') }}</th>
          <th>{{ t('configuration.type') }}</th>
          <th>{{ t('configuration.description') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>name</code></td>
          <td>string</td>
          <td>{{ t('configuration.brandingName') }}</td>
        </tr>
        <tr>
          <td><code>logo</code></td>
          <td>string|null</td>
          <td>{{ t('configuration.brandingLogo') }}</td>
        </tr>
        <tr>
          <td><code>favicon</code></td>
          <td>string|null</td>
          <td>{{ t('configuration.brandingFavicon') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="theme">{{ t('configuration.theme') }}</h2>

    <p>{{ t('configuration.themeText') }}</p>

    <CodeBlock
      language="php"
      :code="codeTheme"
    />

    <Callout type="info">
      {{ t('configuration.themeCallout') }}
    </Callout>

    <h2 id="navigation">{{ t('configuration.navigation') }}</h2>

    <p>{{ t('configuration.navigationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeNavigation"
    />

    <h2 id="global-search">{{ t('configuration.globalSearch') }}</h2>

    <p>{{ t('configuration.globalSearchText') }}</p>

    <CodeBlock
      language="php"
      :code="codeGlobalSearch"
    />

    <p>{{ t('configuration.globalSearchDesc') }}</p>

    <h2 id="authorization">{{ t('configuration.authorization') }}</h2>

    <p>{{ t('configuration.authorizationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeAuthorization"
    />

    <table>
      <thead>
        <tr>
          <th>{{ t('configuration.option') }}</th>
          <th>{{ t('configuration.description') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>enabled</code></td>
          <td>{{ t('configuration.authEnabled') }}</td>
        </tr>
        <tr>
          <td><code>role_model</code></td>
          <td>{{ t('configuration.authRoleModel') }}</td>
        </tr>
        <tr>
          <td><code>role_user_table</code></td>
          <td>{{ t('configuration.authRoleUserTable') }}</td>
        </tr>
        <tr>
          <td><code>super_admin_role</code></td>
          <td>{{ t('configuration.authSuperAdmin') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="activity-log">{{ t('configuration.activityLog') }}</h2>

    <p>{{ t('configuration.activityLogText') }}</p>

    <CodeBlock
      language="php"
      :code="codeActivityLog"
    />

    <p>{{ t('configuration.activityLogDesc') }}</p>

    <h2 id="import-export">{{ t('configuration.importExport') }}</h2>

    <p>{{ t('configuration.importExportText') }}</p>

    <CodeBlock
      language="php"
      :code="codeImportExport"
    />

    <Callout type="warning">
      {{ t('configuration.importExportCallout') }}
    </Callout>

    <h2 id="multi-tenancy">{{ t('configuration.multiTenancy') }}</h2>

    <p>{{ t('configuration.multiTenancyText') }}</p>

    <CodeBlock
      language="php"
      :code="codeMultiTenancy"
    />

    <p>{{ t('configuration.multiTenancyDesc') }}</p>

    <h2 id="media">{{ t('configuration.mediaLibrary') }}</h2>

    <p>{{ t('configuration.mediaLibraryText') }}</p>

    <CodeBlock
      language="php"
      :code="codeMedia"
    />

    <h2 id="settings">{{ t('configuration.settings') }}</h2>

    <p>{{ t('configuration.settingsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeSettings"
    />

    <h2 id="full-config">{{ t('configuration.fullConfig') }}</h2>

    <p>{{ t('configuration.fullConfigText') }}</p>

    <CodeBlock
      language="php"
      filename="config/voltpanel.php"
      :code="codeFullConfig"
    />

    <h2 id="environment">{{ t('configuration.environment') }}</h2>

    <p>{{ t('configuration.environmentText') }}</p>

    <CodeBlock
      language="bash"
      filename=".env"
      :code="codeEnvVars"
    />
  </div>
</template>
