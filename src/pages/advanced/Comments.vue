<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const codeEnabling = `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Rhaima\\VoltPanel\\Traits\\HasComments;

class Post extends Model
{
    use HasComments;

    // The HasComments trait provides:
    // - comments()          — MorphMany relationship
    // - comment($content)   — Quick helper to add a comment
    // - getCommentsCount()  — Get total comment count
}`

const codeFormField = `use Rhaima\\VoltPanel\\Forms\\Components\\CommentsField;

public static function form(Form $form): Form
{
    return $form->schema([
        // Other fields...

        CommentsField::make('comments')
            ->columnSpan(12),
    ]);
}`

const codeProgrammatic = `use Rhaima\\VoltPanel\\Comments\\CommentManager;

// CommentManager is an instance-based service
$manager = app(CommentManager::class);

// Add a comment
$comment = $manager->create(
    commentableType: Post::class,
    commentableId: $post->id,
    content: 'This post needs review before publishing.'
);

// Or use the HasComments trait helper directly on the model
$comment = $post->comment('This post needs review before publishing.');

// With a specific user ID
$comment = $manager->create(
    commentableType: Post::class,
    commentableId: $post->id,
    content: 'Looks good to me!',
    userId: $reviewer->id
);

// Or via the trait
$comment = $post->comment('Looks good to me!', $reviewer->id);

// Get comments for a model
$comments = $manager->getComments(Post::class, $post->id);

// Delete a comment (only the author can delete)
$manager->delete($comment->id);

// Delete as a specific user
$manager->delete($comment->id, $user->id);`

const codeMentions = `// When creating a comment with mentions
$comment = $post->comment('Hey @john, can you review this?');

// Extract mentions from a comment
$mentions = $comment->getMentions(); // ['john']

// The CommentManager also extracts mentions internally
// and dispatches CommentCreated event with mention data`

const codeRetrieving = `// Via the model relationship (HasComments trait)
$post->comments;
$post->comments()->latest()->get();

// With user eager loading
$post->comments()->with('user')->get();

// Get comment count
$post->getCommentsCount();

// Via the CommentManager
$manager = app(CommentManager::class);
$comments = $manager->getComments(Post::class, $post->id);`

const codeAuthorization = `$manager = app(CommentManager::class);

// Users can only delete their own comments
$manager->delete($comment->id); // Uses auth()->id() by default

// Or specify the user explicitly
$manager->delete($comment->id, $user->id);

// Returns false if comment not found or user is not the author`

const codeModel = `use Rhaima\\VoltPanel\\Models\\Comment;

// Comment properties
$comment->content;      // The comment text
$comment->user_id;      // Author's user ID
$comment->created_at;   // When it was created

// Relationships
$comment->user;             // The user who wrote it (BelongsTo)
$comment->commentable;      // The model it's attached to (MorphTo)

// Methods
$comment->getMentions();    // Extract @mentions from content -> ['john', 'jane']`

const codeNotifications = `use Rhaima\\VoltPanel\\Events\\CommentCreated;

// CommentCreated is dispatched automatically when using CommentManager
// The event contains:
// - $event->comment   — The Comment model
// - $event->mentions  — Array of mentioned usernames

class CommentCreatedListener
{
    public function handle(CommentCreated $event): void
    {
        $comment = $event->comment;

        // Mentions are already extracted by CommentManager
        foreach ($event->mentions as $username) {
            $user = User::where('username', $username)->first();
            if ($user) {
                $user->notify(new MentionedInComment($comment));
            }
        }
    }
}`

const codeDisplay = `// In a Blade view
@foreach($post->comments as $comment)
    <div class="comment">
        <strong>{{ $comment->user->name }}</strong>
        <span>{{ $comment->created_at->diffForHumans() }}</span>
        <p>{{ $comment->content }}</p>
    </div>
@endforeach`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>{{ t('advanced.commentsTitle') }}</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      {{ t('advanced.commentsSubtitle') }}
    </p>

    <h2 id="enabling">{{ t('advanced.commentsEnablingHeading') }}</h2>

    <p>{{ t('advanced.commentsEnablingText', { code: 'HasComments' }) }}</p>

    <CodeBlock language="php" filename="app/Models/Post.php" :code="codeEnabling" />

    <h2 id="form-field">{{ t('advanced.commentsFormFieldHeading') }}</h2>

    <p>{{ t('advanced.commentsFormFieldText') }}</p>

    <CodeBlock language="php" :code="codeFormField" />

    <h2 id="programmatic">{{ t('advanced.commentsProgrammaticHeading') }}</h2>

    <CodeBlock language="php" :code="codeProgrammatic" />

    <h2 id="mentions">{{ t('advanced.commentsMentionsHeading') }}</h2>

    <p>{{ t('advanced.commentsMentionsText') }}</p>

    <CodeBlock language="php" :code="codeMentions" />

    <h2 id="retrieving">{{ t('advanced.commentsRetrievingHeading') }}</h2>

    <CodeBlock language="php" :code="codeRetrieving" />

    <h2 id="authorization">{{ t('advanced.commentsAuthorizationHeading') }}</h2>

    <CodeBlock language="php" :code="codeAuthorization" />

    <h2 id="comment-model">{{ t('advanced.commentsModelHeading') }}</h2>

    <CodeBlock language="php" :code="codeModel" />

    <h2 id="notifications">{{ t('advanced.commentsNotificationsHeading') }}</h2>

    <p>{{ t('advanced.commentsNotificationsText') }}</p>

    <CodeBlock language="php" :code="codeNotifications" />

    <h2 id="display">{{ t('advanced.commentsDisplayHeading') }}</h2>

    <p>{{ t('advanced.commentsDisplayText') }}</p>

    <CodeBlock language="php" :code="codeDisplay" />
  </div>
</template>
