<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeComposerRequire = `composer require rhaima/voltpanel`

const codeInstallCommand = `php artisan voltpanel:install`

const codeMigrate = `php artisan migrate`

const codeNpmInstall = `npm install`

const codeNpmDev = `npm run dev`

const codeNpmBuild = `npm run build`

const codePublishConfig = `php artisan vendor:publish --tag=voltpanel-config`

const codePublishMigrations = `php artisan vendor:publish --tag=voltpanel-migrations`

const codePublishComponents = `php artisan vendor:publish --tag=voltpanel-components`

const codePublishCss = `# CSS is published automatically by voltpanel:install
# It detects your Tailwind version (v3 or v4) and publishes the correct file
php artisan voltpanel:install`

const codeUserModel = `<?php

namespace App\\Models;

use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Rhaima\\VoltPanel\\Authorization\\Traits\\HasRoles;

class User extends Authenticatable
{
    use HasRoles;

    // ...
}`

const codeCreatePanel = `php artisan voltpanel:panel Admin`

const codePanelClass = `<?php

namespace App\\Panels;

use Rhaima\\VoltPanel\\Panels\\Panel;
use Rhaima\\VoltPanel\\Theming\\Theme;

class AdminPanel extends Panel
{
    public function __construct()
    {
        parent::__construct('admin');

        $this->path('admin')
            ->brandName('My Admin Panel')
            ->brandLogo('/images/logo.png')
            ->primaryColor('#6366f1')
            ->darkMode(true)
            ->middleware(['web', 'auth'])
            ->theme(
                Theme::make('custom')
                    ->primaryColor('#6366f1')
                    ->primaryForeground('#ffffff')
            )
            ->resources([
                // \\App\\VoltPanel\\Resources\\UserResource::class,
            ])
            ->pages([
                // Add your pages here
            ])
            ->widgets([
                // \\App\\VoltPanel\\Widgets\\StatsWidget::class,
            ]);
    }
}`

const codeRegisterPanel = `<?php

namespace App\\Providers;

use App\\Panels\\AdminPanel;
use Illuminate\\Support\\ServiceProvider;
use Rhaima\\VoltPanel\\Facades\\VoltPanel;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        VoltPanel::register(new AdminPanel());
    }
}`

