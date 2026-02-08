<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeBasicForm = `use Rhaima\\VoltPanel\\Forms\\Form;
use Rhaima\\VoltPanel\\Forms\\Components\\TextInput;
use Rhaima\\VoltPanel\\Forms\\Components\\Textarea;

public static function form(Form $form): Form
{
    return $form->schema([
        TextInput::make('name')
            ->required()
            ->maxLength(255),

        TextInput::make('email')
            ->email()
            ->required(),

        Textarea::make('bio')
            ->rows(4),
    ]);
}`

const codeLabel = `TextInput::make('first_name')
    ->label('First Name')`

const codePlaceholder = `TextInput::make('email')
    ->placeholder('you@example.com')`

const codeHelperText = `TextInput::make('slug')
    ->helperText('URL-friendly version of the title')`

const codeHint = `TextInput::make('password')
    ->helperText('Minimum 8 characters')`

const codeDefault = `Select::make('status')
    ->default('draft')

DatePicker::make('published_at')
    ->default(now())`

const codeDisabled = `TextInput::make('email')
    ->disabled()

// Or conditionally
TextInput::make('email')
    ->disabled(fn () => ! auth()->user()->isAdmin())`

const codeReadOnly = `TextInput::make('created_at')
    ->disabled()`

const codeValidation = `TextInput::make('email')
    ->required()
    ->email()
    ->unique(table: 'users', ignoreId: true)
    ->max(255)

TextInput::make('age')
    ->number()
    ->min(18)
    ->max(120)

TextInput::make('website')
    ->url()`

const codeCustomRules = `TextInput::make('username')
    ->rules(['alpha_dash', 'min:3', 'max:20'])

// Or with closure
TextInput::make('code')
    ->rules([
        fn () => function (string $attribute, $value, Closure $fail) {
            if (! preg_match('/^[A-Z]{3}-[0-9]{4}$/', $value)) {
                $fail('The code format is invalid.');
            }
        },
    ])`

const codeVisibility = `Toggle::make('is_featured')
    ->label('Feature this post'),

DatePicker::make('featured_until')
    ->visibleWhen('is_featured', true)`

const codeRequiredIf = `TextInput::make('company_name')
    ->requiredWhen('account_type', 'business')

TextInput::make('vat_number')
    ->requiredWhen('company_name', true, 'filled')`

const codeLiveUpdates = `// Use field dependencies to react to changes
TextInput::make('title')
    ->required(),

TextInput::make('slug')
    ->dependsOn('title')
    ->helperText('Auto-generated from title')`

const codeFieldDependencies = `Select::make('country')
    ->options(Country::pluck('name', 'id')),

Select::make('state')
    ->options(fn ($get) =>
        State::where('country_id', $get('country'))->pluck('name', 'id')
    )
    ->visibleWhen('country', true, 'filled')
    ->dependsOn('country')`

const codeCreateEditContext = `TextInput::make('password')
    ->password()
    ->requiredOnCreate()
    ->helperText('Leave empty to keep current password on edit')`

const codeDehydration = `// Use Eloquent mutators in your model for data transformation
// In your model:
protected function password(): Attribute
{
    return Attribute::make(
        set: fn ($value) => Hash::make($value),
    );
}

protected function price(): Attribute
{
    return Attribute::make(
        set: fn ($value) => $value * 100,  // Store as cents
    );
}`

