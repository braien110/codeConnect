import PostThumbnail from '../atoms/PostThumbnail.jsx'
import PostActions from '../molecules/PostActions.jsx'

export default function PostCard({ post, onOpen, onLike, onComments = onOpen, detailed = false }) {
  return <article className="flex h-full flex-col overflow-hidden rounded-lg bg-dark-gray">
    {detailed
      ? <div className="h-96 w-full bg-medium-gray p-5"><PostThumbnail src={post.thumbnail} alt="" /></div>
      : <button type="button" onClick={onOpen} className="block h-60 w-full bg-medium-gray p-5" aria-label={`Abrir ${post.title}`}><PostThumbnail src={post.thumbnail} alt="" /></button>}
    <div className="flex flex-1 flex-col gap-4 p-4 text-light-gray">
      <div>{detailed ? <h1 className="text-2xl font-semibold">{post.title}</h1> : <button type="button" onClick={onOpen} className="text-left text-lg font-semibold hover:text-green-accent">{post.title}</button>}<p className={`mt-2 text-sm leading-relaxed ${detailed ? '' : 'line-clamp-3'}`}>{post.body}</p></div>
      <div className="flex flex-wrap gap-2">{post.tags?.map((tag) => <span key={tag} className="rounded bg-light-gray px-2 py-1 text-sm text-dark-gray">{tag}</span>)}</div>
      <div className="mt-auto flex items-end justify-between gap-3"><PostActions post={post} onLike={onLike} onComments={onComments} /><span className="flex items-center gap-2 text-sm text-medium-gray"><img src="/images/feed/avatar.png" alt="" className="size-8 rounded-full" />@{post.author?.name}</span></div>
    </div>
  </article>
}
