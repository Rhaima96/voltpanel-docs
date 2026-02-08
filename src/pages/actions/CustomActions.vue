<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const customActionCode = `<?php

namespace App\\VoltPanel\\Actions;

use Rhaima\\VoltPanel\\Actions\\Action;
use Illuminate\\Database\\Eloquent\\Model;

class PublishAction extends Action
{
    public function __construct()
    {
        parent::__construct('publish');

        $this
            ->label('Publish')
            ->icon('check-circle')
            ->color('success')
            ->requiresConfirmation()
            ->confirmationTitle('Publish Post')
            ->confirmationText('Are you sure you want to publish this post?')
            ->visible(fn (Model $record) => $record->status !== 'published')
            ->action(function (Model $record) {
                $record->update([
                    'status' => 'published',
                    'published_at' => now(),
                ]);
            })
            ->successNotification('Post published successfully');
    }
}`

const usingCustomActionCode = `use App\\VoltPanel\\Actions\\PublishAction;
use Rhaima\\VoltPanel\\Actions\\DeleteAction;

// Register in your resource's table method
->actions([
    new PublishAction(),
    new DeleteAction(),
])`

const customBulkActionCode = `<?php

namespace App\\VoltPanel\\Actions;

use Rhaima\\VoltPanel\\Actions\\BulkAction;
use Illuminate\\Support\\Collection;

class BulkPublishAction extends BulkAction
{
    public function __construct()
    {
        parent::__construct('bulk_publish');

        $this
            ->label('Publish Selected')
            ->icon('check-circle')
            ->color('success')
            ->requiresConfirmation()
            ->confirmationTitle('Publish Posts')
            ->confirmationText('Are you sure you want to publish the selected posts?')
            ->action(function (Collection $records) {
                $records->each(function ($record) {
                    if ($record->status !== 'published') {
                        $record->update([
                            'status' => 'published',
                            'published_at' => now(),
                        ]);
                    }
                });
            })
            ->successNotification('Selected posts published')
            ->deselectRecordsAfterCompletion();
    }
}`

const authorizationActionCode = `<?php

namespace App\\VoltPanel\\Actions;

use Rhaima\\VoltPanel\\Actions\\Action;
use Illuminate\\Database\\Eloquent\\Model;

class ApproveAction extends Action
{
    public function __construct()
    {
        parent::__construct('approve');

        $this
            ->label('Approve')
            ->icon('check')
            ->color('success')
            ->visible(fn (Model $record) =>
                $record->status === 'pending' &&
                auth()->user()->can('approve', $record)
            )
            ->disabled(fn (Model $record) =>
                ! auth()->user()->hasRole('editor')
            )
            ->requiresConfirmation()
            ->confirmationTitle('Approve Record')
            ->confirmationText('Are you sure you want to approve this record?')
            ->action(function (Model $record) {
                $record->update([
                    'status' => 'approved',
                    'approved_by' => auth()->id(),
                    'approved_at' => now(),
                ]);
            })
            ->successNotification('Record approved successfully');
    }
}`

const asyncActionCode = `use Rhaima\\VoltPanel\\Actions\\Action;

Action::make('generate_report')
    ->label('Generate Report')
    ->icon('chart-bar')
    ->action(function ($record) {
        // Dispatch job to queue
        GenerateReportJob::dispatch($record, auth()->user());
    })
    ->successNotification('Report generation started. You will receive an email when ready.')`

const completeExampleCode = `<?php

namespace App\\VoltPanel\\Actions;

use Rhaima\\VoltPanel\\Actions\\Action;
use Illuminate\\Database\\Eloquent\\Model;

class ArchiveAction extends Action
{
    public function __construct()
    {
        parent::__construct('archive');

        $this
            ->label('Archive')
            ->icon('archive-box')
            ->color('warning')

            // Only show for published posts
            ->visible(fn (Model $record) =>
                $record->status === 'published'
            )

            // Confirmation
            ->requiresConfirmation()
            ->confirmationTitle('Archive Post')
            ->confirmationText('This post will be moved to the archive and unpublished.')

            // Execute action
            ->action(function (Model $record) {
                $record->update([
                    'status' => 'archived',
                    'archived_at' => now(),
                ]);
            })

            ->successNotification('Post archived successfully');
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('actions.customActionsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('actions.customActionsSubtitle') }}
    </p>

    <h2 id="creating-custom-action">{{ t('actions.creatingCustomActionHeading') }}</h2>

    <p>{{ t('actions.creatingCustomActionText') }}</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Actions/PublishAction.php"
      :code="customActionCode"
    />

    <h3 id="using-custom-action">{{ t('actions.usingCustomActionHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="usingCustomActionCode"
    />

    <h2 id="custom-bulk-action">{{ t('actions.customBulkActionHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Actions/BulkPublishAction.php"
      :code="customBulkActionCode"
    />

    <h2 id="action-with-authorization">{{ t('actions.actionWithAuthorizationHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="authorizationActionCode"
    />

    <h2 id="async-action">{{ t('actions.asyncActionHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="asyncActionCode"
    />

    <h2 id="example">{{ t('actions.completeCustomActionHeading') }}</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Actions/ArchiveAction.php"
      :code="completeExampleCode"
    />
  </div>
</template>
