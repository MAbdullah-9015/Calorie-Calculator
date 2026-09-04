import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostBySlug, getRelatedPosts } from '@/lib/blogService'
import { getCanonicalUrl } from '@/lib/canonical'
import { ArticleHeader, FeaturedImage, ArticleContent, ArticleTags, InlineCalculatorCTA, RelatedPosts, FinalBlogCTA } from '@/components/blog/BlogDetailComponents'
import { AuthorBio } from '@/components/blog/AuthorBio'

interface BlogPostPageProps {
  params: { slug: string }
}

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: getCanonicalUrl(`/blog/${post.slug}`),
    },
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: getCanonicalUrl(`/blog/${post.slug}`),
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: post.featuredImage ? [post.featuredImage] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
    },
  }
}

// Simple markdown-to-HTML converter with compact styling
function renderMarkdown(content: string): string {
  if (!content) return ''

  let html = content
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-medium text-cursor-ink mt-6 mb-3">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-medium text-cursor-ink mt-8 mb-3">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-medium text-cursor-ink mt-8 mb-4">$1</h1>')
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-cursor-ink">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-cursor-primary hover:underline font-medium" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/^\s*[-*]\s+(.*)$/gim, '<li class="ml-5 mb-2 text-cursor-body leading-relaxed">$1</li>')
    .replace(/^\s*\d+\.\s+(.*)$/gim, '<li class="ml-5 mb-2 list-decimal text-cursor-body leading-relaxed">$1</li>')
    .replace(/^>\s+(.*$)/gim, '<blockquote class="border-l-4 border-cursor-hairline-strong pl-4 py-3 my-4 bg-cursor-canvas-soft italic text-cursor-body text-sm rounded-r">$1</blockquote>')
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-cursor-ink text-cursor-canvas p-4 rounded-lg overflow-x-auto my-4 text-sm"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-cursor-surface-strong text-cursor-ink px-1.5 py-0.5 rounded text-xs font-mono">$1</code>')
    .replace(/^---$/gim, '<hr class="my-6 border-cursor-hairline" />')
    .replace(/\n\n/g, '</p><p class="mb-4 text-cursor-body leading-relaxed">')

  html = '<p class="mb-4 text-cursor-body leading-relaxed">' + html + '</p>'
  html = html.replace(/<p class="mb-4 text-cursor-body leading-relaxed"><\/p>/g, '')

  // Wrap lists in ul/ol tags
  html = html.replace(/(<li class="ml-5 mb-2 text-cursor-body leading-relaxed">[\s\S]*?<\/li>)+/g, '<ul class="space-y-2 my-4">$&</ul>')
  html = html.replace(/(<li class="ml-5 mb-2 list-decimal text-cursor-body leading-relaxed">[\s\S]*?<\/li>)+/g, '<ol class="space-y-2 my-4 list-decimal">$&</ol>')

  return html
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug)

  if (!post || !post.isPublished) {
    notFound()
  }

  const relatedPosts = await getRelatedPosts(params.slug, 3)

  const blogPostJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    image: post.featuredImage ? [post.featuredImage] : [],
    datePublished: post.createdAt || post.date,
    dateModified: post.updatedAt || post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: 'CalorieCalculator.uk',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.caloriecalculator.uk/icon-512.png',
      },
    },
    mainEntityOfPage: getCanonicalUrl(`/blog/${post.slug}`),
    keywords: post.tags ? post.tags.join(', ') : undefined,
  }

  return (
    <article className="min-h-screen bg-cursor-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostJsonLd) }}
      />
      <ArticleHeader post={post} />

      {post.featuredImage && (
        <FeaturedImage src={post.featuredImage} alt={post.title} />
      )}

      <ArticleContent content={renderMarkdown(post.content || '')} />

      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <InlineCalculatorCTA />
        </div>
      </div>

      <ArticleTags tags={post.tags} />

      <div className="container-custom py-6">
        <div className="max-w-3xl mx-auto">
          <AuthorBio 
            name="Lety Prendergast"
            title="BSc Nutrition and Food Management, Registered Associate Nutritionist (ANutr)"
            bio="Lety is a first-class graduate in Nutrition and Food Management from the University of West London with practical experience in NHS diabetes education and nutrition copywriting. She is a Registered Associate Nutritionist (ANutr, Registration: 40206) passionate about promoting public health through evidence-based nutrition strategies."
            avatarUrl="/images/authors/lety-prendergast.png"
            credentialsUrl="https://www.linkedin.com/in/lety-prendergast-anutr-985399201/"
          />
        </div>
      </div>

      <RelatedPosts posts={relatedPosts} />

      <FinalBlogCTA />
    </article>
  )
}
