import couplePhoto from '../assets/my/IMG_2566.jpeg'

/** Faces are at the very top of this mobile portrait — anchor crop to top */
const FACE_FOCUS = {
  hero: 'center top',
  story: 'center top',
}

const STYLES = {
  hero: 'w-[130px] sm:w-[150px] aspect-[3/4] rounded-2xl object-cover border-4 border-[#fffdf8] shadow-xl',
  story: 'w-full max-w-sm mx-auto aspect-[3/4] rounded-2xl object-cover shadow-2xl border-2 border-[#c9a227]/30',
}

export default function CouplePhoto({ variant = 'hero', className = '', alt = 'Amit and Bhumika' }) {
  return (
    <img
      src={couplePhoto}
      alt={alt}
      className={`couple-photo couple-photo--${variant} ${STYLES[variant]} ${className}`}
      style={{ objectPosition: FACE_FOCUS[variant] }}
      loading={variant === 'hero' ? 'eager' : 'lazy'}
    />
  )
}
