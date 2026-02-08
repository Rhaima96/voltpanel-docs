<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const basicBulkActionCode = `use Rhaima\\VoltPanel\\Actions\\BulkAction;
use Illuminate\\Support\\Collection;

return $table
    ->columns([...])
    ->bulkActions([
        BulkAction::make('delete')
            ->label('Delete Selected')
            ->icon('trash')
            ->color('danger')
            ->requiresConfirmation()
            ->action(fn (Collection $records) => $records->each->delete()),
    ])`

const labelIconCode = `BulkAction::make('export')
    ->label('Export Selected')
    ->icon('arrow-down-tray')`

const deselectCode = `BulkAction::make('publish')
    ->action(fn (Collection $records) => $records->each->update(['status' => 'published']))
    ->deselectRecordsAfterCompletion()`

const confirmationCode = `BulkAction::make('delete')
    ->requiresConfirmation()
    ->confirmationTitle('Delete Selected Posts')
    ->confirmationText('Are you sure you want to delete the selected posts? This action cannot be undone.')`

const publishActionCode = `BulkAction::make('publish')
    ->label('Publish Selected')
    ->icon('check-circle')
    ->color('success')
    ->action(fn (Collection $records) => $records->each->update([
        'status' => 'published',
        'published_at' => now(),
    ]))
    ->deselectRecordsAfterCompletion()
    ->successNotification('Selected posts published')`

const archiveActionCode = `BulkAction::make('archive')
    ->label('Archive Selected')
    ->icon('archive-box')
    ->color('warning')
    ->requiresConfirmation()
    ->confirmationTitle('Archive Posts')
    ->confirmationText('Are you sure you want to archive the selected posts?')
    ->action(fn (Collection $records) => $records->each->update([
        'status' => 'archived',
    ]))
    ->deselectRecordsAfterCompletion()`

const exportActionCode = `use Rhaima\\VoltPanel\\Actions\\ExportAction;

// Default export (CSV format)
new ExportAction()

// Export as XLSX with custom filename
(new ExportAction())
    ->xlsx()
    ->fileName('posts-export')`

const completeExampleCode = `use Rhaima\\VoltPanel\\Actions\\BulkAction;
use Rhaima\\VoltPanel\\Actions\\ExportAction;
use Illuminate\\Support\\Collection;

public static function table(Table $table): Table
{
    return $table
        ->columns([...])
        ->bulkActions([
            // Status changes
            BulkAction::make('publish')
                ->label('Publish')
                ->icon('check')
                ->color('success')
                ->action(function (Collection $records) {
                    $records->each->update([
                        'status' => 'published',
                        'published_at' => now(),
                    ]);
                })
                ->deselectRecordsAfterCompletion()
                ->successNotification('Posts published'),

            BulkAction::make('unpublish')
                ->label('Unpublish')
                ->icon('x-mark')
                ->action(fn (Collection $records) =>
                    $records->each->update(['status' => 'draft'])
                )
                ->deselectRecordsAfterCompletion(),

            BulkAction::make('feature')
                ->label('Mark as Featured')
                ->icon('star')
                ->color('warning')
                ->action(fn (Collection $records) =>
                    $records->each->update(['is_featured' => true])
                )
                ->deselectRecordsAfterCompletion(),

            // Export
            new ExportAction(),

            // Delete with confirmation
            BulkAction::make('delete')
                ->label('Delete')
                ->icon('trash')
                ->color('danger')
                ->requiresConfirmation()
                ->confirmationTitle('Delete Selected Posts')
                ->confirmationText('Are you sure you want to delete the selected posts? This action cannot be undone.')
                ->action(fn (Collection $records) => $records->each->delete())
                ->deselectRecordsAfterCompletion()
                ->successNotification('Posts deleted'),
        ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('actions.bulkActionsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('actions.bulkActionsSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('actions.bulkIntroductionHeading') }}</h2>

    <p>
      {{ t('actions.bulkIntroductionText') }}
    </p>

    <h2 id="basic-bulk-action">{{ t('actions.basicBulkActionHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="basicBulkActionCode"
    />

    <h2 id="bulk-action-properties">{{ t('actions.bulkActionPropertiesHeading') }}</h2>

    <h3 id="label-icon">{{ t('actions.bulkLabelIconHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="labelIconCode"
    />

    <h3 id="deselect">{{ t('actions.deselectHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="deselectCode"
    />

    <h3 id="confirmation">{{ t('actions.bulkConfirmationHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="confirmationCode"
    />

    <h2 id="common-bulk-actions">{{ t('actions.commonBulkActionsHeading') }}</h2>

    <h3 id="publish-action">{{ t('actions.publishHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="publishActionCode"
    />

    <h3 id="archive-action">{{ t('actions.archiveHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="archiveActionCode"
    />

    <h3 id="export-action">{{ t('actions.exportHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="exportActionCode"
    />

    <h2 id="example">{{ t('actions.bulkCompleteExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="completeExampleCode"
    />

    <Callout type="info" :title="t('actions.selectionStateTitle')">
      {{ t('actions.selectionStateText') }} <code>deselectRecordsAfterCompletion()</code> {{ t('actions.selectionStateTextEnd') }}
    </Callout>
  </div>
</template>
