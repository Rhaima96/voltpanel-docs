<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicUsage = `use Rhaima\\VoltPanel\\Facades\\Settings;

// Get a setting
$siteName = Settings::get('site_name', 'My Website');

// Set a setting
Settings::set('site_name', 'New Website Name');

// Get all registered settings
$allSettings = Settings::all();

// Get settings grouped by their group name
$grouped = Settings::allByGroup();

// Delete a setting
Settings::forget('old_setting');`

const codeSettingObject = `use Rhaima\\VoltPanel\\Settings\\Setting;

// Settings are defined using the Setting builder
$setting = Setting::make('site_name')
    ->label('Site Name')
    ->description('The name of your website')
    ->type('text')
    ->default('My Application')
    ->group('general');

// Register it with the manager
Settings::register($setting);

// Then get/set via the facade
Settings::get('site_name');
Settings::set('site_name', 'New Name');`

const codeSettingsPage = `<?php

namespace App\\VoltPanel\\Pages;

use Rhaima\\VoltPanel\\Pages\\SettingsPage;
use Rhaima\\VoltPanel\\Settings\\Setting;

class GeneralSettings extends SettingsPage
{
    protected static ?string $navigationLabel = 'General';
    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';
    protected static ?string $navigationGroup = 'Settings';
    protected static ?int $navigationSort = 99;
    protected static ?string $navigationDescription = 'Configure general settings';

    public static function settings(): array
    {
        return [
            Setting::make('site_name')
                ->label('Site Name')
                ->description('The name of your website')
                ->type('text')
                ->default('My Application')
                ->group('general'),

            Setting::make('site_description')
                ->label('Site Description')
                ->description('A brief description of your site')
                ->type('textarea')
                ->group('general'),

            Setting::make('maintenance_mode')
                ->label('Maintenance Mode')
                ->description('Enable to show maintenance page to visitors')
                ->type('toggle')
                ->default(false)
                ->group('general'),

            Setting::make('mail_from_address')
                ->label('From Address')
                ->description('Default email from address')
                ->type('email')
                ->group('mail'),

            Setting::make('mail_from_name')
                ->label('From Name')
                ->type('text')
                ->group('mail'),

            Setting::make('social_twitter')
                ->label('Twitter URL')
                ->type('url')
                ->group('social'),

            Setting::make('social_facebook')
                ->label('Facebook URL')
                ->type('url')
                ->group('social'),
        ];
    }

    public static function canAccess(): bool
    {
        return auth()->user()->hasRole('admin');
    }
}`

const codeSettingTypes = `// Available setting types (mapped to form components automatically)
Setting::make('name')->type('text');       // TextInput
Setting::make('bio')->type('textarea');    // Textarea
Setting::make('email')->type('email');     // TextInput (email)
Setting::make('site')->type('url');        // TextInput (url)
Setting::make('phone')->type('tel');       // TextInput (tel)
Setting::make('enabled')->type('toggle');  // Toggle
Setting::make('enabled')->type('boolean'); // Toggle
Setting::make('role')->type('select');     // Select
Setting::make('color')->type('color');     // ColorPicker
Setting::make('start')->type('date');      // DatePicker
Setting::make('at')->type('datetime');     // DatePicker
Setting::make('agree')->type('checkbox');  // Checkbox
Setting::make('plan')->type('radio');      // Radio
Setting::make('doc')->type('file');        // FileUpload
Setting::make('body')->type('rich');       // RichEditor`

const codeValues = `// Strings
Settings::set('site_name', 'My App');

// Numbers
Settings::set('items_per_page', 25);

// Booleans
Settings::set('maintenance_mode', true);

// Arrays (stored as JSON)
Settings::set('allowed_countries', ['US', 'CA', 'UK']);

// Objects/Complex data (stored as JSON)
Settings::set('mail_config', [
    'driver' => 'smtp',
    'host' => 'smtp.example.com',
    'port' => 587,
]);`

const codeAdvancedSetting = `// Encrypted setting (sensitive values like API keys)
Setting::make('api_secret')
    ->label('API Secret Key')
    ->type('text')
    ->encrypted()
    ->group('integrations');

// Non-cached setting (always read from database)
Setting::make('dynamic_value')
    ->label('Dynamic Value')
    ->cached(false);

// Custom cache TTL
Setting::make('stats_data')
    ->label('Stats Data')
    ->cacheTtl(300); // 5 minutes`

const codeConfig = `'settings' => [
    'enabled' => true,
    'model' => \\Rhaima\\VoltPanel\\Models\\SystemSetting::class,
    'table_name' => 'settings',
    'cache_enabled' => true,
    'cache_ttl' => 3600, // 1 hour
],`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.settingsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.settingsSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('advanced.settingsIntroHeading') }}</h2>

    <p>{{ t('advanced.settingsIntroText') }}</p>

    <h2 id="basic-usage">{{ t('advanced.settingsBasicUsageHeading') }}</h2>

    <CodeBlock language="php" :code="codeBasicUsage" />

    <h2 id="setting-object">{{ t('advanced.settingsTypesHeading') }}</h2>

    <p>{{ t('advanced.settingsTypesText') }}</p>

    <CodeBlock language="php" :code="codeSettingObject" />

    <h2 id="settings-page">{{ t('advanced.settingsPageHeading') }}</h2>

    <p>{{ t('advanced.settingsPageText') }}</p>

    <CodeBlock language="php" filename="app/VoltPanel/Pages/GeneralSettings.php" :code="codeSettingsPage" />

    <h2 id="setting-types">{{ t('advanced.settingsDefaultValuesHeading') }}</h2>

    <CodeBlock language="php" :code="codeSettingTypes" />

    <h2 id="values">{{ t('advanced.settingsCachingHeading') }}</h2>

    <p>{{ t('advanced.settingsCachingText') }}</p>

    <CodeBlock language="php" :code="codeValues" />

    <h2 id="advanced">{{ t('advanced.settingsHelperHeading') }}</h2>

    <CodeBlock language="php" :code="codeAdvancedSetting" />

    <h2 id="configuration">{{ t('advanced.settingsConfigHeading') }}</h2>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeConfig" />
  </div>
</template>
