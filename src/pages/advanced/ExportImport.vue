<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeExportAction = `use Rhaima\\VoltPanel\\Actions\\ExportAction;

return $table
    ->columns([...])
    ->bulkActions([
        // Default CSV export
        new ExportAction(),

        // Or XLSX export with custom filename
        (new ExportAction())
            ->xlsx()
            ->fileName('posts-export'),
    ])`

const codeCustomExporter = `<?php

namespace App\\VoltPanel\\Exporters;

use App\\Models\\Post;
use Rhaima\\VoltPanel\\Export\\Exporter;

class PostExporter extends Exporter
{
    protected static ?string $model = Post::class;

    public static function getColumns(): array
    {
        return [
            'id' => 'ID',
            'title' => 'Title',
            'author.name' => 'Author',
            'category.name' => 'Category',
            'status' => 'Status',
            'views' => 'Views',
            'created_at' => 'Created At',
            'published_at' => 'Published At',
        ];
    }
}`

const codeUsingExporter = `use App\\VoltPanel\\Exporters\\PostExporter;

// Run an export programmatically
PostExporter::make()
    ->fileName('posts-' . now()->format('Y-m-d'))
    ->modifyQuery(fn ($query) => $query->with(['author', 'category'])->latest())
    ->format('csv')
    ->export()`

const codeCsvExport = `// CSV export (default format)
(new ExportAction())->csv()

// Or explicitly set format
(new ExportAction())->format('csv')`

const codeExcelExport = `// XLSX export
(new ExportAction())->xlsx()

// Or explicitly set format
(new ExportAction())->format('xlsx')`

const codePdfExport = `// PDF export (uses Dompdf)
(new ExportAction())->format('pdf')`

const codeImportAction = `use Rhaima\\VoltPanel\\Actions\\ImportAction;

return $table
    ->columns([...])
    ->actions([
        (new ImportAction())
            ->acceptedFileTypes(['.csv', '.xlsx']),
    ])`

const codeCustomImporter = `<?php

namespace App\\VoltPanel\\Importers;

use App\\Models\\Post;
use Rhaima\\VoltPanel\\Import\\Importer;

class PostImporter extends Importer
{
    protected static ?string $model = Post::class;

    public static function getColumns(): array
    {
        return [
            'title' => 'Title',
            'content' => 'Content',
            'author_email' => 'Author Email',
            'category_name' => 'Category',
            'status' => 'Status',
        ];
    }
}`

const codeUpdateExisting = `// Update existing records based on a unique column
(new ImportAction())
    ->updateExisting(true, 'slug')
    ->acceptedFileTypes(['.csv', '.xlsx'])`

const codeExporterHooks = `PostExporter::make()
    ->beforeExport(function ($records) {
        // Run before export starts
        logger('Starting export of ' . $records->count() . ' records');
    })
    ->afterExport(function ($filePath) {
        // Run after export completes
        logger('Export saved to: ' . $filePath);
    })
    ->export()`

const codeScheduledExports = `use Rhaima\\VoltPanel\\Scheduling\\ExportScheduler;

$scheduler = new ExportScheduler();

$scheduler->schedule(
    resource: PostResource::class,
    frequency: 'daily',       // daily, weekly, monthly
    format: 'xlsx',
    recipients: ['reports@example.com'],
);`

const codeConfiguration = `'import_export' => [
    'enabled' => true,
    'chunk_size' => 1000,
    'queue_exports' => false,
    'queue_imports' => false,
],`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.exportImportTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.exportImportSubtitle') }}
    </p>

    <h2 id="exporting">{{ t('advanced.exportingHeading') }}</h2>

    <h3 id="export-action">{{ t('advanced.exportActionHeading') }}</h3>

    <p>{{ t('advanced.exportActionText') }}</p>

    <CodeBlock language="php" :code="codeExportAction" />

    <h3 id="custom-exporter">{{ t('advanced.customExporterHeading') }}</h3>

    <CodeBlock language="php" filename="app/VoltPanel/Exporters/PostExporter.php" :code="codeCustomExporter" />

    <h3 id="using-exporter">{{ t('advanced.usingExporterHeading') }}</h3>

    <CodeBlock language="php" :code="codeUsingExporter" />

    <h2 id="export-formats">{{ t('advanced.exportFormatsHeading') }}</h2>

    <h3 id="csv-export">{{ t('advanced.csvExportHeading') }}</h3>

    <CodeBlock language="php" :code="codeCsvExport" />

    <h3 id="excel-export">{{ t('advanced.excelExportHeading') }}</h3>

    <CodeBlock language="php" :code="codeExcelExport" />

    <h3 id="pdf-export">{{ t('advanced.pdfExportHeading') }}</h3>

    <CodeBlock language="php" :code="codePdfExport" />

    <h2 id="exporter-hooks">{{ t('advanced.exportingHeading') }} Hooks</h2>

    <CodeBlock language="php" :code="codeExporterHooks" />

    <h2 id="importing">{{ t('advanced.importingHeading') }}</h2>

    <h3 id="import-action">{{ t('advanced.importActionHeading') }}</h3>

    <CodeBlock language="php" :code="codeImportAction" />

    <h3 id="custom-importer">{{ t('advanced.customImporterHeading') }}</h3>

    <CodeBlock language="php" filename="app/VoltPanel/Importers/PostImporter.php" :code="codeCustomImporter" />

    <h2 id="update-existing">{{ t('advanced.updateExistingHeading') }}</h2>

    <CodeBlock language="php" :code="codeUpdateExisting" />

    <h2 id="scheduled-exports">{{ t('advanced.scheduledExportsHeading') }}</h2>

    <CodeBlock language="php" :code="codeScheduledExports" />

    <h2 id="configuration">{{ t('advanced.exportImportConfigHeading') }}</h2>

    <CodeBlock language="php" filename="config/voltpanel.php" :code="codeConfiguration" />

    <Callout type="warning">
      {{ t('advanced.exportImportCallout', { code: 'queue_exports' }) }}
    </Callout>
  </div>
</template>