const codeServe = `php artisan serve`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('installation.title') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('installation.subtitle') }}
    </p>

    <h2 id="requirements">{{ t('installation.requirements') }}</h2>

    <p>{{ t('installation.requirementsText') }}</p>

    <ul>
      <li><strong>{{ t('installation.php') }}</strong> {{ t('installation.phpVersion') }}</li>
      <li><strong>{{ t('installation.laravel') }}</strong> {{ t('installation.laravelVersion') }}</li>
      <li><strong>{{ t('installation.nodejs') }}</strong> {{ t('installation.nodejsVersion') }}</li>
      <li><strong>{{ t('installation.composer') }}</strong> {{ t('installation.composerVersion') }}</li>
      <li><strong>{{ t('installation.database') }}</strong> {{ t('installation.databaseVersion') }}</li>
    </ul>

    <h2 id="installation">{{ t('installation.installationSteps') }}</h2>

    <h3 id="step-1">{{ t('installation.step1Title') }}</h3>

    <p>{{ t('installation.step1Text') }}</p>

    <CodeBlock
      language="bash"
      :code="codeComposerRequire"
    />

    <h3 id="step-2">{{ t('installation.step2Title') }}</h3>

    <p>{{ t('installation.step2Text') }}</p>

    <CodeBlock
      language="bash"
      :code="codeInstallCommand"
    />

    <p>{{ t('installation.thisCommandWill') }}</p>
    <ul>
      <li>{{ t('installation.step2List1') }}</li>
      <li>{{ t('installation.step2List2') }}</li>
      <li>{{ t('installation.step2List3') }}</li>
      <li>{{ t('installation.step2List4') }}</li>
    </ul>

    <h3 id="step-3">{{ t('installation.step3Title') }}</h3>

    <p>{{ t('installation.step3Text') }}</p>

    <CodeBlock
      language="bash"
      :code="codeMigrate"
    />

    <Callout type="info" :title="t('nav.installation')">
      {{ t('installation.migrationsCallout') }}
    </Callout>

    <h3 id="step-4">{{ t('installation.step4Title') }}</h3>

    <p>{{ t('installation.step4Text') }}</p>

    <CodeBlock
      language="bash"
      :code="codeNpmInstall"
    />

    <h3 id="step-5">{{ t('installation.step5Title') }}</h3>

    <p>{{ t('installation.step5Text') }}</p>

    <CodeBlock
      language="bash"
      :code="codeNpmDev"
    />

    <p>{{ t('installation.forProduction') }}</p>

    <CodeBlock
      language="bash"
      :code="codeNpmBuild"
    />

    <h2 id="manual-installation">{{ t('installation.manualInstallation') }}</h2>

    <p>{{ t('installation.manualInstallationText') }}</p>

    <h3 id="publish-config">{{ t('installation.publishConfig') }}</h3>

    <CodeBlock
      language="bash"
      :code="codePublishConfig"
    />

    <h3 id="publish-migrations">{{ t('installation.publishMigrations') }}</h3>

    <CodeBlock
      language="bash"
      :code="codePublishMigrations"
    />

    <h3 id="publish-components">{{ t('installation.publishComponents') }}</h3>

    <CodeBlock
      language="bash"
      :code="codePublishComponents"
    />

    <h3 id="publish-css">{{ t('installation.publishCss') }}</h3>

    <CodeBlock
      language="bash"
      :code="codePublishCss"
    />

    <h2 id="user-model">{{ t('installation.configureUserModel') }}</h2>

    <p>{{ t('installation.userModelText') }}</p>

    <CodeBlock
      language="php"
      filename="app/Models/User.php"
      :code="codeUserModel"
    />

    <h2 id="create-panel">{{ t('installation.createFirstPanel') }}</h2>

    <p>{{ t('installation.createPanelText') }}</p>

    <CodeBlock
      language="bash"
      :code="codeCreatePanel"
    />

    <p>{{ t('installation.panelClassText') }} <code>app/Panels/AdminPanel.php</code>:</p>

    <CodeBlock
      language="php"
      filename="app/Panels/AdminPanel.php"
      :code="codePanelClass"
    />

    <h2 id="register-panel">{{ t('installation.registerPanel') }}</h2>

    <p>{{ t('installation.registerPanelText') }}</p>

    <CodeBlock
      language="php"
      filename="app/Providers/AppServiceProvider.php"
      :code="codeRegisterPanel"
    />

    <h2 id="access-panel">{{ t('installation.accessPanel') }}</h2>

    <p>{{ t('installation.accessPanelText') }}</p>

    <CodeBlock
      language="bash"
      :code="codeServe"
    />

    <p>{{ t('installation.openInBrowser') }} <a href="http://localhost:8000/admin" target="_blank">http://localhost:8000/admin</a> {{ t('installation.inYourBrowser') }}</p>

    <Callout type="success" :title="t('installation.youAreReady')">
      {{ t('installation.readyCallout') }}
      <router-link to="/docs/introduction/configuration">{{ t('installation.configurationGuide') }}</router-link>
      {{ t('installation.guideText') }}
      <router-link to="/docs/resources/overview">{{ t('installation.resources') }}</router-link>
      {{ t('installation.toStartBuilding') }}
    </Callout>

    <h2 id="troubleshooting">{{ t('installation.troubleshooting') }}</h2>

    <h3 id="assets-not-loading">{{ t('installation.assetsNotLoading') }}</h3>

    <p>{{ t('installation.assetsNotLoadingText') }}</p>

    <ol>
      <li>{{ t('installation.assetsCheck1') }}</li>
      <li>{{ t('installation.assetsCheck2') }}</li>
      <li>{{ t('installation.assetsCheck3') }}</li>
    </ol>

    <h3 id="migration-errors">{{ t('installation.migrationErrors') }}</h3>

    <p>{{ t('installation.migrationErrorsText') }}</p>

    <h3 id="permission-denied">{{ t('installation.permissionDenied') }}</h3>

    <p>
      {{ t('installation.permissionDeniedText') }}
      <router-link to="/docs/authorization/roles">{{ t('installation.rolesDocumentation') }}</router-link>
      {{ t('installation.documentation') }}
    </p>
  </div>
</template>
