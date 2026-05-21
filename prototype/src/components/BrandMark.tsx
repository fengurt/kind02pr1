type BrandMarkProps = {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'text-lg',
  md: 'text-2xl md:text-3xl',
  lg: 'text-5xl md:text-7xl leading-[0.9]',
}

export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  return (
    <span className={`font-serif tracking-tight text-foreground ${sizes[size]} ${className}`}>
      KiND.<em className="text-accent not-italic font-normal">PR</em>ers
    </span>
  )
}
