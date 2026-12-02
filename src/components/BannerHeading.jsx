/**
 * BannerHeading renders the page banner title and subtitle using the same
 * heavy wide display typography and crisp #e33e16 outline + 3D offset shadow
 * as the OUR FOUNDATIONS banner.
 */
export default function BannerHeading({ title, subtitle }) {
  const titleLength = (title || '').trim().length

  const titleFontSize =
    titleLength > 26
      ? 'clamp(0.92rem, 3.6vw, 3.75rem)'
      : titleLength > 18
        ? 'clamp(1.05rem, 4.4vw, 4.5rem)'
        : 'clamp(1.25rem, 5.4vw, 5.75rem)'

  const subtitleFontSize = 'clamp(0.68rem, 2.25vw, 2.25rem)'

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pb-[4%] px-3 sm:px-6 z-10 pointer-events-none select-none">
      <h1
        style={{ fontSize: titleFontSize }}
        className="relative inline-block max-w-full font-foundations-banner uppercase tracking-[0.035em] leading-[1.08] text-center"
      >
        <span aria-hidden="true" className="banner-display-shadow absolute inset-0 block">
          {title}
        </span>
        <span className="banner-display-front relative block">
          {title}
        </span>
      </h1>

      {subtitle && (
        <p
          style={{ fontSize: subtitleFontSize }}
          className="relative inline-block max-w-full font-foundations-banner uppercase tracking-[0.04em] leading-[1.15] mt-1 xs:mt-1.5 sm:mt-2.5 text-center"
        >
          <span aria-hidden="true" className="banner-subtitle-shadow absolute inset-0 block">
            {subtitle}
          </span>
          <span className="banner-subtitle-front relative block">
            {subtitle}
          </span>
        </p>
      )}
    </div>
  )
}
