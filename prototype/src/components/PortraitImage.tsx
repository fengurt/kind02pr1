import type { PortraitId } from '../data/portraits'
import { portraitUrl } from '../data/portraits'

type PortraitImageProps = {
  id: PortraitId
  alt: string
  variant?: 'editorial' | 'avatar'
  className?: string
}

const variantClass = {
  editorial: 'aspect-[3/4] w-full img-editorial object-cover object-center',
  avatar: 'w-16 h-16 md:w-20 md:h-20 img-editorial object-cover object-center border border-border',
}

export function PortraitImage({ id, alt, variant = 'editorial', className = '' }: PortraitImageProps) {
  return (
    <img
      src={portraitUrl(id)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${variantClass[variant]} ${className}`}
    />
  )
}
