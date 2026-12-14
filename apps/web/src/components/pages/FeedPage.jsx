import { useEffect, useState } from 'react'
import { MagnifyingGlass } from '@phosphor-icons/react'
import { listPosts, setPostLiked } from '../../auth/api.js'
import { readSession } from '../../auth/session.js'
import PostCard from '../organisms/PostCard.jsx'

const tags = ['Front-end', 'React', 'Acessibilidade']

export default function FeedPage({ user, onNavigate }) {
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [posts, setPosts] = useState([])
  const [lastPage, setLastPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    listPosts({ q: search, tag, sort, page }, readSession()?.token).then((result) => {
      if (!active) return
      setPosts(result.data)
      setLastPage(result.meta.last_page)
      setError('')
    }).catch((failure) => { if (active) setError(failure.message) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [search, tag, sort, page])

  function applySearch(event) {
    event.preventDefault()
    setPage(1)
    setLoading(true)
    setSearch(query.trim())
  }

  async function like(post) {
    if (!user) { onNavigate('/login'); return }
    try {
      await setPostLiked(post.id, !post.liked, readSession()?.token)
      setPosts((items) => items.map((item) => item.id === post.id ? { ...item, liked: !item.liked, likes_count: item.likes_count + (item.liked ? -1 : 1) } : item))
    } catch (failure) { setError(failure.message) }
  }

  return <section aria-label="Feed de posts" className="flex flex-col gap-10">
    <div className="flex flex-col gap-4">
      <form onSubmit={applySearch} className="flex items-center gap-4 rounded bg-dark-gray px-4 py-2 text-light-gray"><button type="submit" aria-label="Buscar"><MagnifyingGlass size={30} /></button><input aria-label="Buscar posts" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Digite o que você procura" className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-light-gray" /></form>
      <div className="flex flex-wrap items-center gap-3">{tags.map((item) => <button key={item} type="button" onClick={() => { setTag(tag === item ? '' : item); setPage(1) }} aria-pressed={tag === item} className={`rounded px-2 py-1 text-sm ${tag === item ? 'bg-medium-gray' : 'bg-light-gray'} text-dark-gray`}>{item}{tag === item ? ' ×' : ''}</button>)}<button type="button" onClick={() => { setTag(''); setQuery(''); setSearch(''); setPage(1) }} className="ml-auto text-sm text-medium-gray hover:text-offwhite">Limpar tudo</button></div>
    </div>
    <div className="flex flex-col gap-8"><div className="flex justify-center gap-6">{[['recent', 'Recentes'], ['popular', 'Populares']].map(([value, label]) => <button key={value} type="button" onClick={() => { setSort(value); setPage(1) }} aria-pressed={sort === value} className={`text-lg ${sort === value ? 'font-semibold text-green-accent underline' : 'text-medium-gray'}`}>{label}</button>)}</div>
      {error && <p role="alert" className="text-error">{error}</p>}
      {loading ? <p role="status">Carregando posts…</p> : posts.length === 0 ? <p>Nenhum post encontrado.</p> : <div className="grid grid-cols-1 gap-6 md:grid-cols-2">{posts.map((post) => <PostCard key={post.id} post={post} onOpen={() => onNavigate(`/posts/${post.id}`)} onLike={() => like(post)} />)}</div>}
      <div className="flex justify-center gap-4">{page > 1 && <button type="button" onClick={() => { setPage(page - 1); setLoading(true) }} className="text-green-accent">Anterior</button>}{page < lastPage && <button type="button" onClick={() => { setPage(page + 1); setLoading(true) }} className="text-green-accent">Próxima</button>}</div>
    </div>
  </section>
}
