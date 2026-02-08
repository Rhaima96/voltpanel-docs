<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicUsage = `use Rhaima\\VoltPanel\\Forms\\Components\\FileUpload;

FileUpload::make('attachment')`

const codeImageUpload = `FileUpload::make('avatar')
    ->image()
    ->maxSize(2048)`

const codeStorage = `FileUpload::make('document')
    ->disk('s3')
    ->directory('documents')
    ->visibility('private')`

const codeMultiple = `FileUpload::make('gallery')
    ->multiple()
    ->maxFiles(10)
    ->reorderable()`

const codeFileTypes = `FileUpload::make('document')
    ->acceptedFileTypes(['application/pdf', 'application/msword'])

// Or use helper methods
FileUpload::make('avatar')
    ->image()  // jpg, jpeg, png, gif, svg, webp

FileUpload::make('video')
    ->acceptedFileTypes(['video/mp4', 'video/quicktime'])`

const codeFileSize = `FileUpload::make('upload')
    ->maxSize(1024)  // 1MB in kilobytes`

const codeImageDimensions = `// Image validation is handled through accepted file types
FileUpload::make('banner')
    ->image()
    ->maxSize(5120)  // 5MB max
    ->helperText('Recommended: 1920x1080 pixels')`

const codeAspectRatio = `// Use helperText to guide users on expected dimensions
FileUpload::make('thumbnail')
    ->image()
    ->helperText('Square image recommended (1:1)')

FileUpload::make('cover')
    ->image()
    ->helperText('Widescreen image recommended (16:9)')`

const codeImageEditor = `// Image editing is handled by the frontend component
// when using the image() method
FileUpload::make('photo')
    ->image()
    ->maxSize(5120)`

const codePreview = `FileUpload::make('image')
    ->image()
    ->previewable()`

const codeFilename = `// File names are managed automatically
// Configure the storage directory for organization
FileUpload::make('document')
    ->directory('documents')
    ->disk('public')`

const codeDownload = `FileUpload::make('document')
    ->downloadable()`

const codeValidation = `FileUpload::make('resume')
    ->required()
    ->acceptedFileTypes(['application/pdf'])
    ->maxSize(5120)  // 5MB
    ->rules(['mimes:pdf', 'max:5120'])`

const codeCompleteExample = `use Rhaima\\VoltPanel\\Forms\\Components\\FileUpload;

public static function form(Form $form): Form
{
    return $form->schema([
        // User avatar
        FileUpload::make('avatar')
            ->label('Profile Photo')
            ->image()
            ->disk('public')
            ->directory('avatars')
            ->maxSize(2048),

        // Featured image
        FileUpload::make('featured_image')
            ->label('Featured Image')
            ->image()
            ->disk('public')
            ->directory('posts/featured')
            ->maxSize(5120)
            ->helperText('Recommended: 1200x675 pixels'),

        // Gallery
        FileUpload::make('gallery')
            ->label('Photo Gallery')
            ->image()
            ->multiple()
            ->maxFiles(20)
            ->reorderable()
            ->disk('public')
            ->directory('posts/gallery'),

        // Document upload
        FileUpload::make('documents')
            ->label('Attachments')
            ->multiple()
            ->maxFiles(5)
            ->acceptedFileTypes([
                'application/pdf',
                'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            ])
            ->maxSize(10240)
            ->disk('private')
            ->directory('documents')
            ->downloadable()
            ->previewable(false),

        // Resume (single PDF)
        FileUpload::make('resume')
            ->label('Resume/CV')
            ->acceptedFileTypes(['application/pdf'])
            ->maxSize(5120)
            ->disk('private')
            ->directory('resumes')
            ->downloadable()
            ->helperText('PDF only, max 5MB'),
    ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.fileUploadTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.fileUploadSubtitle') }}
    </p>

    <h2 id="basic-usage">{{ t('forms.fileUpload_basicUsage') }}</h2>

    <CodeBlock
      language="php"
      :code="codeBasicUsage"
    />

    <h2 id="images">{{ t('forms.fileUpload_imageUpload') }}</h2>

    <CodeBlock
      language="php"
      :code="codeImageUpload"
    />

    <h2 id="storage">{{ t('forms.fileUpload_storageConfiguration') }}</h2>

    <CodeBlock
      language="php"
      :code="codeStorage"
    />

    <h2 id="multiple">{{ t('forms.fileUpload_multipleFiles') }}</h2>

    <CodeBlock
      language="php"
      :code="codeMultiple"
    />

    <h2 id="file-types">{{ t('forms.fileUpload_acceptedFileTypes') }}</h2>

    <CodeBlock
      language="php"
      :code="codeFileTypes"
    />

    <h2 id="file-size">{{ t('forms.fileUpload_fileSizeLimits') }}</h2>

    <CodeBlock
      language="php"
      :code="codeFileSize"
    />

    <h2 id="image-dimensions">{{ t('forms.fileUpload_imageDimensions') }}</h2>

    <CodeBlock
      language="php"
      :code="codeImageDimensions"
    />

    <h3 id="aspect-ratio">{{ t('forms.fileUpload_aspectRatio') }}</h3>

    <CodeBlock
      language="php"
      :code="codeAspectRatio"
    />

    <h2 id="image-editor">{{ t('forms.fileUpload_imageEditor') }}</h2>

    <CodeBlock
      language="php"
      :code="codeImageEditor"
    />

    <h2 id="preview">{{ t('forms.fileUpload_previewConfiguration') }}</h2>

    <CodeBlock
      language="php"
      :code="codePreview"
    />

    <h2 id="filename">{{ t('forms.fileUpload_customFilename') }}</h2>

    <CodeBlock
      language="php"
      :code="codeFilename"
    />

    <h2 id="download">{{ t('forms.fileUpload_downloadable') }}</h2>

    <CodeBlock
      language="php"
      :code="codeDownload"
    />

    <h2 id="validation">{{ t('forms.fileUpload_validation') }}</h2>

    <CodeBlock
      language="php"
      :code="codeValidation"
    />

    <h2 id="example">{{ t('forms.fileUpload_completeExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCompleteExample"
    />

    <Callout type="warning" :title="t('forms.fileUpload_storageConfigTitle')">
      {{ t('forms.fileUpload_storageConfigText') }}
    </Callout>
  </div>
</template>
