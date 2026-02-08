<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeGenerateResource = `php artisan voltpanel:resource Post`

const codeGenerateWithModel = `php artisan voltpanel:resource Post --model=App\\\\Models\\\\Blog\\\\Post`

const codeModel = `protected static ?string $model = Post::class;`

const codeSlug = `protected static ?string $slug = 'blog-posts';

// Results in: /admin/blog-posts`

const codeLabels = `// Override the navigation label
protected static ?string $navigationLabel = 'Blog Posts';`

const codeDynamicLabels = `public static function getModelLabel(): string
{
    return __('Blog Post');
}

public static function getPluralModelLabel(): string
{
    return __('Blog Posts');
}`

const codeRecordTitle = `protected static ?string $recordTitleAttribute = 'title';`

const codeFormConfig = `use Rhaima\\VoltPanel\\Forms\\Form;
use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;
use Rhaima\\VoltPanel\\Forms\\Components\\Textarea;
use Rhaima\\VoltPanel\\Forms\\Components\\Select;
use Rhaima\\VoltPanel\\Forms\\Components\\DatePicker;
use Rhaima\\VoltPanel\\Forms\\Components\\Toggle;
use Rhaima\\VoltPanel\\Forms\\Components\\FileUpload;
use Rhaima\\VoltPanel\\Forms\\Components\\Section;

public static function form(Form $form): Form
{
    return $form->schema([
        Section::make('Basic Information')
            ->schema([
                TextInput::make('title')
                    ->required()
                    ->maxLength(255)
                    ->placeholder('Enter post title'),

                Textarea::make('excerpt')
                    ->rows(3)
                    ->helperText('A short summary of the post'),

                Select::make('category_id')
                    ->relationship('category', 'name')
                    ->required()
                    ->searchable(),
            ]),

        Section::make('Content')
            ->schema([
                RichEditor::make('content')
                    ->required()
                    ->columnSpan(12),
            ]),

        Section::make('Publishing')
            ->schema([
                Toggle::make('is_published')
                    ->label('Published'),

                DatePicker::make('published_at')
                    ->visible(fn ($get) => $get('is_published')),

                FileUpload::make('featured_image')
                    ->image()
                    ->directory('posts'),
            ]),
    ]);
}`

const codeTableConfig = `use Rhaima\\VoltPanel\\Tables\\Table;
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\ImageColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BooleanColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\DateColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BadgeColumn;

public static function table(Table $table): Table
{
    return $table
        ->columns([
            ImageColumn::make('featured_image')
                ->circular(),

            TextColumn::make('title')
                ->sortable()
                ->searchable()
                ->limit(50),

            TextColumn::make('category.name')
                ->sortable()
                ->searchable(),

            BooleanColumn::make('is_published')
                ->label('Published'),

            DateColumn::make('published_at')
                ->sortable()
                ->format('M d, Y'),

            DateColumn::make('created_at')
                ->sortable()
                ->relative(),
        ])
        ->filters([
            // Add filters here
        ])
        ->actions([
            // Add row actions here
        ])
        ->bulkActions([
            // Add bulk actions here
        ]);
}`

const codeConditionalForms = `public static function form(Form $form): Form
{
    return $form->schema([
        TextInput::make('email')
            ->required()
            ->email()
            ->unique(table: 'users', ignoreId: true),

        TextInput::make('password')
            ->password()
            ->requiredOnCreate()
            ->helperText('Leave empty to keep current password on edit'),
    ]);
}`

const codePages = `public static function getPages(): array
{
    return [
        'index' => Pages\\ListRecords::class,
        'create' => Pages\\CreateRecord::class,
        'edit' => Pages\\EditRecord::class,
    ];
}`

