import heroPhoto from '../assets/my/IMG_2566.jpeg'
import storyPhoto from '../assets/my/couple-second.jpg'

const PHOTOS = {
  hero: heroPhoto,
  story: storyPhoto,
}

/** Natural ratios so the portraits are shown whole, not cropped. */
const RATIOS = {
  hero: '1837 / 3264',
  story: '682 / 1024',
}

const STYLES = {
  hero: 'w-[min(230px,62vw)] h-auto rounded-[1.35rem] object-cover border-4 border-[#fffdf8] shadow-xl',
  story: 'w-full max-w-xs mx-auto h-auto rounded-2xl object-cover shadow-2xl border-2 border-[#c9a227]/30',
}

export default function CouplePhoto({ variant = 'hero', className = '', alt = 'Amit and Bhumika' }) {
  return (
    <img
      src={PHOTOS[variant]}
      alt={alt}
      className={`couple-photo couple-photo--${variant} ${STYLES[variant]} ${className}`}
      style={{ aspectRatio: RATIOS[variant], objectPosition: 'center center' }}
      loading={variant === 'hero' ? 'eager' : 'lazy'}
    />
  )
}
