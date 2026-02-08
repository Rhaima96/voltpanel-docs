<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeCreatingPlugin = `<?php

namespace App\\VoltPanel\\Plugins;

use Rhaima\\VoltPanel\\Plugins\\Plugin;

class BlogPlugin extends Plugin
{
    public function getName(): string
    {
        return 'blog';
    }

    public function getVersion(): string
    {
        return '1.0.0';
    }

    public function getDescription(): string
    {
        return 'A blog management plugin for VoltPanel';
    }

    public function register(): void
    {
        // Called during registration phase
        // Register bindings, services, etc.
    }

    public function boot(): void
    {
        // Called after all plugins are registered
        // Initialize plugin features, routes, etc.
    }
}`

const codeRegistering = `<?php

use App\\VoltPanel\\Plugins\\BlogPlugin;
use App\\VoltPanel\\Plugins\\EcommercePlugin;
use Rhaima\\VoltPanel\\Plugins\\PluginManager;

// Register plugins in your AppServiceProvider
$manager = app(PluginManager::class);
$manager->register(new BlogPlugin());
$manager->register(new EcommercePlugin());`

const codeConfiguration = `class BlogPlugin extends Plugin
{
    protected bool $enableComments = true;
    protected bool $enableTags = true;

    public function getName(): string
    {
        return 'blog';
    }

    public function getVersion(): string
    {
        return '1.0.0';
    }

    public function getDescription(): string
    {
        return 'Blog management plugin';
    }

    public function enableComments(bool $enable = true): static
    {
        $this->enableComments = $enable;
        return $this;
    }

    public function enableTags(bool $enable = true): static
    {
        $this->enableTags = $enable;
        return $this;
    }

    public function register(): void
    {
        // Use configuration flags in your register/boot methods
        if ($this->enableComments) {
            // Register comment-related services
        }
    }
}`

const codeConfigUsage = `use App\\VoltPanel\\Plugins\\BlogPlugin;
use Rhaima\\VoltPanel\\Plugins\\PluginManager;

// Register with configuration
$plugin = new BlogPlugin();
$plugin->enableComments(true)->enableTags(false);

app(PluginManager::class)->register($plugin);`

const codeLifecycle = `class MyPlugin extends Plugin
{
    public function getName(): string
    {
        return 'my-plugin';
    }

    public function getVersion(): string
    {
        return '1.0.0';
    }

    public function getDescription(): string
    {
        return 'My custom plugin';
    }

    /**
     * Called when the plugin is registered.
     * Use this to bind services into the container.
     */
    public function register(): void
    {
        app()->singleton('my-plugin-service', function () {
            return new MyPluginService();
        });
    }

    /**
     * Called after all plugins are registered.
     * Use this for initialization that depends on other services.
     */
    public function boot(): void
    {
        // Initialize plugin features
    }
}`

const codeEnableDisable = `use Rhaima\\VoltPanel\\Plugins\\PluginManager;

$manager = app(PluginManager::class);
$plugin = $manager->getPlugin('blog');

// Check if plugin is enabled
if ($plugin?->isEnabled()) {
    // Plugin is active
}

// Disable a plugin (prevents boot() from running)
$plugin->disable();

// Re-enable a plugin
$plugin->enable();`

const codeDiscovery = `// VoltPanel can auto-discover plugins from a directory.
// Each subdirectory should contain a Plugin.php file.
//
// Default path: base_path('voltpanel-plugins')
//
// Directory structure:
// voltpanel-plugins/
//   blog/
//     Plugin.php    <-- Must contain a class extending Plugin
//   analytics/
//     Plugin.php

// Discovery is handled by PluginManager
$manager = app(PluginManager::class);
$manager->discoverPlugins();`

const codeManager = `use Rhaima\\VoltPanel\\Plugins\\PluginManager;

$manager = app(PluginManager::class);

// Get all registered plugins
$plugins = $manager->getPlugins();

// Get a specific plugin by name
$blogPlugin = $manager->getPlugin('blog');

// Check if plugin exists and is enabled
if ($blogPlugin?->isEnabled()) {
    // ...
}

// Auto-discover plugins from the plugins directory
$manager->discoverPlugins();

// Boot all enabled plugins
$manager->boot();`

const codeComplete = `<?php

namespace Acme\\BlogPlugin;

use Rhaima\\VoltPanel\\Plugins\\Plugin;

class BlogPlugin extends Plugin
{
    protected bool $enableCategories = true;
    protected bool $enableAuthors = true;

    public function getName(): string
    {
        return 'blog';
    }

    public function getVersion(): string
    {
        return '1.0.0';
    }

    public function getDescription(): string
    {
        return 'A complete blog management system for VoltPanel';
    }

    public function enableCategories(bool $enable = true): static
    {
        $this->enableCategories = $enable;
        return $this;
    }

    public function enableAuthors(bool $enable = true): static
    {
        $this->enableAuthors = $enable;
        return $this;
    }

    public function register(): void
    {
        app()->singleton('blog-plugin', fn () => $this);
    }

    public function boot(): void
    {
        // Register routes
        \\Illuminate\\Support\\Facades\\Route::middleware(['web', 'auth'])
            ->prefix('admin/blog')
            ->group(__DIR__ . '/../routes/web.php');
    }
}`

const codeConfig = `'plugins' => [
    'enabled' => true,
    'path' => base_path('voltpanel-plugins'),
],`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.pluginsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.pluginsSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('advanced.pluginsIntroHeading') }}</h2>

    <p>{{ t('advanced.pluginsIntroText') }}</p>

    <h2 id="creating-plugins">{{ t('advanced.pluginsCreatingHeading') }}</h2>

    <CodeBlock language="php" filename="app/VoltPanel/Plugins/BlogPlugin.php" :code="codeCreatingPlugin" />

    <h2 id="registering-plugins">{{ t('advanced.pluginsRegisteringHeading') }}</h2>

    <CodeBlock language="php" filename="app/Providers/AppServiceProvider.php" :code="codeRegistering" />

    <h2 id="plugin-configuration">{{ t('advanced.pluginsConfigurationHeading') }}</h2>

    <CodeBlock language="php" :code="codeConfiguration" />

    <p>{{ t('advanced.pluginsConfigUsageText') }}</p>

    <CodeBlock language="php" :code="codeConfigUsage" />

    <h2 id="plugin-lifecycle">{{ t('advanced.pluginsLifecycleHeading') }}</h2>

    <CodeBlock language="php" :code="codeLifecycle" />

    <h2 id="enable-disable">{{ t('advanced.pluginsEnableDisableHeading') }}</h2>

    <CodeBlock language="php" :code="codeEnableDisable" />

    <h2 id="plugin-discovery">{{ t('advanced.pluginsDiscoveryHeading') }}</h2>

    <CodeBlock language="php" :code="codeDiscovery" />

    <h2 id="plugin-manager">{{ t('advanced.pluginsManagerHeading') }}</h2>

    <CodeBlock language="php" :code="codeManager" />

    <h2 id="complete-example">{{ t('advanced.pluginsCompleteExampleHeading') }}</h2>

    <CodeBlock language="php" filename="packages/blog-plugin/src/BlogPlugin.php" :code="codeComplete" />

    <h2 id="configuration">{{ t('advanced.pluginsConfigHeading') }}</h2>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeConfig" />

    <Callout type="info">
      {{ t('advanced.pluginsCallout') }}
    </Callout>
  </div>
</template>
