<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PostApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_can_browse_and_search_but_cannot_write(): void
    {
        Post::factory()->create(['title' => 'React acessível', 'body' => 'Componentes claros', 'tags' => ['React']]);
        Post::factory()->create(['title' => 'Banco de dados', 'body' => 'Consultas SQL', 'tags' => ['Backend']]);

        $this->getJson('/api/posts?q=React')->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'React acessível');
        $this->getJson('/api/posts?tag=Backend')->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Banco de dados');
        $this->postJson('/api/posts', ['title' => 'Novo', 'body' => 'Texto'])->assertUnauthorized();
        $this->postJson('/api/posts/1/comments', ['body' => 'Oi'])->assertUnauthorized();
        $this->putJson('/api/posts/1/likes')->assertUnauthorized();
    }

    public function test_authenticated_user_can_publish_comment_and_like(): void
    {
        $user = User::factory()->create();
        $token = auth('api')->login($user);

        $created = $this->withToken($token)->postJson('/api/posts', [
            'title' => 'Meu projeto', 'body' => 'Descrição', 'tags' => ['React'],
        ])->assertCreated()->assertHeader('Location')->assertJsonPath('data.title', 'Meu projeto');
        $postId = $created->json('data.id');
        $this->assertDatabaseHas('posts', ['id' => $postId, 'user_id' => $user->id]);

        $this->withToken($token)->postJson("/api/posts/$postId/comments", ['body' => 'Muito bom'])
            ->assertCreated()->assertJsonPath('body', 'Muito bom');
        $this->assertDatabaseHas('comments', ['post_id' => $postId, 'body' => 'Muito bom']);

        $this->withToken($token)->putJson("/api/posts/$postId/likes")->assertCreated();
        $this->withToken($token)->putJson("/api/posts/$postId/likes")->assertNoContent();
        $this->getJson("/api/posts/$postId")->assertOk()->assertJsonPath('data.likes_count', 1)
            ->assertJsonPath('data.comments_count', 1);
        $this->withToken($token)->getJson("/api/posts/$postId")->assertOk()->assertJsonPath('data.liked', true);
        $this->withToken($token)->deleteJson("/api/posts/$postId/likes")->assertNoContent();
    }

    public function test_missing_thumbnail_uses_placeholder_and_invalid_posts_are_rejected(): void
    {
        $post = Post::factory()->create(['thumbnail' => null]);
        $this->getJson("/api/posts/$post->id")->assertOk()->assertJsonPath('data.thumbnail', '/images/Imagens Cards/Placeholder/IMG13 - Desktop.png');

        $token = auth('api')->login(User::factory()->create());
        $this->withToken($token)->postJson('/api/posts', [])->assertUnprocessable()->assertJsonValidationErrors(['title', 'body']);
    }

    public function test_uploaded_thumbnail_is_publicly_served(): void
    {
        Storage::fake('public');
        $token = auth('api')->login(User::factory()->create());

        $created = $this->withToken($token)->post('/api/posts', [
            'title' => 'Projeto com imagem',
            'body' => 'Uma descrição',
            'thumbnail_file' => UploadedFile::fake()->createWithContent('capa.png', base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL/3AAAAABJRU5ErkJggg==')),
        ], ['Accept' => 'application/json'])->assertCreated();
        $id = $created->json('data.id');
        $this->assertStringContainsString("/api/posts/$id/thumbnail", $created->json('data.thumbnail'));
        $this->get("/api/posts/$id/thumbnail")->assertOk()->assertHeader('Cache-Control', 'max-age=86400, public');
    }
}
