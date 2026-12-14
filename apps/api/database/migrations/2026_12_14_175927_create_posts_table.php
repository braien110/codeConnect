<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->text('body');
            $table->string('thumbnail')->nullable();
            $table->text('tags')->default('[]');
            $table->timestamps();
            $table->index('created_at');
        });

        if (DB::getDriverName() === 'sqlite') {
            DB::statement("CREATE VIRTUAL TABLE posts_fts USING fts5(title, body, tags, content='posts', content_rowid='id')");
            DB::statement('CREATE TRIGGER posts_fts_insert AFTER INSERT ON posts BEGIN INSERT INTO posts_fts(rowid, title, body, tags) VALUES (new.id, new.title, new.body, new.tags); END');
            DB::statement("CREATE TRIGGER posts_fts_delete AFTER DELETE ON posts BEGIN INSERT INTO posts_fts(posts_fts, rowid, title, body, tags) VALUES ('delete', old.id, old.title, old.body, old.tags); END");
            DB::statement("CREATE TRIGGER posts_fts_update AFTER UPDATE ON posts BEGIN INSERT INTO posts_fts(posts_fts, rowid, title, body, tags) VALUES ('delete', old.id, old.title, old.body, old.tags); INSERT INTO posts_fts(rowid, title, body, tags) VALUES (new.id, new.title, new.body, new.tags); END");
        } elseif (DB::getDriverName() === 'mysql') {
            Schema::table('posts', function (Blueprint $table) {
                $table->fullText(['title', 'body', 'tags']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (DB::getDriverName() === 'sqlite') {
            DB::statement('DROP TRIGGER IF EXISTS posts_fts_insert');
            DB::statement('DROP TRIGGER IF EXISTS posts_fts_delete');
            DB::statement('DROP TRIGGER IF EXISTS posts_fts_update');
            DB::statement('DROP TABLE IF EXISTS posts_fts');
        }
        Schema::dropIfExists('posts');
    }
};
