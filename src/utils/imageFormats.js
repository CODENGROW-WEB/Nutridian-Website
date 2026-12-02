export function toImageFormat(src, targetExt) {
  if (!src || typeof src !== 'string') return src
  if (src.startsWith('data:') || src.startsWith('blob:') || /\.svg(\?|$)/i.test(src)) {
    return src
  }
  const qIdx = src.indexOf('?')
  const base = qIdx >= 0 ? src.slice(0, qIdx) : src
  const query = qIdx >= 0 ? src.slice(qIdx) : ''
  const replaced = base.replace(/\.(png|jpe?g|webp|avif)$/i, `.${targetExt}`)
  return `${replaced}${query}`
}

export function toAvifImageSet(src) {
  if (!src || typeof src !== 'string') return undefined
  const avif = toImageFormat(src, 'avif')
  const webp = toImageFormat(src, 'webp')
  return `image-set(url('${avif}') type('image/avif'), url('${webp}') type('image/webp'))`
}
