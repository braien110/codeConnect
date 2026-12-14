<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $authors = collect(['Julio', 'Bia', 'Ana', 'Caio'])->map(fn ($name) => User::firstOrCreate(
            ['email' => strtolower($name).'@codeconnect.local'],
            ['name' => $name, 'password' => Str::random(40)]
        ));
        $posts = [
            ['Criando interfaces acessíveis com React', 'Um guia prático para construir componentes inclusivos e reutilizáveis.', ['Front-end', 'React', 'Acessibilidade']],
            ['Um design system para projetos reais', 'Como organizar cores, tipografia e componentes para manter a consistência.', ['Design', 'UI']],
            ['Botões e ícones que fazem sentido', 'Pequenos detalhes de interface podem melhorar muito a experiência de uso.', ['UI', 'Front-end']],
            ['Aplicativos mobile com personalidade', 'Explorando layouts, navegação e identidade visual para telas pequenas.', ['Mobile', 'Design']],
            ['Animações e controles responsivos', 'Construindo controles interativos sem perder desempenho ou clareza.', ['Front-end', 'CSS']],
            ['Dashboard completo para criadores', 'Organizando dados e ações importantes em uma visão simples.', ['Dashboard', 'UI']],
            ['Busca eficiente com Laravel', 'Indexação full text e filtros para encontrar conteúdo na comunidade.', ['Laravel', 'Backend']],
            ['Compartilhando código com a comunidade', 'Aprendizados sobre colaboração, revisão e publicação de projetos.', ['Comunidade', 'Código']],
        ];

        foreach ($posts as $index => [$title, $body, $tags]) {
            $post = Post::updateOrCreate([
                'user_id' => $authors[$index % $authors->count()]->id,
                'title' => $title,
            ], [
                'body' => $body,
                'tags' => $tags,
                'thumbnail' => $index === 6 ? null : ($index < 6 ? '/images/feed/post-'.($index + 1).'.png' : '/images/Imagens Cards/IMG8/IMG8 - Desktop.png'),
                'created_at' => now()->subMinutes($index),
            ]);
            if ($index < 3) {
                $post->comments()->firstOrCreate(['user_id' => $authors[($index + 1) % $authors->count()]->id], ['body' => 'Projeto muito interessante! Obrigado por compartilhar.']);
                $post->likes()->firstOrCreate(['user_id' => $authors[($index + 1) % $authors->count()]->id]);
            }
        }
    }
}
