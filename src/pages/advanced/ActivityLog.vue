<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeEnabling = `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\ActivityLog\\Traits\\LogsActivity;

class Post extends Model
{
    use LogsActivity;

    protected $fillable = ['title', 'content', 'status', 'author_id'];
}`

const codeCustomizing = `class Post extends Model
{
    use LogsActivity;

    // Only log these attributes
    protected static array $logAttributes = [
        'title',
        'status',
        'published_at',
    ];

    // Or log all except these
    protected static array $logExcept = [
        'updated_at',
        'views_count',
    ];

    // Only log when tracked attributes actually changed
    protected static bool $logOnlyDirty = true;
}`

const codeLogName = `class Post extends Model
{
    use LogsActivity;

    protected static string $logName = 'content';
}

class User extends Model
{
    use LogsActivity;

    protected static string $logName = 'users';
}`

const codeCustomDescription = `class Post extends Model
{
    use LogsActivity;

    protected function getActivityDescription(string $event): string
    {
        return match ($event) {
            'created' => "Post '{$this->title}' was created",
            'updated' => "Post '{$this->title}' was updated",
            'deleted' => "Post '{$this->title}' was deleted",
            default => "Post '{$this->title}' was {$event}",
        };
    }
}`

const codeManualLogging = `use Rhaima\\VoltPanel\\ActivityLog\\Activity;

// Log with subject and causer
Activity::make('approved')
    ->on($post)
    ->by(auth()->user())
    ->description('Post was approved')
    ->log()
    ->save();

// Log with custom properties
Activity::make('status_changed')
    ->on($order)
    ->by(auth()->user())
    ->withProperties([
        'old_status' => 'pending',
        'new_status' => 'shipped',
        'tracking_number' => 'ABC123',
    ])
    ->description('Order status changed to shipped')
    ->log()
    ->save();

// Log a custom event
Activity::make('exported')
    ->by(auth()->user())
    ->description('User exported all posts to CSV')
    ->log()
    ->save();`

const codeRetrieving = `use Rhaima\\VoltPanel\\Models\\Activity;

// Get all activities
$activities = Activity::all();

// Get activities for a specific model
$postActivities = Activity::where('subject_type', Post::class)
    ->where('subject_id', $post->id)
    ->get();

// Or use the relationship from the model
$postActivities = $post->activities()->latest()->get();

// Get activities by a specific user
$userActivities = Activity::where('causer_type', User::class)
    ->where('causer_id', $user->id)
    ->get();

// Get activities by log name
$contentLogs = Activity::where('log_name', 'content')->get();

// Get recent activities
$recent = Activity::latest()->take(10)->get();

// Combined filters
$activities = Activity::query()
    ->where('subject_type', Post::class)
    ->where('log_name', 'content')
    ->whereBetween('created_at', [$startDate, $endDate])
    ->get();`

const codeProperties = `$activity = Activity::first();

// Basic properties
$activity->description;    // 'Post was updated'
$activity->log_name;       // 'content'
$activity->event;          // 'updated'
$activity->created_at;     // Carbon date

// Related models
$activity->subject;        // The model that was changed (Post)
$activity->causer;         // The user who made the change

// Changes (for updates)
$activity->properties;     // All logged properties

// Get what changed
$newValues = $activity->getChanges();     // ['status' => 'published']
$oldValues = $activity->getOldValues();   // ['status' => 'draft']

// Example: Show what changed
foreach ($activity->getChanges() as $key => $newValue) {
    $oldValue = $activity->getOldValues()[$key] ?? null;
    echo "{$key}: {$oldValue} → {$newValue}";
}`

const codeCleanup = `'activity_log' => [
    'enabled' => true,
    'table_name' => 'voltpanel_activity_log',
    'clean_old_logs_after_days' => 90,  // Set to null to keep forever
],`

const codeWidget = `<?php

namespace App\\VoltPanel\\Widgets;

use Rhaima\\VoltPanel\\Widgets\\ActivityLogWidget;

class RecentActivity extends ActivityLogWidget
{
    protected static ?int $sort = 3;
    protected ?int $limit = 10;
    protected ?string $logName = 'default';

    public static function make(): static
    {
        return new static();
    }
}`

