<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request, Post $post): JsonResponse
    {
        $data = $request->validate(['body' => ['required', 'string', 'max:2000']]);
        $comment = $post->comments()->create(['body' => $data['body'], 'user_id' => $request->user()->id]);

        return response()->json([
            'id' => $comment->id,
            'body' => $comment->body,
            'author' => ['id' => $request->user()->id, 'name' => $request->user()->name],
            'created_at' => $comment->created_at,
        ], 201)->header('Location', route('comments.show', [$post, $comment]));
    }

    public function show(Post $post, int $comment): JsonResponse
    {
        $record = $post->comments()->with('author')->findOrFail($comment);

        return response()->json([
            'id' => $record->id,
            'body' => $record->body,
            'author' => ['id' => $record->author->id, 'name' => $record->author->name],
            'created_at' => $record->created_at,
        ]);
    }
}
