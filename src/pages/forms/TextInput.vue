<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicUsage = `use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;

TextInput::make('name')`

const codeEmail = `TextInput::make('email')
    ->email()
    ->required()`

const codePassword = `TextInput::make('password')
    ->password()
    ->required()`

const codeNumber = `TextInput::make('quantity')
    ->number()
    ->min(1)
    ->max(100)`

const codeTel = `TextInput::make('phone')
    ->tel()
    ->regex('/^[+]?[0-9]{10,15}$/')`

const codeUrl = `TextInput::make('website')
    ->url()
    ->placeholder('https://example.com')`

const codeValidation = `TextInput::make('username')
    ->required()
    ->minLength(3)
    ->maxLength(20)
    ->rules(['alpha_dash'])  // Letters, numbers, dashes, underscores
    ->unique(table: 'users', column: 'username', ignoreId: true)`

const codePrefix = `// Use helperText or placeholder to show expected format
TextInput::make('domain')
    ->placeholder('example.com')
    ->helperText('Enter domain without https://')

TextInput::make('twitter')
    ->placeholder('@username')`

const codeSuffix = `TextInput::make('price')
    ->number()
    ->helperText('Price in USD')

TextInput::make('weight')
    ->number()
    ->helperText('Weight in kg')`

const codeMasking = `// Use regex validation for input format enforcement
TextInput::make('phone')
    ->tel()
    ->regex('/^\\(\\d{3}\\) \\d{3}-\\d{4}$/', 'Phone format: (999) 999-9999')

TextInput::make('credit_card')
    ->regex('/^\\d{4} \\d{4} \\d{4} \\d{4}$/', 'Card format: 9999 9999 9999 9999')`

const codeAutocomplete = `// Use placeholder and helperText for user guidance
TextInput::make('email')
    ->email()
    ->placeholder('you@example.com')

TextInput::make('address')
    ->placeholder('123 Main Street')
    ->helperText('Enter your street address')`

const codeDatalist = `// Use Select component for predefined options
Select::make('browser')
    ->options([
        'chrome' => 'Chrome',
        'firefox' => 'Firefox',
        'safari' => 'Safari',
        'edge' => 'Edge',
        'opera' => 'Opera',
    ])
    ->searchable()`

const codeLive = `// Use field dependencies for reactive behavior
TextInput::make('title')
    ->required(),

TextInput::make('slug')
    ->dependsOn('title')
    ->helperText('Auto-generated from title')`

