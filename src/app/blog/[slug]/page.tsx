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
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-brand-near-black mt-6 mb-3" id="$1">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-brand-near-black mt-8 mb-3" id="$1">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-brand-near-black mt-8 mb-4" id="$1">$1</h1>')
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-brand-near-black">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-brand-dark-green hover:underline font-medium" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/^\s*[-*]\s+(.*)$/gim, '<li class="ml-5 mb-2 text-brand-warm-dark leading-relaxed">$1</li>')
    .replace(/^\s*\d+\.\s+(.*)$/gim, '<li class="ml-5 mb-2 list-decimal text-brand-warm-dark leading-relaxed">$1</li>')
    .replace(/^>\s+(.*$)/gim, '<blockquote class="border-l-4 border-brand-wise-green pl-4 py-3 my-4 bg-brand-light-mint/50 italic text-brand-warm-dark text-sm rounded-r">$1</blockquote>')
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-brand-near-black text-brand-light-mint p-4 rounded-lg overflow-x-auto my-4 text-sm"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-brand-light-mint text-brand-dark-green px-1.5 py-0.5 rounded text-xs font-mono">$1</code>')
    .replace(/^---$/gim, '<hr class="my-6 border-brand-warm-light" />')
    .replace(/\n\n/g, '</p><p class="mb-4 text-brand-warm-dark leading-relaxed">')

  html = '<p class="mb-4 text-brand-warm-dark leading-relaxed">' + html + '</p>'
  html = html.replace(/<p class="mb-4 text-brand-warm-dark leading-relaxed"><\/p>/g, '')
  
  // Wrap lists in ul/ol tags
  html = html.replace(/(<li class="ml-5 mb-2 text-brand-warm-dark leading-relaxed">[\s\S]*?<\/li>)+/g, '<ul class="space-y-2 my-4">$&</ul>')
  html = html.replace(/(<li class="ml-5 mb-2 list-decimal text-brand-warm-dark leading-relaxed">[\s\S]*?<\/li>)+/g, '<ol class="space-y-2 my-4 list-decimal">$&</ol>')
  
  return html
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug)

  if (!post || !post.isPublished) {
    notFound()
  }

  const relatedPosts = await getRelatedPosts(params.slug, 3)

  return (
    <article className="min-h-screen bg-brand-canvas">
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
