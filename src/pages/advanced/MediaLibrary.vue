<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeConfiguration = `'media' => [
    'enabled' => true,
    'table_name' => 'media',
    'disk' => 'public',
    'path' => 'media',
],`

const codeFileUpload = `use Rhaima\\VoltPanel\\Forms\\Components\\FileUpload;

// Basic file upload
FileUpload::make('document')
    ->disk('public')
    ->directory('documents')

// Image upload
FileUpload::make('avatar')
    ->image()
    ->disk('public')
    ->directory('avatars')

// Multiple files
FileUpload::make('gallery')
    ->multiple()
    ->image()
    ->maxFiles(10)
    ->directory('gallery')

// With reordering and download
FileUpload::make('attachments')
    ->multiple()
    ->reorderable()
    ->downloadable()
    ->previewable()
    ->directory('attachments')`

const codeValidation = `FileUpload::make('document')
    ->acceptedFileTypes(['application/pdf', 'application/msword'])
    ->maxSize(10240)   // Max size in KB
    ->maxFiles(5)
    ->disk('public')
    ->visibility('public')`

const codeMediaModel = `use Rhaima\\VoltPanel\\Media\\MediaLibrary;
use Rhaima\\VoltPanel\\Models\\Media;

// MediaLibrary is an instance-based service
$library = app(MediaLibrary::class);

// Upload a file
$media = $library->upload(
    file: $request->file('document'),
    collection: 'documents'
);

// Upload with metadata
$media = $library->upload(
    file: $request->file('photo'),
    collection: 'photos',
    metadata: ['alt' => 'Profile photo', 'caption' => 'Team event']
);

// Upload multiple files
$mediaItems = $library->uploadMultiple(
    files: $request->file('files'),
    collection: 'attachments'
);

// Get media URL
$url = $media->getUrl();

// Get temporary URL (for private disks)
$tempUrl = $media->getTemporaryUrl(minutes: 30);

// Delete media (pass the media ID)
$library->delete($media->id);`

const codeCollections = `use Rhaima\\VoltPanel\\Models\\Media;

$library = app(MediaLibrary::class);

// Get all media in a collection for the current user
$documents = $library->getMediaByCollection('documents');

// Query media directly
$images = Media::where('collection', 'photos')
    ->where('user_id', auth()->id())
    ->latest()
    ->get();

// Check media type
$media->isImage();    // true if mime_type starts with 'image/'
$media->isVideo();    // true if mime_type starts with 'video/'
$media->isDocument(); // true for PDF, Word, Excel files`

const codeMediaProperties = `$media = Media::first();

// Available properties
$media->filename;           // Generated unique filename
$media->original_filename;  // Original uploaded filename
$media->path;               // Storage path
$media->disk;               // Storage disk
$media->mime_type;          // MIME type
$media->size;               // File size in bytes
$media->collection;         // Collection name
$media->metadata;           // Custom metadata (array)
$media->user_id;            // Uploader's user ID
$media->created_at;         // Upload date

// Methods
$media->getUrl();                   // Public URL
$media->getTemporaryUrl(minutes: 5); // Temporary signed URL
$media->isImage();                  // Type check
$media->isVideo();
$media->isDocument();
$media->user;                       // Uploader (BelongsTo)`

const codeDirectUpload = `public function upload(Request $request)
{
    $request->validate([
        'file' => 'required|file|max:10240',
    ]);

    $library = app(\\Rhaima\\VoltPanel\\Media\\MediaLibrary::class);

    $media = $library->upload(
        file: $request->file('file'),
        collection: $request->input('collection', 'uploads')
    );

    return response()->json([
        'id' => $media->id,
        'url' => $media->getUrl(),
        'name' => $media->filename,
    ]);
}`

const codeRichEditor = `RichEditor::make('content')
    ->fileAttachmentsDisk('public')
    ->fileAttachmentsDirectory('editor-uploads')
    ->fileAttachmentsVisibility('public')`

const codeDisplaying = `// In table columns
ImageColumn::make('avatar')
    ->width(100)
    ->height(100)
    ->circular()

// Get URL in code
$url = $media->getUrl();`

const codeCleanup = `use Rhaima\\VoltPanel\\Models\\Media;

// Delete old unassigned media
$library = app(\\Rhaima\\VoltPanel\\Media\\MediaLibrary::class);

Media::where('created_at', '<', now()->subDays(7))
    ->where('collection', 'temp')
    ->each(fn ($media) => $library->delete($media->id));`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.mediaLibraryTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.mediaLibrarySubtitle') }}
    </p>

    <h2 id="introduction">{{ t('advanced.mediaLibraryIntroHeading') }}</h2>

    <p>{{ t('advanced.mediaLibraryIntroText') }}</p>

    <h2 id="configuration">{{ t('advanced.mediaLibraryConfigHeading') }}</h2>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeConfiguration" />

    <h2 id="file-upload">{{ t('advanced.mediaLibraryFileUploadHeading') }}</h2>

    <CodeBlock language="php" :code="codeFileUpload" />

    <h2 id="validation">{{ t('advanced.mediaLibraryValidationHeading') }}</h2>

    <CodeBlock language="php" :code="codeValidation" />

    <h2 id="media-model">{{ t('advanced.mediaLibraryMediaModelHeading') }}</h2>

    <CodeBlock language="php" :code="codeMediaModel" />

    <h2 id="collections">{{ t('advanced.mediaLibraryCollectionsHeading') }}</h2>

    <p>{{ t('advanced.mediaLibraryCollectionsText') }}</p>

    <CodeBlock language="php" :code="codeCollections" />

    <h2 id="media-properties">{{ t('advanced.mediaLibraryDisplayingHeading') }}</h2>

    <CodeBlock language="php" :code="codeMediaProperties" />

    <h2 id="direct-upload">{{ t('advanced.mediaLibraryDirectUploadHeading') }}</h2>

    <CodeBlock language="php" :code="codeDirectUpload" />

    <h2 id="rich-editor">{{ t('advanced.mediaLibraryRichEditorHeading') }}</h2>

    <p>{{ t('advanced.mediaLibraryRichEditorText') }}</p>

    <CodeBlock language="php" :code="codeRichEditor" />

    <h2 id="displaying">{{ t('advanced.mediaLibraryDisplayingHeading') }}</h2>

    <CodeBlock language="php" :code="codeDisplaying" />

    <h2 id="cleanup">{{ t('advanced.mediaLibraryCleanupHeading') }}</h2>

    <CodeBlock language="php" :code="codeCleanup" />

    <Callout type="info">
      {{ t('advanced.mediaLibraryCallout', { code: 'php artisan storage:link' }) }}
    </Callout>
  </div>
</template>
