import { useState, useEffect } from 'react'
import { toImageFormat } from '../utils/imageFormats'

export const AD_BANNERS = [
  {
    id: 'avirom-plus',
    title: 'Avirom Plus - Digestive Health Booster',
    image: '/ads/ad_avirom_plus.webp?v=20261202_3k_vector2',
    avif: '/ads/ad_avirom_plus.avif?v=20261202_3k_vector2',
    width: 3072,
    height: 960,
    category: 'Non Antibiotic Growth Promoters'
  },
  {
    id: 'butyron',
    title: 'Butyron - Digestive Health Enhancer',
    image: '/ads/ad_butyron.webp?v=20261202_3k_vector',
    avif: '/ads/ad_butyron.avif?v=20261202_3k_vector',
    width: 3072,
    height: 948,
    category: 'Organic Acids & Acidifier'
  },
  {
    id: 'god-n',
    title: 'GOD-N - Most Reliable Non Antibiotic Growth Promoter',
    image: '/ads/ad_god_n.webp?v=20261202_3k_vector',
    avif: '/ads/ad_god_n.avif?v=20261202_3k_vector',
    width: 3072,
    height: 948,
    category: 'Non Antibiotic Growth Promoters'
  },
  {
    id: 'nutriquinol',
    title: 'Nutriquinol - 3-in-One Versatile Non Antibiotic Growth Promoter',
    image: '/ads/ad_nutriquinol.webp?v=20261202_3k_vector',
    avif: '/ads/ad_nutriquinol.avif?v=20261202_3k_vector',
    width: 3072,
    height: 948,
    category: 'Non Antibiotic Growth Promoters'
  }
]

export default function AdvertisementCarousel({ className = '' }) {
  const [currentAdIndex, setCurrentAdIndex] = useState(0)
  const [isAdTransitioning, setIsAdTransitioning] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [zoomedAd, setZoomedAd] = useState(null)

  // Auto transition every 5 seconds (pauses when hovered/touched or zoomed)
  useEffect(() => {
    if (isPaused || zoomedAd) return

    const timer = setInterval(() => {
      setIsAdTransitioning(true)
      setCurrentAdIndex((prev) => (prev + 1) % AD_BANNERS.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isPaused, zoomedAd])

  useEffect(() => {
    if (!zoomedAd) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedAd(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoomedAd])

  const goToPrev = (e) => {
    e?.stopPropagation()
    setIsAdTransitioning(true)
    setCurrentAdIndex((prev) => (prev - 1 + AD_BANNERS.length) % AD_BANNERS.length)
  }

  const goToNext = (e) => {
    e?.stopPropagation()
    setIsAdTransitioning(true)
    setCurrentAdIndex((prev) => (prev + 1) % AD_BANNERS.length)
  }

  return (
    <section
      aria-label="Product Advertisements"
      className={`w-full relative overflow-hidden bg-white border-t border-slate-200 select-none group/carousel ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* 1. Carousel Slider Container */}
      <div
        className={`flex w-full ${isAdTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
        style={{ transform: `translateX(-${currentAdIndex * 100}%)` }}
      >
        {AD_BANNERS.map((ad, idx) => (
          <div
            key={ad.id}
            onClick={() => setZoomedAd(ad)}
            className="w-full shrink-0 relative flex items-center justify-center bg-white cursor-zoom-in"
          >
            <picture className="w-full block">
              <source srcSet={ad.image} type="image/webp" />
              <source srcSet={ad.avif || toImageFormat(ad.image, 'avif')} type="image/avif" />
              <img
                src={ad.image}
                alt={ad.title}
                width={ad.width}
                height={ad.height}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-auto object-contain select-none block"
              />
            </picture>
          </div>
        ))}
      </div>

      {/* 2. Left / Right Navigation Arrows (Visible on hover) */}
      <button
        onClick={goToPrev}
        aria-label="Previous advertisement banner"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950/60 hover:bg-orange-600 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-200 backdrop-blur-sm shadow-md cursor-pointer z-10 hover:scale-110 active:scale-95"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        aria-label="Next advertisement banner"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950/60 hover:bg-orange-600 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-200 backdrop-blur-sm shadow-md cursor-pointer z-10 hover:scale-110 active:scale-95"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* 3. Dot Indicators */}
      <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-slate-950/40 backdrop-blur-md px-3 py-1 rounded-full">
        {AD_BANNERS.map((ad, idx) => (
          <button
            key={ad.id}
            onClick={(e) => {
              e.stopPropagation()
              setIsAdTransitioning(true)
              setCurrentAdIndex(idx)
            }}
            aria-label={`Jump to ${ad.title}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              currentAdIndex === idx
                ? 'w-6 h-2 bg-orange-500 shadow-xs'
                : 'w-2 h-2 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* 4. Fullscreen Lightbox Preview for Ad Inspection */}
      {zoomedAd && (
        <div
          onClick={() => setZoomedAd(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-7xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/20 cursor-default"
          >
            <button
              type="button"
              onClick={() => setZoomedAd(null)}
              aria-label="Close banner preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-orange-600 text-white flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
            >
              ✕
            </button>
            <picture className="w-full block">
              <source srcSet={zoomedAd.image} type="image/webp" />
              <source srcSet={zoomedAd.avif || toImageFormat(zoomedAd.image, 'avif')} type="image/avif" />
              <img
                src={zoomedAd.image}
                alt={zoomedAd.title}
                width={zoomedAd.width}
                height={zoomedAd.height}
                className="w-full h-auto object-contain block"
              />
            </picture>
          </div>
        </div>
      )}
    </section>
  )
}
