import Link from 'next/link'
import type { BlogBlock, BlogPost } from '@/lib/blog/blocks'
import { SITE_URL } from '@/lib/constants'

function BlockView({ block }: { block: BlogBlock }) {
  if (block.type === 'heading') {
    return <h2 className="mt-14 font-display text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">{block.text}</h2>
  }
  if (block.type === 'list') {
    return (
      <ul className="list-disc space-y-3 pl-6 text-lg leading-8 text-[var(--text-secondary)] marker:text-[var(--accent-saffron)]">
        {block.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    )
  }
  return <p className="text-lg leading-8 text-[var(--text-secondary)]">{block.text}</p>
}

export default function BlogArticle({ post }: { post: BlogPost }) {
  const url = `${SITE_URL}/blog/${post.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Varunaassi' },
  }

  return (
    <main className="bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="bg-[#17130f] px-4 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Link href="/blog" className="text-sm text-white/65 hover:text-white">
            ← Back to the journal
          </Link>
          <p className="mt-12 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent-saffron)]">{post.category}</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] sm:text-6xl">{post.title}</h1>
          <p className="mt-7 text-lg leading-8 text-white/70">{post.excerpt}</p>
        </div>
      </header>
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:py-20">
        {post.blocks.map((block, index) => (
          <BlockView key={index} block={block} />
        ))}
      </article>
      <section className="px-4 pb-20" aria-labelledby="blog-cta-heading">
        <div className="mx-auto max-w-3xl rounded-3xl bg-[#17130f] p-8 text-white">
          <h2 id="blog-cta-heading" className="font-display text-3xl font-bold">Want help planning your Varanasi trip?</h2>
          <p className="mt-3 text-white/70">Share your dates and interests with our local team.</p>
          <Link href="/varanasi-trip-planner" className="mt-6 inline-flex rounded-full bg-[var(--accent-saffron)] px-6 py-3 font-semibold text-[#17130f]">
            Start planning
          </Link>
        </div>
      </section>
    </main>
  )
}
