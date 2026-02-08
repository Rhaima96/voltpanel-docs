<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const rowActionsCode = `use Rhaima\\VoltPanel\\Tables\\Actions\\ViewAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\EditAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\DeleteAction;

return $table
    ->columns([...])
    ->actions([
        ViewAction::make('view'),

        EditAction::make('edit'),

        DeleteAction::make('delete'),
    ])`

const labelIconCode = `ViewAction::make('view')
    ->label('Preview')
    ->icon('eye')

EditAction::make('edit')
    ->label('Modify')
    ->icon('pencil-square')`

const colorCode = `// Pre-built actions come with default colors:
// ViewAction  -> 'gray'
// EditAction  -> 'primary'
// DeleteAction -> 'red'

// Override the default color
EditAction::make('edit')
    ->color('success')`

const confirmationCode = `use Rhaima\\VoltPanel\\Actions\\Action;

Action::make('delete')
    ->requiresConfirmation()
    ->confirmationTitle('Delete Post')
    ->confirmationText('Are you sure you want to delete this post? This action cannot be undone.')
    ->action(fn ($record) => $record->delete())`

const visibilityCode = `// Table actions support visibility
EditAction::make('edit')
    ->visible(fn ($record) => ! $record->is_locked)

ViewAction::make('view')
    ->visible(fn ($record) => $record->status === 'published')`

const urlActionCode = `use Rhaima\\VoltPanel\\Tables\\Actions\\ViewAction;

// Override the default URL with a custom one
ViewAction::make('view')
    ->url(fn ($record) => route('posts.show', $record))
    ->openInNewTab()`

const callbackActionCode = `use Rhaima\\VoltPanel\\Actions\\Action;

// Top-level actions support callbacks
Action::make('archive')
    ->action(function ($record) {
        $record->update(['status' => 'archived']);
    })
    ->successNotification('Post archived successfully')`

const viewActionCode = `use Rhaima\\VoltPanel\\Tables\\Actions\\ViewAction;

// Pre-configured with gray color, works without url
ViewAction::make('view')

// Or with a custom URL
ViewAction::make('view')
    ->url(fn ($record) => route('posts.show', $record))`

const editActionCode = `use Rhaima\\VoltPanel\\Tables\\Actions\\EditAction;

// Pre-configured with primary color, works without url
EditAction::make('edit')

// Or with a custom URL
EditAction::make('edit')
    ->url(fn ($record) => route('posts.edit', $record))`

const deleteActionCode = `use Rhaima\\VoltPanel\\Tables\\Actions\\DeleteAction;

// Pre-configured with red color and confirmation
DeleteAction::make('delete')

// With custom confirmation message
DeleteAction::make('delete')
    ->confirmationTitle('Move to Trash')
    ->confirmationMessage('This post will be moved to trash.')`

const completeExampleCode = `use Rhaima\\VoltPanel\\Tables\\Actions\\ViewAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\EditAction;
use Rhaima\\VoltPanel\\Tables\\Actions\\DeleteAction;
use Rhaima\\VoltPanel\\Actions\\BulkAction;

public static function table(Table $table): Table
{
    return $table
        ->columns([...])
        ->actions([
            ViewAction::make('view'),

            EditAction::make('edit')
                ->visible(fn ($record) => ! $record->is_locked),

            DeleteAction::make('delete')
                ->visible(fn ($record) => ! $record->is_protected),
        ])
        ->bulkActions([
            BulkAction::make('publish')
                ->label('Publish')
                ->icon('check')
                ->color('success')
                ->action(fn ($records) =>
                    $records->each->update(['status' => 'published'])
                ),

            BulkAction::make('delete')
                ->label('Delete')
                ->icon('trash')
                ->color('danger')
                ->requiresConfirmation()
                ->action(fn ($records) => $records->each->delete()),
        ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('actions.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('actions.overviewSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('actions.introductionHeading') }}</h2>

    <p>
      {{ t('actions.introductionText') }}
    </p>

    <h2 id="row-actions">{{ t('actions.rowActionsHeading') }}</h2>

    <p>{{ t('actions.rowActionsText') }}</p>

    <CodeBlock
      language="php"
      :code="rowActionsCode"
    />

    <h2 id="action-properties">{{ t('actions.actionPropertiesHeading') }}</h2>

    <h3 id="label-icon">{{ t('actions.labelIconHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="labelIconCode"
    />

    <h3 id="color">{{ t('actions.colorHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="colorCode"
    />

    <p>{{ t('actions.availableColorsText') }} <code>primary</code>, <code>secondary</code>, <code>success</code>, <code>danger</code>, <code>warning</code>, <code>info</code></p>

    <h3 id="confirmation">{{ t('actions.confirmationHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="confirmationCode"
    />

    <h3 id="visibility">{{ t('actions.visibilityHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="visibilityCode"
    />

    <h2 id="action-execution">{{ t('actions.actionExecutionHeading') }}</h2>

    <h3 id="url-action">{{ t('actions.urlActionHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="urlActionCode"
    />

    <h3 id="callback-action">{{ t('actions.callbackActionHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="callbackActionCode"
    />

    <h2 id="prebuilt-actions">{{ t('actions.prebuiltActionsHeading') }}</h2>

    <h3 id="view-action">View Action</h3>

    <CodeBlock
      language="php"
      :code="viewActionCode"
    />

    <h3 id="edit-action">Edit Action</h3>

    <CodeBlock
      language="php"
      :code="editActionCode"
    />

    <h3 id="delete-action">{{ t('actions.deleteActionHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="deleteActionCode"
    />

    <h2 id="example">{{ t('actions.completeExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="completeExampleCode"
    />

    <h2 id="next-steps">{{ t('actions.nextStepsHeading') }}</h2>

    <ul>
      <li><router-link to="/docs/actions/bulk-actions">{{ t('actions.nextStepsBulkActions') }}</router-link> - {{ t('actions.nextStepsBulkActionsDesc') }}</li>
      <li><router-link to="/docs/actions/custom-actions">{{ t('actions.nextStepsCustomActions') }}</router-link> - {{ t('actions.nextStepsCustomActionsDesc') }}</li>
    </ul>
  </div>
</template>
