export type BlogBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }

export type BlogPost = {
  slug: string
  category: string
  title: string
  excerpt: string
  description: string
  blocks: BlogBlock[]
}

export const heading = (text: string): BlogBlock => ({ type: 'heading', text })
export const paragraph = (text: string): BlogBlock => ({ type: 'paragraph', text })
export const list = (items: string[]): BlogBlock => ({ type: 'list', items })
