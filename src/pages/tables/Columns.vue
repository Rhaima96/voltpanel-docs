<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const textColumnCode = `
use Rhaima\\VoltPanel\\Tables\\Columns\\TextColumn;

TextColumn::make('name')
    ->sortable()
    ->searchable()
`

const textLimitCode = `
TextColumn::make('description')
    ->limit(50)
`

const textWrapCode = `
TextColumn::make('description')
    ->wrap()
`

const textCopyableCode = `
TextColumn::make('api_key')
    ->copyable()
`

const textFormatCode = `
// Use formatStateUsing for custom display formatting
TextColumn::make('price')
    ->formatStateUsing(fn (string $state) => '$' . number_format($state / 100, 2))

TextColumn::make('name')
    ->formatStateUsing(fn (string $state) => strtoupper($state))
`

const dateColumnCode = `
use Rhaima\\VoltPanel\\Tables\\Columns\\DateColumn;

DateColumn::make('created_at')
    ->format('F j, Y')       // January 15, 2024
    ->sortable()

DateColumn::make('updated_at')
    ->dateTime()              // Shows date and time
    ->sortable()

DateColumn::make('published_at')
    ->relative()              // 2 days ago
    ->sortable()
`

const booleanColumnCode = `
use Rhaima\\VoltPanel\\Tables\\Columns\\BooleanColumn;

BooleanColumn::make('is_active')
    ->label('Active')

BooleanColumn::make('is_featured')
    ->trueIcon('star')
    ->falseIcon('star')
    ->trueColor('warning')
    ->falseColor('secondary')
`

const badgeColumnCode = `
use Rhaima\\VoltPanel\\Tables\\Columns\\BadgeColumn;

BadgeColumn::make('status')
    ->colors([
        'secondary' => 'draft',
        'warning' => 'pending',
        'success' => 'published',
        'danger' => 'rejected',
    ])
`

const badgeColorsCode = `
// Use a closure for dynamic color mapping
BadgeColumn::make('status')
    ->colors(fn (string $state) => match ($state) {
        'draft' => 'secondary',
        'pending' => 'warning',
        'published' => 'success',
        default => 'secondary',
    })
`

const imageColumnCode = `
use Rhaima\\VoltPanel\\Tables\\Columns\\ImageColumn;

ImageColumn::make('avatar')
    ->circular()
    ->width(40)
    ->height(40)

ImageColumn::make('featured_image')
    ->width(60)
    ->height(60)
`

const iconColumnCode = `
use Rhaima\\VoltPanel\\Tables\\Columns\\IconColumn;

IconColumn::make('status')
    ->icons([
        'pencil' => 'draft',
        'clock' => 'reviewing',
        'check-circle' => 'published',
    ])
    ->colors([
        'secondary' => 'draft',
        'warning' => 'reviewing',
        'success' => 'published',
    ])
    ->size('md')
`

const alignmentCode = `
TextColumn::make('price')
    ->alignRight()

TextColumn::make('status')
    ->alignCenter()
`

const toggleableCode = `
DateColumn::make('created_at')
    ->toggleable()

// Hide column by default (users can toggle it visible)
DateColumn::make('updated_at')
    ->toggleable()
    ->hidden()
`

const hiddenCode = `
// Conditionally hide columns
TextColumn::make('secret_field')
    ->hidden()

TextColumn::make('internal_notes')
    ->hidden()
`

const completeExampleCode = `
public static function table(Table $table): Table
{
    return $table->columns([
        TextColumn::make('id')
            ->sortable(),

        ImageColumn::make('avatar')
            ->label('')
            ->circular()
            ->width(36)
            ->height(36),

        TextColumn::make('name')
            ->sortable()
            ->searchable(),

        TextColumn::make('email')
            ->sortable()
            ->searchable()
            ->copyable(),

        BadgeColumn::make('role')
            ->colors([
                'danger' => 'admin',
                'warning' => 'moderator',
                'primary' => 'user',
            ]),

        BooleanColumn::make('is_active')
            ->label('Active')
            ->sortable(),

        TextColumn::make('posts_count')
            ->label('Posts')
            ->sortable()
            ->alignCenter(),

        DateColumn::make('last_login_at')
            ->label('Last Login')
            ->relative()
            ->sortable(),

        DateColumn::make('created_at')
            ->label('Joined')
            ->format('M Y')
            ->sortable()
            ->toggleable()
            ->hidden(),
    ]);
}
`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('tables.columnsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('tables.columnsSubtitle') }}
    </p>

    <h2 id="text-column">{{ t('tables.textColumnHeading') }}</h2>

    <p>{{ t('tables.textColumnText') }}</p>

    <CodeBlock
      language="php"
      :code="textColumnCode"
    />

    <h3 id="text-limit">{{ t('tables.limitLengthHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="textLimitCode"
    />

    <h3 id="text-wrap">{{ t('tables.wordWrapHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="textWrapCode"
    />

    <h3 id="text-copyable">{{ t('tables.copyableHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="textCopyableCode"
    />

    <h3 id="text-format">{{ t('tables.customFormattingHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="textFormatCode"
    />

    <h2 id="date-column">{{ t('tables.dateColumnHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="dateColumnCode"
    />

    <h3 id="date-formats">{{ t('tables.dateFormatOptionsHeading') }}</h3>

    <table>
      <thead>
        <tr>
          <th>{{ t('tables.methodHeader') }}</th>
          <th>{{ t('tables.outputExampleHeader') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><code>format('F j, Y')</code></td><td>January 15, 2024</td></tr>
        <tr><td><code>format('M d, Y')</code></td><td>Jan 15, 2024</td></tr>
        <tr><td><code>dateTime()</code></td><td>Jan 15, 2024 14:30</td></tr>
        <tr><td><code>relative()</code></td><td>2 days ago</td></tr>
        <tr><td><code>time()</code></td><td>14:30:00</td></tr>
      </tbody>
    </table>

    <h2 id="boolean-column">{{ t('tables.booleanColumnHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="booleanColumnCode"
    />

    <h2 id="badge-column">{{ t('tables.badgeColumnHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="badgeColumnCode"
    />

    <h3 id="badge-colors">{{ t('tables.badgeWithIconsHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="badgeColorsCode"
    />

    <h2 id="image-column">{{ t('tables.imageColumnHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="imageColumnCode"
    />

    <h2 id="icon-column">{{ t('tables.iconColumnHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="iconColumnCode"
    />

    <h2 id="common-methods">{{ t('tables.commonColumnMethodsHeading') }}</h2>

    <h3 id="alignment">{{ t('tables.alignmentHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="alignmentCode"
    />

    <h3 id="visibility">{{ t('tables.toggleableHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="toggleableCode"
    />

    <h3 id="hidden">{{ t('tables.conditionalVisibilityHeading') }}</h3>

    <CodeBlock
      language="php"
      :code="hiddenCode"
    />

    <h2 id="example">{{ t('tables.columnsCompleteExampleHeading') }}</h2>

    <CodeBlock
      language="php"
      :code="completeExampleCode"
    />
  </div>
</template>
