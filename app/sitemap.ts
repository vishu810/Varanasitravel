import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/constants'

const publicRoutes = [
  '/',
  '/about',
  '/contact',
  '/experiences',
  '/packages',
  '/itinerary',
  '/varanasi-trip-planner',
  '/varanasi-itinerary',
  '/ganga-aarti-varanasi',
  '/varanasi-boat-ride',
  '/varanasi-food-tour',
  '/sarnath-tour',
  '/things-to-do-in-varanasi',
  '/varanasi-2-day-itinerary',
  '/varanasi-3-day-itinerary',
  '/blog',
  '/blog/varanasi-travel-guide',
  '/blog/2-days-in-varanasi-itinerary',
  '/blog/what-to-eat-in-varanasi',
  '/blog/best-time-to-visit-varanasi',
  ...blogPosts.map((post) => `/blog/${post.slug}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }))
}
