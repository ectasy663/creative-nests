import { MetadataRoute } from 'next'
import { BRAND, BRAND_DESCRIPTION } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND}: Social Media Marketing & Web Development Agency`,
    short_name: BRAND,
    description: BRAND_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFDF5',
    theme_color: '#FFD23F',
    icons: [{ src: '/company-logo.png', sizes: '1869x1561', type: 'image/png' }],
  }
}
