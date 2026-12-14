import { useEffect, useState } from 'react'
import { createComment, getPost, setPostLiked } from '../../auth/api.js'
import { readSession } from '../../auth/session.js'
import PostCard from '../organisms/PostCard.jsx'

export default function PostDetailPage({ id, user, onNavigate }) {
  const [post, setPost] = useState(null)
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getPost(id, readSession()?.token).then((result) => { if (active) setPost(result.data) }).catch((failure) => { if (active) setError(failure.message) })
    return () => { active = false }
  }, [id])

  async function like() {
    if (!user) { onNavigate('/login'); return }
    try {
      await setPostLiked(post.id, !post.liked, readSession()?.token)
      setPost({ ...post, liked: !post.liked, likes_count: post.likes_count + (post.liked ? -1 : 1) })
    } catch (failure) { setError(failure.message) }
  }

  async function comment(event) {
    event.preventDefault()
    if (!user) { onNavigate('/login'); return }
    try {
      const created = await createComment(id, body.trim(), readSession()?.token)
      setPost({ ...post, comments: [...post.comments, created], comments_count: post.comments_count + 1 })
      setBody('')
    } catch (failure) { setError(failure.message) }
  }

  return <section className="flex flex-col gap-8"><button type="button" onClick={() => onNavigate('/')} className="self-start text-green-accent">← Voltar ao feed</button>{error && <p role="alert" className="text-error">{error}</p>}{!post ? <p role="status">Carregando post…</p> : <><PostCard post={post} detailed onLike={like} onComments={() => document.getElementById("comments")?.scrollIntoView()} /><div id="comments" className="rounded-lg bg-medium-gray p-6 text-dark-gray"><h2 className="text-2xl font-semibold">Comentários</h2><div className="my-6 flex flex-col gap-4">{post.comments?.length ? post.comments.map((item) => <div key={item.id} className="border-b border-dark-gray/30 pb-4"><strong>@{item.author.name}</strong><p>{item.body}</p></div>) : <p>Ainda não há comentários.</p>}</div>{user ? <form onSubmit={comment} className="flex flex-col gap-3"><label htmlFor="comment-body">Escreva um comentário</label><textarea id="comment-body" value={body} onChange={(event) => setBody(event.target.value)} required maxLength={2000} className="min-h-28 rounded bg-offwhite p-3 text-dark-gray" /><button type="submit" className="self-end rounded bg-green-accent px-5 py-2 font-semibold">Comentar</button></form> : <button type="button" onClick={() => onNavigate('/login')} className="text-petroleum underline">Entre para comentar</button>}</div></>}</section>
}
