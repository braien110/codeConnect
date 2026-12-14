import { useEffect, useState } from 'react'
import { createPost } from '../../auth/api.js'
import { readSession } from '../../auth/session.js'
import PostThumbnail from '../atoms/PostThumbnail.jsx'

export default function CreatePostPage({ onNavigate }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [tags, setTags] = useState('')
  const [thumbnail, setThumbnail] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    return () => { if (preview) URL.revokeObjectURL(preview) }
  }, [preview])

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      const data = new FormData()
      data.append('title', title.trim())
      data.append('body', body.trim())
      tags.split(',').map((tag) => tag.trim()).filter(Boolean).forEach((tag, index) => data.append(`tags[${index}]`, tag))
      if (file) data.append('thumbnail_file', file)
      else if (thumbnail.trim()) data.append('thumbnail', thumbnail.trim())
      const result = await createPost(data, readSession()?.token)
      onNavigate(`/posts/${result.data.id}`)
    } catch (failure) { setError(failure.message) } finally { setSaving(false) }
  }

  return <form onSubmit={submit} aria-label="Novo post" className="grid gap-6 rounded-lg bg-dark-gray p-6 md:grid-cols-2 md:p-8"><div className="flex flex-col gap-4"><div className="h-80 rounded-lg bg-medium-gray p-5"><PostThumbnail src={preview || thumbnail} /></div><label className="flex flex-col gap-2 text-lg">Carregar imagem<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => { const selected = event.target.files?.[0] || null; setFile(selected); setPreview(selected ? URL.createObjectURL(selected) : '') }} className="w-full rounded-lg border border-medium-gray p-3 text-sm" /></label><label className="flex flex-col gap-2 text-sm">Ou use uma URL<input type="url" value={thumbnail} onChange={(event) => setThumbnail(event.target.value)} placeholder="https://exemplo.com/imagem.png" className="rounded bg-medium-gray px-4 py-2 text-dark-gray placeholder:text-dark-gray/60" /></label><p className="text-sm text-medium-gray">Sem imagem? Usaremos uma capa padrão.</p></div><div className="flex flex-col gap-6"><h1 className="text-2xl font-semibold">Novo projeto</h1><label className="flex flex-col gap-2">Nome do projeto<input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={255} className="rounded bg-medium-gray px-4 py-2 text-dark-gray" /></label><label className="flex flex-col gap-2">Descrição<textarea value={body} onChange={(event) => setBody(event.target.value)} required maxLength={10000} className="min-h-40 rounded bg-medium-gray px-4 py-2 text-dark-gray" /></label><label className="flex flex-col gap-2">Tags (separadas por vírgula)<input value={tags} onChange={(event) => setTags(event.target.value)} className="rounded bg-medium-gray px-4 py-2 text-dark-gray" /></label>{error && <p role="alert" className="text-error">{error}</p>}<div className="flex gap-4"><button type="button" onClick={() => onNavigate('/')} className="flex-1 rounded-lg border border-green-accent px-4 py-3 text-green-accent">Descartar</button><button type="submit" disabled={saving} className="flex-1 rounded-lg bg-green-accent px-4 py-3 font-semibold text-petroleum disabled:opacity-50">{saving ? 'Publicando…' : 'Publicar'}</button></div></div></form>
}