const codeLifecycleHooks = `// Use authorization methods to control access
public static function canCreate(): bool
{
    return auth()->user()->can('create', static::getModel());
}

public static function canEdit(Model $record): bool
{
    return auth()->user()->can('update', $record);
}

public static function canDelete(Model $record): bool
{
    return auth()->user()->can('delete', $record);
}

public static function canDeleteAny(): bool
{
    return auth()->user()->can('deleteAny', static::getModel());
}

// Use Eloquent model events for lifecycle hooks
// In your Post model:
protected static function booted(): void
{
    static::creating(function (Post $post) {
        $post->user_id = auth()->id();
        $post->slug = Str::slug($post->title);
    });

    static::updating(function (Post $post) {
        if ($post->isDirty('title')) {
            $post->slug = Str::slug($post->title);
        }
    });
}`

const codeFullExample = `<?php

namespace App\\VoltPanel\\Resources;

use App\\Models\\Post;
use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\Resources\\Resource;
use Rhaima\\VoltPanel\\Forms\\Form;
use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;
use Rhaima\\VoltPanel\\Forms\\Components\\RichEditor;
use Rhaima\\VoltPanel\\Forms\\Components\\Select;
use Rhaima\\VoltPanel\\Forms\\Components\\Toggle;
use Rhaima\\VoltPanel\\Forms\\Components\\DatePicker;
use Rhaima\\VoltPanel\\Forms\\Components\\FileUpload;
use Rhaima\\VoltPanel\\Forms\\Components\\Section;
use Rhaima\\VoltPanel\\Tables\\Table;
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\ImageColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BadgeColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\BooleanColumn;
use Rhaima\\VoltPanel\\Tables\\Columns\\DateColumn;
use Rhaima\\VoltPanel\\Tables\\Filters\\SelectFilter;
use Rhaima\\VoltPanel\\Tables\\Filters\\TernaryFilter;
use Rhaima\\VoltPanel\\Tables\\Actions\\DeleteAction;
use Rhaima\\VoltPanel\\Actions\\BulkAction;

class PostResource extends Resource
{
    protected static ?string $model = Post::class;

    protected static ?string $slug = 'posts';

    protected static ?string $navigationIcon = 'document-text';

    protected static ?string $navigationGroup = 'Content';

    protected static ?int $navigationSort = 1;

    protected static ?string $recordTitleAttribute = 'title';

    protected static bool $canExport = true;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Section::make('Post Details')
                ->columns(2)
                ->schema([
                    TextInput::make('title')
                        ->required()
                        ->maxLength(255),

                    TextInput::make('slug')
                        ->required()
                        ->maxLength(255)
                        ->unique(table: 'posts', ignoreId: true),

                    Select::make('category_id')
                        ->relationship('category', 'name')
                        ->required()
                        ->searchable(),

                    Select::make('author_id')
                        ->relationship('author', 'name')
                        ->required()
                        ->default(fn () => auth()->id()),
                ]),

            Section::make('Content')
                ->schema([
                    RichEditor::make('content')
                        ->required()
                        ->columnSpan(12),
                ]),

            Section::make('Media')
                ->schema([
                    FileUpload::make('featured_image')
                        ->image()
                        ->directory('posts/featured')
                        ->disk('public')
                        ->maxSize(5120),
                ]),

            Section::make('Publishing Options')
                ->columns(2)
                ->schema([
                    Toggle::make('is_published')
                        ->label('Publish this post')
                        ->default(false),

                    DatePicker::make('published_at')
                        ->label('Publish Date')
                        ->visibleWhen('is_published', true)
                        ->default(now()),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('featured_image')
                    ->label('Image')
                    ->circular()
                    ->width(40)
                    ->height(40),

                TextColumn::make('title')
                    ->sortable()
                    ->searchable()
                    ->limit(40),

                TextColumn::make('author.name')
                    ->label('Author')
                    ->sortable()
                    ->searchable(),

                BadgeColumn::make('status')
                    ->label('Status')
                    ->sortable()
                    ->colors([
                        'success' => 'published',
                        'warning' => 'draft',
                        'danger' => 'archived',
                    ]),

                BooleanColumn::make('is_published')
                    ->label('Published'),

                DateColumn::make('published_at')
                    ->label('Published')
                    ->sortable()
                    ->format('M d, Y'),

                DateColumn::make('created_at')
                    ->sortable()
                    ->relative()
                    ->toggleable()
                    ->hidden(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->options([
                        'published' => 'Published',
                        'draft' => 'Draft',
                        'archived' => 'Archived',
                    ]),

                TernaryFilter::make('is_published')
                    ->label('Published Status'),
            ])
            ->actions([
                DeleteAction::make('delete'),
            ])
            ->bulkActions([
                BulkAction::make('publish')
                    ->label('Publish Selected')
                    ->icon('check')
                    ->action(fn ($records) =>
                        $records->each->update(['is_published' => true])
                    ),

                BulkAction::make('unpublish')
                    ->label('Unpublish Selected')
                    ->icon('x-mark')
                    ->color('danger')
                    ->action(fn ($records) =>
                        $records->each->update(['is_published' => false])
                    ),
            ]);
    }

    public static function getGloballySearchableAttributes(): array
    {
        return ['title', 'content', 'author.name'];
    }

    public static function canDelete(Model $record): bool
    {
        return auth()->user()->can('delete', $record);
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('resources.creatingTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('resources.creatingSubtitle') }}
    </p>

    <h2 id="generate-resource">{{ t('resources.generatingResource') }}</h2>

    <p>{{ t('resources.generatingResourceText') }}</p>

    <CodeBlock
      language="bash"
      :code="codeGenerateResource"
    />

    <p>{{ t('resources.createsResourceAt') }} <code>app/VoltPanel/Resources/PostResource.php</code>.</p>

    <p>{{ t('resources.specifyModelNamespace') }}</p>

    <CodeBlock
      language="bash"
      :code="codeGenerateWithModel"
    />

    <h2 id="resource-properties">{{ t('resources.resourceProperties') }}</h2>

    <h3 id="model">{{ t('resources.model') }}</h3>

    <p>{{ t('resources.modelText') }}</p>

    <CodeBlock
      language="php"
      :code="codeModel"
    />

    <h3 id="slug">{{ t('resources.urlSlug') }}</h3>

    <p>{{ t('resources.urlSlugText') }}</p>

    <CodeBlock
      language="php"
      :code="codeSlug"
    />

    <h3 id="label">{{ t('resources.labels') }}</h3>

    <p>{{ t('resources.labelsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeLabels"
    />

    <p>{{ t('resources.dynamicLabels') }}</p>

    <CodeBlock
      language="php"
      :code="codeDynamicLabels"
    />

    <h3 id="record-title">{{ t('resources.recordTitle') }}</h3>

    <p>{{ t('resources.recordTitleText') }}</p>

    <CodeBlock
      language="php"
      :code="codeRecordTitle"
    />

    <p>{{ t('resources.recordTitleUsed') }}</p>

    <h2 id="form-configuration">{{ t('resources.formConfiguration') }}</h2>

    <p>{{ t('resources.formConfigurationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeFormConfig"
    />

    <h2 id="table-configuration">{{ t('resources.tableConfiguration') }}</h2>

    <p>{{ t('resources.tableConfigurationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeTableConfig"
    />

    <h2 id="conditional-forms">{{ t('resources.conditionalForms') }}</h2>

    <p>{{ t('resources.conditionalFormsText') }}</p>

    <CodeBlock
      language="php"
      :code="codeConditionalForms"
    />

    <h2 id="pages">{{ t('resources.customizingPages') }}</h2>

    <p>{{ t('resources.customizingPagesText') }}</p>

    <CodeBlock
      language="php"
      :code="codePages"
    />

    <h2 id="lifecycle-hooks">{{ t('resources.lifecycleHooks') }}</h2>

    <p>{{ t('resources.lifecycleHooksText') }}</p>

    <CodeBlock
      language="php"
      :code="codeLifecycleHooks"
    />

    <h2 id="full-example">{{ t('resources.fullResourceExample') }}</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Resources/PostResource.php"
      :code="codeFullExample"
    />

    <Callout type="success">
      {{ t('resources.resourceReadyCallout') }}
    </Callout>
  </div>
</template>