const codeCompleteExample = `use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;

// User registration form
public static function form(Form $form): Form
{
    return $form->schema([
        TextInput::make('name')
            ->label('Full Name')
            ->required()
            ->maxLength(255)
            ->placeholder('John Doe'),

        TextInput::make('email')
            ->label('Email Address')
            ->email()
            ->required()
            ->unique(table: 'users', ignoreId: true),

        TextInput::make('username')
            ->required()
            ->minLength(3)
            ->maxLength(20)
            ->rules(['alpha_dash'])
            ->unique(table: 'users', ignoreId: true)
            ->helperText('Letters, numbers, dashes, and underscores only'),

        TextInput::make('phone')
            ->tel()
            ->regex('/^[+]?[0-9]{10,15}$/'),

        TextInput::make('website')
            ->url()
            ->placeholder('https://example.com'),

        TextInput::make('password')
            ->password()
            ->requiredOnCreate()
            ->min(8),

        TextInput::make('password_confirmation')
            ->password()
            ->requiredOnCreate()
            ->confirmed(),
    ]);
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.textInputTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.textInputSubtitle') }}
    </p>

    <h2 id="basic-usage">{{ t('forms.textInput_basicUsage') }}</h2>

    <CodeBlock
      language="php"
      :code="codeBasicUsage"
    />

    <h2 id="input-types">{{ t('forms.textInput_inputTypes') }}</h2>

    <h3 id="email">{{ t('forms.textInput_email') }}</h3>

    <CodeBlock
      language="php"
      :code="codeEmail"
    />

    <h3 id="password">{{ t('forms.textInput_password') }}</h3>

    <CodeBlock
      language="php"
      :code="codePassword"
    />

    <h3 id="number">{{ t('forms.textInput_number') }}</h3>

    <CodeBlock
      language="php"
      :code="codeNumber"
    />

    <h3 id="tel">{{ t('forms.textInput_telephone') }}</h3>

    <CodeBlock
      language="php"
      :code="codeTel"
    />

    <h3 id="url">{{ t('forms.textInput_url') }}</h3>

    <CodeBlock
      language="php"
      :code="codeUrl"
    />

    <h2 id="validation">{{ t('forms.textInput_validation') }}</h2>

    <CodeBlock
      language="php"
      :code="codeValidation"
    />

    <h3 id="available-validations">{{ t('forms.textInput_availableValidationMethods') }}</h3>

    <table>
      <thead>
        <tr>
          <th>{{ t('forms.textInput_methodHeader') }}</th>
          <th>{{ t('forms.textInput_descriptionHeader') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>required()</code></td>
          <td>{{ t('forms.textInput_requiredDesc') }}</td>
        </tr>
        <tr>
          <td><code>minLength(int)</code></td>
          <td>{{ t('forms.textInput_minLengthDesc') }}</td>
        </tr>
        <tr>
          <td><code>maxLength(int)</code></td>
          <td>{{ t('forms.textInput_maxLengthDesc') }}</td>
        </tr>
        <tr>
          <td><code>email()</code></td>
          <td>{{ t('forms.textInput_emailDesc') }}</td>
        </tr>
        <tr>
          <td><code>url()</code></td>
          <td>{{ t('forms.textInput_urlDesc') }}</td>
        </tr>
        <tr>
          <td><code>min(int)</code></td>
          <td>{{ t('forms.textInput_numericDesc') }}</td>
        </tr>
        <tr>
          <td><code>max(int)</code></td>
          <td>{{ t('forms.textInput_integerDesc') }}</td>
        </tr>
        <tr>
          <td><code>between(min, max)</code></td>
          <td>{{ t('forms.textInput_alphaDesc') }}</td>
        </tr>
        <tr>
          <td><code>confirmed()</code></td>
          <td>{{ t('forms.textInput_alphaDashDesc') }}</td>
        </tr>
        <tr>
          <td><code>rules(array)</code></td>
          <td>{{ t('forms.textInput_alphaNumDesc') }}</td>
        </tr>
        <tr>
          <td><code>regex(pattern)</code></td>
          <td>{{ t('forms.textInput_regexDesc') }}</td>
        </tr>
        <tr>
          <td><code>unique(table, column)</code></td>
          <td>{{ t('forms.textInput_uniqueDesc') }}</td>
        </tr>
        <tr>
          <td><code>exists(table, column)</code></td>
          <td>{{ t('forms.textInput_existsDesc') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="affixes">{{ t('forms.textInput_prefixesSuffixes') }}</h2>

    <h3 id="prefix">{{ t('forms.textInput_prefix') }}</h3>

    <CodeBlock
      language="php"
      :code="codePrefix"
    />

    <h3 id="suffix">{{ t('forms.textInput_suffix') }}</h3>

    <CodeBlock
      language="php"
      :code="codeSuffix"
    />

    <h2 id="masking">{{ t('forms.textInput_inputMasking') }}</h2>

    <CodeBlock
      language="php"
      :code="codeMasking"
    />

    <h2 id="autocomplete">{{ t('forms.textInput_autocomplete') }}</h2>

    <CodeBlock
      language="php"
      :code="codeAutocomplete"
    />

    <h2 id="datalist">{{ t('forms.textInput_datalist') }}</h2>

    <CodeBlock
      language="php"
      :code="codeDatalist"
    />

    <h2 id="live">{{ t('forms.textInput_liveUpdates') }}</h2>

    <CodeBlock
      language="php"
      :code="codeLive"
    />

    <h2 id="example">{{ t('forms.textInput_completeExample') }}</h2>

    <CodeBlock
      language="php"
      :code="codeCompleteExample"
    />
  </div>
</template>
