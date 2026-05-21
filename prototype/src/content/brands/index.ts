export type BrandZone = {
  id: string
  slug: string
  nameKey: string
  taglineKey: string
  dnaKey: string
  route: string
  logoAccent: string
  featured: boolean
}

export const brandZones: BrandZone[] = [
  {
    id: 'voyah',
    slug: 'voyah',
    nameKey: 'brands.voyah.name',
    taglineKey: 'brands.voyah.tagline',
    dnaKey: 'brands.voyah.dna',
    route: '/brands/voyah',
    logoAccent: 'VOYAH',
    featured: true,
  },
]
