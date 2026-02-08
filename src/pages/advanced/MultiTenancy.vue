<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeEnabling = `'multi_tenancy' => [
    'enabled' => true,
    'tenants_table' => 'tenants',
    'tenant_user_table' => 'tenant_user',
    'identify_by_subdomain' => false,
    'identify_by_domain' => false,
    'tenant_column' => 'tenant_id',
],`

const codeTenantModel = `use Rhaima\\VoltPanel\\Models\\Tenant;

// Create a tenant
$tenant = Tenant::create([
    'name' => 'Acme Corporation',
    'domain' => 'acme.yourapp.com',      // For domain identification
    'subdomain' => 'acme',               // For subdomain identification
    'settings' => [                       // JSON settings per tenant
        'timezone' => 'America/New_York',
        'locale' => 'en',
    ],
    'is_active' => true,
]);

// Associate users with tenants
$tenant->users()->attach($user);

// Manage tenant settings
$tenant->getSetting('timezone');                  // 'America/New_York'
$tenant->setSetting('timezone', 'Europe/London'); // Updates setting

// Activate / deactivate
$tenant->deactivate();
$tenant->activate();

// Query active tenants
$activeTenants = Tenant::active()->get();`

const codeCustomTenant = `<?php

namespace App\\Models;

use Rhaima\\VoltPanel\\Models\\Tenant as BaseTenant;

class Tenant extends BaseTenant
{
    protected $fillable = [
        'name',
        'domain',
        'subdomain',
        'settings',
        'is_active',
        'plan',           // Custom field
        'trial_ends_at',  // Custom field
    ];

    protected $casts = [
        'settings' => 'array',
        'is_active' => 'boolean',
        'trial_ends_at' => 'datetime',
    ];

    public function isOnTrial(): bool
    {
        return $this->trial_ends_at?->isFuture() ?? false;
    }

    public function hasFeature(string $feature): bool
    {
        return in_array($feature, $this->settings['features'] ?? []);
    }
}`

const codeScopingModels = `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\Tenancy\\Traits\\BelongsToTenant;

class Post extends Model
{
    use BelongsToTenant;

    protected $fillable = ['title', 'content', 'tenant_id'];
}`

const codeMigrations = `Schema::table('posts', function (Blueprint $table) {
    $table->foreignId('tenant_id')
        ->after('id')
        ->constrained()
        ->cascadeOnDelete();

    $table->index('tenant_id');
});`

const codeUserTenants = `<?php

namespace App\\Models;

use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Rhaima\\VoltPanel\\Traits\\HasTenants;

class User extends Authenticatable
{
    use HasTenants;

    // The HasTenants trait provides:
    // - tenants()            — BelongsToMany relationship with role pivot
    // - addToTenant($tenant, $role)    — Add user to a tenant
    // - removeFromTenant($tenant)      — Remove user from a tenant
    // - belongsToTenant($tenant)       — Check if user belongs to a tenant

    // You can add a helper method for the current tenant:
    public function currentTenant()
    {
        return app('voltpanel.tenancy')->getCurrentTenant();
    }
}`

const codeTenantSwitching = `// The TenantManager is registered as a singleton: app('voltpanel.tenancy')
$tenancy = app('voltpanel.tenancy');

// Get current tenant
$tenant = $tenancy->getCurrentTenant();

// Get current tenant ID
$tenantId = $tenancy->getCurrentTenantId();

// Check if a tenant is active
$tenancy->isTenantActive(); // true/false

// Switch tenant (validates user access automatically)
$tenancy->switchTenant($tenant->id); // returns bool

// Set tenant directly
$tenancy->setCurrentTenant($tenant);

// Check if user has access to a tenant
if ($tenancy->userHasAccessToTenant(auth()->id(), $tenant->id)) {
    $tenancy->setCurrentTenant($tenant);
}

// Get all tenants for the current user
$tenants = $tenancy->getUserTenants();

// Forget current tenant
$tenancy->forgetCurrentTenant();`

const codeSubdomain = `'multi_tenancy' => [
    'enabled' => true,
    'identify_by_subdomain' => true,
],

// URLs: acme.yourapp.com, startup.yourapp.com`

const codeDomain = `'multi_tenancy' => [
    'enabled' => true,
    'identify_by_domain' => true,
],

// URLs: admin.acme.com, dashboard.startup.io`

const codeMiddleware = `// The SetTenantFromRequest middleware identifies tenants automatically:
// 1. By subdomain (if identify_by_subdomain is enabled)
// 2. By domain (if identify_by_domain is enabled)
// 3. From cache (manual switching via TenantManager)
// 4. Auto-selects first available tenant for authenticated users

// For custom routes, use the middleware class directly:
use Rhaima\\VoltPanel\\Tenancy\\Middleware\\SetTenantFromRequest;

Route::middleware(['web', 'auth', SetTenantFromRequest::class])->group(function () {
    // These routes are tenant-scoped
});`

const codeBypassing = `// Query all tenants (admin functionality)
Post::allTenants()->get();

// Or use withoutGlobalScope directly
Post::query()
    ->withoutGlobalScope('tenant')
    ->where('featured', true)
    ->get();

// Query a specific tenant's data
Post::forTenant($tenantId)->get();
Post::forTenant($tenant)->get(); // Also accepts a Tenant model`

