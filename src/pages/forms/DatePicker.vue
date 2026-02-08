<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicUsage = `use Rhaima\\VoltPanel\\Forms\\Components\\DatePicker;

DatePicker::make('birth_date')`

const codeDateTimePicker = `use Rhaima\\VoltPanel\\Forms\\Components\\DateTimePicker;

DateTimePicker::make('published_at')`

const codeFormat = `DatePicker::make('event_date')
    ->displayFormat('d/m/Y')  // Display format (UI)
    ->format('Y-m-d')         // Storage format (database)`

const codeMinMax = `DatePicker::make('start_date')
    ->minDate(now())
    ->maxDate(now()->addYear())`

const codeWithTime = `// DatePicker can also show time
DatePicker::make('event_date')
    ->withTime()  // Adds time picker`

const codeTime = `DateTimePicker::make('meeting_time')
    ->seconds(false)  // Hide seconds
    ->step(900)       // 15-minute intervals (in seconds)`

const codeRange = `DatePicker::make('start_date'),

DatePicker::make('end_date')
    ->dependsOn('start_date')`

const codeCompleteExample = `use Rhaima\\VoltPanel\\Forms\\Components\\DatePicker;
use Rhaima\\VoltPanel\\Forms\\Components\\DateTimePicker;

public static function form(Form $form): Form
{
    return $form->schema([
        // Birth date (past dates only)
        DatePicker::make('birth_date')
            ->label('Date of Birth')
            ->required()
            ->maxDate(now()->subYears(18))
            ->displayFormat('F j, Y'),

        // Event scheduling
        DateTimePicker::make('event_start')
            ->label('Event Start')
            ->required()
            ->minDate(now())
            ->step(900),

        DateTimePicker::make('event_end')
            ->label('Event End')
            ->required()
            ->dependsOn('event_start'),

        // Publishing schedule
        DateTimePicker::make('published_at')
            ->label('Publish At')
            ->seconds(false)
            ->default(now())
            ->helperText('Set the publication date and time'),

        // Expiration date
        DatePicker::make('expires_at')
            ->label('Expiration Date')
            ->dependsOn('published_at')
            ->displayFormat('M d, Y'),
    ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.datePickerTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.datePickerSubtitle') }}
    </p>

    <h2 id="basic-usage">{{ t('forms.datePicker_basicUsage') }}</h2>

    <CodeBlock
      language="php"
      :code="codeBasicUsage"
    />

    <h2 id="datetime">{{ t('forms.datePicker_dateTimePicker') }}</h2>

    <CodeBlock
      language="php"
      :code="codeDateTimePicker"
    />

    <h2 id="format">{{ t('forms.datePicker_displayFormat') }}</h2>

    <CodeBlock
      language="php"
      :code="codeFormat"
    />

    <h2 id="constraints">{{ t('forms.datePicker_dateConstraints') }}</h2>

    <h3 id="min-max">{{ t('forms.datePicker_minMaxDate') }}</h3>

    <CodeBlock
      language="php"
      :code="codeMinMax"
    />

    <h3 id="with-time">{{ t('forms.datePicker_disabledDates') }}</h3>

    <CodeBlock
      language="php"
      :code="codeWithTime"
    />

    <h2 id="time">{{ t('forms.datePicker_timeOptions') }}</h2>

    <CodeBlock
      language="php"
      :code="codeTime"
    />

    <h2 id="range">{{ t('forms.datePicker_dateRange') }}</h2>

    <CodeBlock
      language="php"
      :code="codeRange"
    />

    <h2 id="example">{{ t('forms.datePicker_completeExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCompleteExample"
    />
  </div>
</template>
