<?php

namespace App\Http\Controllers;

use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class PostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'tag' => ['nullable', 'string', 'max:40'],
            'sort' => ['nullable', Rule::in(['recent', 'popular'])],
            'page' => ['nullable', 'integer', 'min:1'],
        ]);
        $query = Post::query()->with('author')->withCount(['likes', 'comments']);
        if ($request->user('api')) {
            $query->withExists(['likes as liked' => fn ($likes) => $likes->where('user_id', $request->user('api')->id)]);
        }
        if (! empty($filters['q'])) {
            $words = preg_split('/[^\pL\pN]+/u', trim($filters['q']), -1, PREG_SPLIT_NO_EMPTY);
            if ($words) {
                if (DB::getDriverName() === 'sqlite') {
                    $match = implode(' AND ', array_map(fn ($word) => '"'.$word.'"*', $words));
                    $query->whereIn('posts.id', DB::table('posts_fts')->select('rowid')->whereRaw('posts_fts MATCH ?', [$match]));
                } else {
                    $query->whereFullText(['title', 'body', 'tags'], implode(' ', $words));
                }
            }
        }
        if (! empty($filters['tag'])) {
            $query->whereJsonContains('tags', $filters['tag']);
        }
        if (($filters['sort'] ?? 'recent') === 'popular') {
            $query->orderByDesc('likes_count');
        }

        return PostResource::collection($query->latest('posts.created_at')->paginate(12))
            ->response()->header('Cache-Control', 'no-store');
    }

    public function show(Request $request, Post $post): JsonResponse
    {
        $post->load(['author', 'comments.author'])->loadCount(['likes', 'comments']);
        if ($request->user('api')) {
            $post->loadExists(['likes as liked' => fn ($likes) => $likes->where('user_id', $request->user('api')->id)]);
        }

        return (new PostResource($post))->response()->header('Cache-Control', 'no-store');
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'body' => ['required', 'string', 'max:10000'],
            'tags' => ['sometimes', 'array', 'max:8'],
            'tags.*' => ['string', 'max:40'],
            'thumbnail' => ['nullable', 'url', 'max:500'],
            'thumbnail_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);
        unset($data['thumbnail_file']);
        if ($request->hasFile('thumbnail_file')) {
            $data['thumbnail'] = $request->file('thumbnail_file')->store('posts', 'public');
        }
        $post = $request->user()->posts()->create($data);
        $post->load('author')->loadCount(['likes', 'comments']);

        return (new PostResource($post))->response()->setStatusCode(201)->header('Location', route('posts.show', $post));
    }

    public function thumbnail(Post $post): BinaryFileResponse
    {
        abort_unless($post->thumbnail && str_starts_with($post->thumbnail, 'posts/') && Storage::disk('public')->exists($post->thumbnail), 404);

        return response()->file(Storage::disk('public')->path($post->thumbnail), ['Cache-Control' => 'public, max-age=86400']);
    }
}