const codeExample = `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\ActivityLog\\Traits\\LogsActivity;

class Order extends Model
{
    use LogsActivity;

    protected $fillable = [
        'order_number',
        'customer_id',
        'status',
        'total',
        'notes',
    ];

    // Log name for categorization
    protected static string $logName = 'orders';

    // Only log these attributes
    protected static array $logAttributes = [
        'status',
        'total',
        'notes',
    ];

    // Exclude timestamps from logging
    protected static array $logExcept = [
        'updated_at',
    ];

    // Don't log if only non-tracked fields changed
    protected static bool $logOnlyDirty = true;

    // Custom description
    protected function getActivityDescription(string $event): string
    {
        return match ($event) {
            'created' => "Order #{$this->order_number} was placed",
            'updated' => "Order #{$this->order_number} was updated",
            'deleted' => "Order #{$this->order_number} was cancelled",
            default => "Order #{$this->order_number} was {$event}",
        };
    }

    // Custom status change logging
    public function markAsShipped(string $trackingNumber): void
    {
        $oldStatus = $this->status;

        $this->update([
            'status' => 'shipped',
            'tracking_number' => $trackingNumber,
        ]);

        // Log additional details manually
        \\Rhaima\\VoltPanel\\ActivityLog\\Activity::make('shipped')
            ->on($this)
            ->by(auth()->user())
            ->withProperties([
                'old_status' => $oldStatus,
                'new_status' => 'shipped',
                'tracking_number' => $trackingNumber,
            ])
            ->description("Order shipped with tracking: {$trackingNumber}")
            ->log('orders')
            ->save();
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.activityLogTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.activityLogSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('advanced.activityLogIntroHeading') }}</h2>

    <p>
      {{ t('advanced.activityLogIntroText') }}
    </p>

    <h2 id="enabling">{{ t('advanced.activityLogEnablingHeading') }}</h2>

    <p>{{ t('advanced.activityLogEnablingText', { code: 'LogsActivity' }) }}</p>

    <CodeBlock language="php" filename="app/Models/Post.php" :code="codeEnabling" />

    <p>{{ t('advanced.activityLogEnablingDone') }}</p>

    <h2 id="what-is-logged">{{ t('advanced.activityLogWhatIsLoggedHeading') }}</h2>

    <p>{{ t('advanced.activityLogWhatIsLoggedText') }}</p>
    <ul>
      <li><strong>{{ t('advanced.activityLogWhatIsLoggedCreated') }}</strong> - {{ t('advanced.activityLogWhatIsLoggedCreatedDesc') }}</li>
      <li><strong>{{ t('advanced.activityLogWhatIsLoggedUpdated') }}</strong> - {{ t('advanced.activityLogWhatIsLoggedUpdatedDesc') }}</li>
      <li><strong>{{ t('advanced.activityLogWhatIsLoggedDeleted') }}</strong> - {{ t('advanced.activityLogWhatIsLoggedDeletedDesc') }}</li>
    </ul>

    <h2 id="customizing">{{ t('advanced.activityLogCustomizingHeading') }}</h2>

    <p>{{ t('advanced.activityLogCustomizingText') }}</p>

    <CodeBlock language="php" :code="codeCustomizing" />

    <h2 id="log-name">{{ t('advanced.activityLogLogNameHeading') }}</h2>

    <p>{{ t('advanced.activityLogLogNameText') }}</p>

    <CodeBlock language="php" :code="codeLogName" />

    <h2 id="custom-description">{{ t('advanced.activityLogCustomDescriptionHeading') }}</h2>

    <CodeBlock language="php" :code="codeCustomDescription" />

    <h2 id="manual-logging">{{ t('advanced.activityLogManualLoggingHeading') }}</h2>

    <p>{{ t('advanced.activityLogManualLoggingText') }}</p>

    <CodeBlock language="php" :code="codeManualLogging" />

    <h2 id="retrieving">{{ t('advanced.activityLogRetrievingHeading') }}</h2>

    <CodeBlock language="php" :code="codeRetrieving" />

    <h2 id="activity-model">{{ t('advanced.activityLogActivityModelHeading') }}</h2>

    <CodeBlock language="php" :code="codeProperties" />

    <h2 id="cleanup">{{ t('advanced.activityLogCleanupHeading') }}</h2>

    <p>{{ t('advanced.activityLogCleanupText') }}</p>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeCleanup" />

    <p>{{ t('advanced.activityLogCleanupDone') }}</p>

    <h2 id="widget">{{ t('advanced.activityLogWidgetHeading') }}</h2>

    <p>{{ t('advanced.activityLogWidgetText') }}</p>

    <CodeBlock language="php" filename="app/VoltPanel/Widgets/RecentActivity.php" :code="codeWidget" />

    <h2 id="example">{{ t('advanced.activityLogExampleHeading') }}</h2>

    <CodeBlock language="php" filename="app/Models/Order.php" :code="codeExample" />

    <Callout type="info">
      {{ t('advanced.activityLogCallout') }}
    </Callout>
  </div>
</template>
