<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'body' => $this->body,
            'thumbnail' => $this->thumbnail
                ? (str_starts_with($this->thumbnail, 'posts/') ? route('posts.thumbnail', $this->resource, false) : $this->thumbnail)
                : '/images/Imagens Cards/Placeholder/IMG13 - Desktop.png',
            'tags' => $this->tags ?? [],
            'author' => ['id' => $this->author->id, 'name' => $this->author->name],
            'likes_count' => $this->likes_count ?? 0,
            'comments_count' => $this->comments_count ?? 0,
            'liked' => (bool) ($this->liked ?? false),
            'comments' => $this->whenLoaded('comments', fn () => $this->comments->map(fn ($comment) => [
                'id' => $comment->id,
                'body' => $comment->body,
                'author' => ['id' => $comment->author->id, 'name' => $comment->author->name],
                'created_at' => $comment->created_at,
            ])),
            'created_at' => $this->created_at,
            'links' => ['self' => route('posts.show', $this->resource)],
        ];
    }
}
