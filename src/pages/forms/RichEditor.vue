<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicUsage = `use Rhaima\\VoltPanel\\Forms\\Components\\RichEditor;

RichEditor::make('content')`

const codeToolbar = `RichEditor::make('content')
    ->toolbarButtons([
        'bold',
        'italic',
        'underline',
        'strike',
        'link',
        'h2',
        'h3',
        'bulletList',
        'orderedList',
        'blockquote',
        'codeBlock',
        'attachFiles',
    ])`

const codeDisableButtons = `RichEditor::make('content')
    ->disableToolbarButtons([
        'codeBlock',
        'attachFiles',
    ])`

const codeDisableAllExcept = `RichEditor::make('content')
    ->disableAllToolbarButtons()
    ->enableToolbarButtons([
        'bold',
        'italic',
        'link',
        'bulletList',
    ])`

const codeFileAttachments = `RichEditor::make('content')
    ->fileAttachmentsDisk('public')
    ->fileAttachmentsDirectory('editor-uploads')
    ->fileAttachmentsVisibility('public')`

const codeHeight = `RichEditor::make('content')
    ->minHeight(200)
    ->maxHeight(600)`

const codeCharLimit = `RichEditor::make('excerpt')
    ->maxLength(500)
    ->showCharacterCount()`

const codeSimpleEditor = `RichEditor::make('bio')
    ->toolbarButtons([
        'bold',
        'italic',
        'link',
    ])
    ->maxHeight(150)`

const codeCompleteExample = `use Rhaima\\VoltPanel\\Forms\\Components\\RichEditor;

public static function form(Form $form): Form
{
    return $form->schema([
        // Full-featured content editor
        RichEditor::make('content')
            ->label('Post Content')
            ->required()
            ->toolbarButtons([
                'bold',
                'italic',
                'underline',
                'strike',
                'link',
                'h2',
                'h3',
                'bulletList',
                'orderedList',
                'blockquote',
                'codeBlock',
                'attachFiles',
                'undo',
                'redo',
            ])
            ->fileAttachmentsDisk('public')
            ->fileAttachmentsDirectory('posts/content')
            ->columnSpan(12),

        // Simple bio field
        RichEditor::make('bio')
            ->label('Author Bio')
            ->toolbarButtons([
                'bold',
                'italic',
                'link',
            ])
            ->maxContentLength(500),

        // Comment/notes field
        RichEditor::make('notes')
            ->label('Internal Notes')
            ->disableToolbarButtons([
                'attachFiles',
                'codeBlock',
            ]),
    ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.richEditorTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.richEditorSubtitle') }}
    </p>

    <h2 id="basic-usage">{{ t('forms.richEditor_basicUsage') }}</h2>

    <CodeBlock
      language="php"
      :code="codeBasicUsage"
    />

    <h2 id="toolbar">{{ t('forms.richEditor_toolbarButtons') }}</h2>

    <p>{{ t('forms.richEditor_toolbarButtonsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeToolbar"
    />

    <h3 id="available-buttons">{{ t('forms.richEditor_availableToolbarButtons') }}</h3>

    <table>
      <thead>
        <tr>
          <th>{{ t('forms.richEditor_buttonHeader') }}</th>
          <th>{{ t('forms.richEditor_descriptionHeader') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><code>bold</code></td><td>{{ t('forms.richEditor_boldDesc') }}</td></tr>
        <tr><td><code>italic</code></td><td>{{ t('forms.richEditor_italicDesc') }}</td></tr>
        <tr><td><code>underline</code></td><td>{{ t('forms.richEditor_underlineDesc') }}</td></tr>
        <tr><td><code>strike</code></td><td>{{ t('forms.richEditor_strikeDesc') }}</td></tr>
        <tr><td><code>link</code></td><td>{{ t('forms.richEditor_linkDesc') }}</td></tr>
        <tr><td><code>h1</code></td><td>{{ t('forms.richEditor_h1Desc') }}</td></tr>
        <tr><td><code>h2</code></td><td>{{ t('forms.richEditor_h2Desc') }}</td></tr>
        <tr><td><code>h3</code></td><td>{{ t('forms.richEditor_h3Desc') }}</td></tr>
        <tr><td><code>bulletList</code></td><td>{{ t('forms.richEditor_bulletListDesc') }}</td></tr>
        <tr><td><code>orderedList</code></td><td>{{ t('forms.richEditor_orderedListDesc') }}</td></tr>
        <tr><td><code>blockquote</code></td><td>{{ t('forms.richEditor_blockquoteDesc') }}</td></tr>
        <tr><td><code>codeBlock</code></td><td>{{ t('forms.richEditor_codeBlockDesc') }}</td></tr>
        <tr><td><code>attachFiles</code></td><td>{{ t('forms.richEditor_attachFilesDesc') }}</td></tr>
        <tr><td><code>undo</code></td><td>{{ t('forms.richEditor_undoDesc') }}</td></tr>
        <tr><td><code>redo</code></td><td>{{ t('forms.richEditor_redoDesc') }}</td></tr>
      </tbody>
    </table>

    <h2 id="disable-buttons">{{ t('forms.richEditor_disableSpecificButtons') }}</h2>

    <CodeBlock
      language="php"
      :code="codeDisableButtons"
    />

    <h2 id="disable-all">{{ t('forms.richEditor_disableAllButtonsExcept') }}</h2>

    <CodeBlock
      language="php"
      :code="codeDisableAllExcept"
    />

    <h2 id="file-attachments">{{ t('forms.richEditor_fileAttachments') }}</h2>

    <CodeBlock
      language="php"
      :code="codeFileAttachments"
    />

    <h2 id="height">{{ t('forms.richEditor_editorHeight') }}</h2>

    <CodeBlock
      language="php"
      :code="codeHeight"
    />

    <h2 id="character-limit">{{ t('forms.richEditor_characterLimit') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCharLimit"
    />

    <h2 id="simple-editor">{{ t('forms.richEditor_simpleMinimalEditor') }}</h2>

    <p>{{ t('forms.richEditor_simpleMinimalEditorText') }}</p>

    <CodeBlock
      language="php"
      :code="codeSimpleEditor"
    />

    <h2 id="example">{{ t('forms.richEditor_completeExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCompleteExample"
    />

    <Callout type="info" :title="t('forms.richEditor_outputFormatTitle')">
      {{ t('forms.richEditor_outputFormatText') }}
    </Callout>
  </div>
</template>