const codeHydration = `// Use Eloquent accessors/mutators in your model
// In your model:
protected function price(): Attribute
{
    return Attribute::make(
        get: fn ($value) => $value / 100,  // Display as dollars
        set: fn ($value) => $value * 100,  // Store as cents
    );
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('forms.overviewTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('forms.overviewSubtitle') }}
    </p>

    <h2 id="introduction">{{ t('forms.overview_introduction') }}</h2>

    <p>
      {{ t('forms.overview_introText') }}
    </p>

    <h2 id="basic-form">{{ t('forms.overview_basicForm') }}</h2>

    <p>{{ t('forms.overview_basicFormText') }}</p>

    <CodeBlock
      language="php"
      :code="codeBasicForm"
    />

    <h2 id="available-components">{{ t('forms.overview_availableComponents') }}</h2>

    <table>
      <thead>
        <tr>
          <th>{{ t('forms.overview_componentHeader') }}</th>
          <th>{{ t('forms.overview_descriptionHeader') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><router-link to="/docs/forms/text-input">TextInput</router-link></td>
          <td>{{ t('forms.overview_textInputDesc') }}</td>
        </tr>
        <tr>
          <td>Textarea</td>
          <td>{{ t('forms.overview_textareaDesc') }}</td>
        </tr>
        <tr>
          <td><router-link to="/docs/forms/select">Select</router-link></td>
          <td>{{ t('forms.overview_selectDesc') }}</td>
        </tr>
        <tr>
          <td>Select (multiple)</td>
          <td>{{ t('forms.overview_multiSelectDesc') }}</td>
        </tr>
        <tr>
          <td>Checkbox</td>
          <td>{{ t('forms.overview_checkboxDesc') }}</td>
        </tr>
        <tr>
          <td>Toggle</td>
          <td>{{ t('forms.overview_toggleDesc') }}</td>
        </tr>
        <tr>
          <td>Radio</td>
          <td>{{ t('forms.overview_radioDesc') }}</td>
        </tr>
        <tr>
          <td><router-link to="/docs/forms/date-picker">DatePicker</router-link></td>
          <td>{{ t('forms.overview_datePickerDesc') }}</td>
        </tr>
        <tr>
          <td>DateTimePicker</td>
          <td>{{ t('forms.overview_dateTimePickerDesc') }}</td>
        </tr>
        <tr>
          <td>ColorPicker</td>
          <td>{{ t('forms.overview_colorPickerDesc') }}</td>
        </tr>
        <tr>
          <td><router-link to="/docs/forms/file-upload">FileUpload</router-link></td>
          <td>{{ t('forms.overview_fileUploadDesc') }}</td>
        </tr>
        <tr>
          <td><router-link to="/docs/forms/rich-editor">RichEditor</router-link></td>
          <td>{{ t('forms.overview_richEditorDesc') }}</td>
        </tr>
        <tr>
          <td>Hidden</td>
          <td>{{ t('forms.overview_hiddenDesc') }}</td>
        </tr>
      </tbody>
    </table>

    <h2 id="common-methods">{{ t('forms.overview_commonMethods') }}</h2>

    <p>{{ t('forms.overview_commonMethodsText') }}</p>

    <h3 id="label">{{ t('forms.overview_label') }}</h3>

    <CodeBlock
      language="php"
      :code="codeLabel"
    />

    <h3 id="placeholder">{{ t('forms.overview_placeholder') }}</h3>

    <CodeBlock
      language="php"
      :code="codePlaceholder"
    />

    <h3 id="helper-text">{{ t('forms.overview_helperText') }}</h3>

    <CodeBlock
      language="php"
      :code="codeHelperText"
    />

    <h3 id="hint">{{ t('forms.overview_hint') }}</h3>

    <CodeBlock
      language="php"
      :code="codeHint"
    />

    <h3 id="default">{{ t('forms.overview_defaultValue') }}</h3>

    <CodeBlock
      language="php"
      :code="codeDefault"
    />

    <h3 id="disabled">{{ t('forms.overview_disabledState') }}</h3>

    <CodeBlock
      language="php"
      :code="codeDisabled"
    />

    <h3 id="readonly">{{ t('forms.overview_readOnly') }}</h3>

    <CodeBlock
      language="php"
      :code="codeReadOnly"
    />

    <h2 id="validation">{{ t('forms.overview_validation') }}</h2>

    <p>{{ t('forms.overview_validationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeValidation"
    />

    <h3 id="custom-rules">{{ t('forms.overview_customValidationRules') }}</h3>

    <CodeBlock
      language="php"
      :code="codeCustomRules"
    />

    <h2 id="conditional">{{ t('forms.overview_conditionalFields') }}</h2>

    <h3 id="visibility">{{ t('forms.overview_conditionalVisibility') }}</h3>

    <CodeBlock
      language="php"
      :code="codeVisibility"
    />

    <h3 id="required-if">{{ t('forms.overview_conditionalRequired') }}</h3>

    <CodeBlock
      language="php"
      :code="codeRequiredIf"
    />

    <h3 id="live-updates">{{ t('forms.overview_liveUpdates') }}</h3>

    <p>{{ t('forms.overview_liveUpdatesText') }}</p>

    <CodeBlock
      language="php"
      :code="codeLiveUpdates"
    />

    <h2 id="field-dependencies">{{ t('forms.overview_fieldDependencies') }}</h2>

    <p>{{ t('forms.overview_fieldDependenciesText') }}</p>

    <CodeBlock
      language="php"
      :code="codeFieldDependencies"
    />

    <h2 id="create-edit">{{ t('forms.overview_createEditContext') }}</h2>

    <p>{{ t('forms.overview_createEditContextText') }}</p>

    <CodeBlock
      language="php"
      :code="codeCreateEditContext"
    />

    <h2 id="dehydration">{{ t('forms.overview_dehydration') }}</h2>

    <p>{{ t('forms.overview_dehydrationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeDehydration"
    />

    <h2 id="hydration">{{ t('forms.overview_hydration') }}</h2>

    <p>{{ t('forms.overview_hydrationText') }}</p>

    <CodeBlock
      language="php"
      :code="codeHydration"
    />

    <Callout type="info">
      {{ t('forms.overview_callout') }}
    </Callout>

    <h2 id="next-steps">{{ t('forms.overview_nextSteps') }}</h2>

    <ul>
      <li><router-link to="/docs/forms/text-input">{{ t('forms.textInputTitle') }}</router-link> - {{ t('forms.overview_textInputLink') }}</li>
      <li><router-link to="/docs/forms/select">{{ t('forms.selectTitle') }}</router-link> - {{ t('forms.overview_selectLink') }}</li>
      <li><router-link to="/docs/forms/date-picker">{{ t('forms.datePickerTitle') }}</router-link> - {{ t('forms.overview_datePickerLink') }}</li>
      <li><router-link to="/docs/forms/file-upload">{{ t('forms.fileUploadTitle') }}</router-link> - {{ t('forms.overview_fileUploadLink') }}</li>
      <li><router-link to="/docs/forms/rich-editor">{{ t('forms.richEditorTitle') }}</router-link> - {{ t('forms.overview_richEditorLink') }}</li>
      <li><router-link to="/docs/forms/layout">{{ t('forms.layoutTitle') }}</router-link> - {{ t('forms.overview_layoutLink') }}</li>
    </ul>
  </div>
</template>
