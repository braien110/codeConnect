const placeholder = '/images/Imagens Cards/Placeholder/IMG13 - Desktop.png'

export default function PostThumbnail({ src, alt = '' }) {
  return <img src={src || placeholder} alt={alt} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = placeholder }} className="h-full w-full rounded-lg object-cover" />
}
