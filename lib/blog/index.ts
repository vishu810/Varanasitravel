import type { BlogPost } from '@/lib/blog/blocks'
import { assiGhatPost } from '@/lib/blog/posts/assi-ghat-varanasi'
import { dashashwamedhGhatPost } from '@/lib/blog/posts/dashashwamedh-ghat-varanasi'
import { diwaliInVaranasiPost } from '@/lib/blog/posts/diwali-in-varanasi'
import { harishchandraGhatPost } from '@/lib/blog/posts/harishchandra-ghat-varanasi'

export type { BlogPost } from '@/lib/blog/blocks'

export const blogPosts: BlogPost[] = [
  harishchandraGhatPost,
  dashashwamedhGhatPost,
  assiGhatPost,
  diwaliInVaranasiPost,
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
