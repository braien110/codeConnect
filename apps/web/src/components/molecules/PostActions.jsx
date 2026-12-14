export default function PostActions({ post, onLike, onComments }) {
  return <div className="flex gap-4 text-medium-gray">
    <button type="button" aria-label={post.liked ? 'Descurtir' : 'Curtir'} onClick={onLike} className="flex flex-col items-center hover:text-green-accent"><img src="/images/Ícones/SVG/code.svg" alt="" className="size-6" /><span className="text-xs">{post.likes_count}</span></button>
    <button type="button" aria-label="Compartilhar" onClick={() => navigator.clipboard?.writeText(window.location.origin + '/posts/' + post.id)} className="flex flex-col items-center hover:text-green-accent"><img src="/images/Ícones/SVG/share.svg" alt="" className="size-6" /><span className="text-xs">Compartilhar</span></button>
    <button type="button" aria-label="Ver comentários" onClick={onComments} className="flex flex-col items-center hover:text-green-accent"><img src="/images/Ícones/SVG/chat.svg" alt="" className="size-6" /><span className="text-xs">{post.comments_count}</span></button>
  </div>
}
