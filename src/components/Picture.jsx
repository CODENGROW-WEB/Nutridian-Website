import { toImageFormat } from '../utils/imageFormats'

export default function Picture({
  src,
  alt = '',
  className = '',
  pictureClassName = 'contents',
  ...imgProps
}) {
  if (!src || src.startsWith('data:') || src.startsWith('blob:') || /\.svg(\?|$)/i.test(src)) {
    return <img src={src} alt={alt} className={className} {...imgProps} />
  }

  const avifSrc = toImageFormat(src, 'avif')
  const webpSrc = toImageFormat(src, 'webp')

  return (
    <picture className={pictureClassName}>
      <source srcSet={avifSrc} type="image/avif" />
      <source srcSet={webpSrc} type="image/webp" />
      <img src={webpSrc} alt={alt} className={className} {...imgProps} />
    </picture>
  )
}
