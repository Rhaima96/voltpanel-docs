<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeSections = `use Rhaima\\VoltPanel\\Forms\\Components\\Section;

Section::make('Personal Information')
    ->schema([
        TextInput::make('first_name'),
        TextInput::make('last_name'),
        TextInput::make('email'),
    ])`

const codeSectionDescription = `Section::make('Billing Address')
    ->description('Enter your billing information.')
    ->schema([
        // fields...
    ])`

const codeSectionHeading = `// Use description to add context to sections
Section::make('Security Settings')
    ->description('Manage your account security options')
    ->schema([
        // fields...
    ])

// You can also set the heading separately
Section::make()
    ->heading('Security Settings')
    ->description('Manage your account security options')
    ->schema([
        // fields...
    ])`

const codeCollapsible = `Section::make('Advanced Options')
    ->collapsible()
    ->collapsed()  // Start collapsed
    ->schema([
        // fields...
    ])`

const codeColumns = `Section::make('Contact Information')
    ->columns(2)  // 2 columns
    ->schema([
        TextInput::make('first_name'),  // col 1
        TextInput::make('last_name'),   // col 2
        TextInput::make('email'),       // col 1
        TextInput::make('phone'),       // col 2
    ])`

const codeMultipleColumns = `// Use different column counts for different sections
Section::make('Details')
    ->columns(3)
    ->schema([
        TextInput::make('city'),
        TextInput::make('state'),
        TextInput::make('zip'),
    ])

Section::make('Full Width Fields')
    ->columns(1)  // Single column (default)
    ->schema([
        Textarea::make('description'),
    ])`

const codeColumnSpan = `Section::make('Profile')
    ->columns(2)
    ->schema([
        TextInput::make('name'),
        TextInput::make('email'),
        Textarea::make('bio')
            ->columnSpan(12),  // Span full width
        RichEditor::make('content')
            ->columnSpan(12),  // Span full width
    ])`

const codeMultipleSections = `// Use multiple sections to organize your form
Section::make('Personal Information')
    ->columns(2)
    ->schema([
        TextInput::make('first_name'),
        TextInput::make('last_name'),
        TextInput::make('email'),
        TextInput::make('phone'),
    ]),

Section::make('Address')
    ->columns(2)
    ->schema([
        TextInput::make('street'),
        TextInput::make('city'),
        TextInput::make('state'),
        TextInput::make('zip'),
    ])`

const codeSectionVisibility = `// Conditionally show/hide sections
Section::make('Business Information')
    ->visible(fn ($get) => $get('account_type') === 'business')
    ->schema([
        TextInput::make('company_name'),
        TextInput::make('vat_number'),
    ])`

const codeCollapsibleOrganization = `// Use collapsible sections to organize complex forms
Section::make('General')
    ->description('Basic post information')
    ->schema([
        TextInput::make('name'),
        TextInput::make('slug'),
    ]),

Section::make('SEO')
    ->description('Search engine optimization')
    ->collapsible()
    ->schema([
        TextInput::make('meta_title'),
        Textarea::make('meta_description'),
    ]),

Section::make('Media')
    ->description('Images and attachments')
    ->collapsible()
    ->collapsed()  // Start collapsed
    ->schema([
        FileUpload::make('featured_image'),
    ])`

const codeCompleteExample = `public static function form(Form $form): Form
{
    return $form->schema([
        // Main content section
        Section::make('Post Details')
            ->columns(2)
            ->schema([
                TextInput::make('title')
                    ->required()
                    ->maxLength(255),

                TextInput::make('slug')
                    ->required()
                    ->unique(table: 'posts', ignoreId: true),

                Select::make('category_id')
                    ->relationship('category', 'name')
                    ->required(),

                Select::make('status')
                    ->options([
                        'draft' => 'Draft',
                        'published' => 'Published',
                    ])
                    ->default('draft'),

                RichEditor::make('content')
                    ->required()
                    ->columnSpan(12),
            ]),

        // Media section
        Section::make('Media')
            ->description('Upload images and attachments')
            ->collapsible()
            ->schema([
                FileUpload::make('featured_image')
                    ->image()
                    ->directory('posts'),
                FileUpload::make('gallery')
                    ->multiple()
                    ->image(),
            ]),

        // SEO section
        Section::make('SEO')
            ->description('Search engine optimization settings')
            ->collapsible()
            ->collapsed()
            ->columns(2)
            ->schema([
                TextInput::make('meta_title')
                    ->maxLength(60),
                TextInput::make('meta_description')
                    ->maxLength(160),
            ]),

        // Collapsible advanced options
        Section::make('Advanced Options')
            ->collapsible()
            ->collapsed()
            ->schema([
                Toggle::make('allow_comments')
                    ->default(true),
                Toggle::make('allow_indexing')
                    ->default(true),
                DateTimePicker::make('published_at'),
            ]),
    ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.layoutTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.layoutSubtitle') }}
    </p>

    <h2 id="sections">{{ t('forms.layout_sections') }}</h2>

    <p>{{ t('forms.layout_sectionsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeSections"
    />

    <h3 id="section-description">{{ t('forms.layout_sectionDescription') }}</h3>

    <CodeBlock
      language="php"
      :code="codeSectionDescription"
    />

    <h3 id="section-heading">{{ t('forms.layout_sectionIcon') }}</h3>

    <CodeBlock
      language="php"
      :code="codeSectionHeading"
    />

    <h3 id="collapsible">{{ t('forms.layout_collapsibleSections') }}</h3>

    <CodeBlock
      language="php"
      :code="codeCollapsible"
    />

    <h2 id="grids">{{ t('forms.layout_gridLayout') }}</h2>

    <h3 id="columns">{{ t('forms.layout_columns') }}</h3>

    <CodeBlock
      language="php"
      :code="codeColumns"
    />

    <h3 id="multiple-columns">{{ t('forms.layout_responsiveColumns') }}</h3>

    <CodeBlock
      language="php"
      :code="codeMultipleColumns"
    />

    <h3 id="column-span">{{ t('forms.layout_columnSpan') }}</h3>

    <CodeBlock
      language="php"
      :code="codeColumnSpan"
    />

    <h2 id="multiple-sections">{{ t('forms.layout_gridComponent') }}</h2>

    <CodeBlock
      language="php"
      :code="codeMultipleSections"
    />

    <h2 id="section-visibility">{{ t('forms.layout_fieldset') }}</h2>

    <CodeBlock
      language="php"
      :code="codeSectionVisibility"
    />

    <h2 id="organizing-forms">{{ t('forms.layout_tabs') }}</h2>

    <p>{{ t('forms.layout_placeholderText') }}</p>

    <CodeBlock
      language="php"
      :code="codeCollapsibleOrganization"
    />

    <h2 id="example">{{ t('forms.layout_completeLayoutExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCompleteExample"
    />
  </div>
</template>