const codeConfig = `'multi_tenancy' => [
    'enabled' => true,
    'tenants_table' => 'tenants',
    'tenant_user_table' => 'tenant_user',
    'identify_by_subdomain' => false,  // Enable for subdomain-based identification
    'identify_by_domain' => false,     // Enable for domain-based identification
    'tenant_column' => 'tenant_id',    // Column name on tenant-scoped models
],`

const codeProjectModel = `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\Tenancy\\Traits\\BelongsToTenant;
use Rhaima\\VoltPanel\\ActivityLog\\Traits\\LogsActivity;

class Project extends Model
{
    use BelongsToTenant, LogsActivity;

    protected $fillable = [
        'name',
        'description',
        'status',
        'tenant_id',
    ];

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }
}`

const codeProjectResource = `<?php

namespace App\\VoltPanel\\Resources;

use App\\Models\\Project;
use Rhaima\\VoltPanel\\Resources\\Resource;

class ProjectResource extends Resource
{
    protected static ?string $model = Project::class;

    // No need to filter by tenant - it's automatic!
    // The BelongsToTenant trait handles query scoping
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.multiTenancyTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.multiTenancySubtitle') }}
    </p>

    <h2 id="introduction">{{ t('advanced.multiTenancyIntroHeading') }}</h2>

    <p>
      {{ t('advanced.multiTenancyIntroText') }}
    </p>

    <h2 id="enabling">{{ t('advanced.multiTenancyEnablingHeading') }}</h2>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeEnabling" />

    <h2 id="tenant-model">{{ t('advanced.multiTenancyTenantModelHeading') }}</h2>

    <p>{{ t('advanced.multiTenancyTenantModelText') }}</p>

    <CodeBlock language="php" :code="codeTenantModel" />

    <h3 id="custom-tenant">{{ t('advanced.multiTenancyCustomTenantHeading') }}</h3>

    <CodeBlock language="php" filename="app/Models/Tenant.php" :code="codeCustomTenant" />

    <h2 id="scoping-models">{{ t('advanced.multiTenancyScopingModelsHeading') }}</h2>

    <p>{{ t('advanced.multiTenancyScopingModelsText', { code: 'BelongsToTenant' }) }}</p>

    <CodeBlock language="php" filename="app/Models/Post.php" :code="codeScopingModels" />

    <p>{{ t('advanced.multiTenancyScopingModelsAutoText') }}</p>
    <ul>
      <li>{{ t('advanced.multiTenancyScopingModelsAutoItem1') }}</li>
      <li>{{ t('advanced.multiTenancyScopingModelsAutoItem2', { code: 'tenant_id' }) }}</li>
      <li>{{ t('advanced.multiTenancyScopingModelsAutoItem3', { code: 'tenant()' }) }}</li>
    </ul>

    <h2 id="migrations">{{ t('advanced.multiTenancyMigrationsHeading') }}</h2>

    <p>{{ t('advanced.multiTenancyMigrationsText', { code: 'tenant_id' }) }}</p>

    <CodeBlock language="php" :code="codeMigrations" />

    <h2 id="user-tenants">{{ t('advanced.multiTenancyUserTenantsHeading') }}</h2>

    <p>{{ t('advanced.multiTenancyUserTenantsText') }}</p>

    <CodeBlock language="php" filename="app/Models/User.php" :code="codeUserTenants" />

    <h2 id="tenant-switching">{{ t('advanced.multiTenancyTenantSwitchingHeading') }}</h2>

    <p>{{ t('advanced.multiTenancyTenantSwitchingText') }}</p>

    <CodeBlock language="php" :code="codeTenantSwitching" />

    <h2 id="identification">{{ t('advanced.multiTenancyIdentificationHeading') }}</h2>

    <h3 id="subdomain">{{ t('advanced.multiTenancySubdomainHeading') }}</h3>

    <CodeBlock language="php" :code="codeSubdomain" />

    <h3 id="domain">{{ t('advanced.multiTenancyDomainHeading') }}</h3>

    <CodeBlock language="php" :code="codeDomain" />

    <h2 id="middleware">{{ t('advanced.multiTenancyMiddlewareHeading') }}</h2>

    <p>{{ t('advanced.multiTenancyMiddlewareText') }}</p>

    <CodeBlock language="php" :code="codeMiddleware" />

    <h2 id="bypassing">{{ t('advanced.multiTenancyBypassingHeading') }}</h2>

    <CodeBlock language="php" :code="codeBypassing" />

    <h2 id="configuration">{{ t('advanced.multiTenancyPanelTenancyHeading') }}</h2>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeConfig" />

    <h2 id="example">{{ t('advanced.multiTenancyExampleHeading') }}</h2>

    <CodeBlock language="php" filename="app/Models/Project.php" :code="codeProjectModel" />

    <CodeBlock language="php" filename="app/VoltPanel/Resources/ProjectResource.php" :code="codeProjectResource" />

    <Callout type="warning">
      {{ t('advanced.multiTenancyCallout') }}
    </Callout>
  </div>
</template>
