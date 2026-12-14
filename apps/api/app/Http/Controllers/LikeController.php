<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class LikeController extends Controller
{
    public function store(Request $request, Post $post): Response
    {
        $like = $post->likes()->firstOrCreate(['user_id' => $request->user()->id]);

        return response()->noContent($like->wasRecentlyCreated ? 201 : 204)
            ->header('Location', route('posts.show', $post));
    }

    public function destroy(Request $request, Post $post): Response
    {
        $post->likes()->where('user_id', $request->user()->id)->delete();

        return response()->noContent();
    }
}
