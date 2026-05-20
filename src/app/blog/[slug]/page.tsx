import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft, Tag, User, FileText } from 'lucide-react'
import { getPostBySlug, getRelatedPosts } from '@/lib/blogService'
import { getCategoryColor } from '@/types/blog'
import { AuthorBio } from '@/components/blog/AuthorBio'
import { getCanonicalUrl } from '@/lib/canonical'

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

// Simple markdown-to-HTML converter
function renderMarkdown(content: string): string {
  if (!content) return ''
  
  let html = content
    // Headers
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-brand-near-black mt-8 mb-4">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-brand-near-black mt-10 mb-4">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-brand-near-black mt-10 mb-6">$1</h1>')
    // Bold and italic
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-brand-dark-green hover:underline" target="_blank" rel="noopener noreferrer">$1</a>')
    // Unordered lists
    .replace(/^\s*[-*]\s+(.*)$/gim, '<li class="ml-6 mb-2 text-brand-warm-dark">$1</li>')
    // Ordered lists
    .replace(/^\s*\d+\.\s+(.*)$/gim, '<li class="ml-6 mb-2 list-decimal text-brand-warm-dark">$1</li>')
    // Blockquotes
    .replace(/^>\s+(.*$)/gim, '<blockquote class="border-l-4 border-brand-wise-green pl-4 py-2 my-4 bg-brand-light-mint italic text-brand-warm-dark">$1</blockquote>')
    // Code blocks
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-brand-near-black text-brand-light-mint p-4 rounded-card overflow-x-auto my-4"><code>$1</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="bg-brand-light-mint text-brand-dark-green px-1.5 py-0.5 rounded-pill text-sm font-mono">$1</code>')
    // Horizontal rules
    .replace(/^---$/gim, '<hr class="my-8 border-brand-warm-dark/20" />')
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="mb-4 text-brand-warm-dark leading-relaxed">')

  // Wrap in paragraph tags
  html = '<p class="mb-4 text-brand-warm-dark leading-relaxed">' + html + '</p>'
  
  // Clean up empty paragraphs
  html = html.replace(/<p class="mb-4 text-brand-warm-dark leading-relaxed"><\/p>/g, '')
  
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
      {/* Hero Section */}
      <header className="page-hero">
        <div className="container-custom py-12 md:py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-wise-green rounded-pill mb-6">
            <FileText className="w-8 h-8 text-brand-dark-green" />
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-brand-light-mint hover:text-brand-canvas transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          
          <div className="max-w-4xl">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${getCategoryColor(post.category)}`}>
                {post.category}
              </span>
              
              <h1 className="font-display text-4xl md:text-6xl font-black mb-6 leading-[0.9] text-brand-canvas">
                {post.title}
              </h1>
              
              <p className="text-lg md:text-xl text-brand-light-mint mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-brand-light-mint">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="container-custom -mt-6">
          <div className="max-w-4xl mx-auto">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-card shadow-ring"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          {/* Article content */}
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content || '') }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-brand-warm-dark/20">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-brand-gray" />
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-brand-light-mint text-brand-dark-green rounded-pill text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Author Bio */}
          <AuthorBio 
            name="Lety Prendergast"
            title="BSc Nutrition and Food Management, Registered Associate Nutritionist (ANutr)"
            bio="Lety is a first-class graduate in Nutrition and Food Management from the University of West London with practical experience in NHS diabetes education and nutrition copywriting. She is a Registered Associate Nutritionist (ANutr, Registration: 40206) passionate about promoting public health through evidence-based nutrition strategies."
            avatarUrl="/images/authors/lety-prendergast.png"
            credentialsUrl="https://www.linkedin.com/in/lety-prendergast-anutr-985399201/"
          />
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-brand-light-surface py-12">
          <div className="container-custom">
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.slug}`}
                  className="card card-hover p-6"
                >
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mb-3 ${getCategoryColor(relatedPost.category)}`}>
                    {relatedPost.category}
                  </span>
                  <h3 className="font-semibold text-brand-near-black mb-2 line-clamp-2 group-hover:text-brand-dark-green">
                    {relatedPost.title}
                  </h3>
                  <p className="text-sm text-brand-warm-dark line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-xs text-brand-gray">
                    <Clock className="w-3 h-3" />
                    {relatedPost.readTime}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-brand-near-black text-brand-canvas py-12">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] mb-4">Calculate Your Daily Calories</h2>
          <p className="text-brand-light-mint mb-6 max-w-2xl mx-auto">
            Use our free NHS-aligned calorie calculator to find out your BMR and TDEE.
          </p>
          <Link
            href="/#calculator"
            className="btn-primary"
          >
            Try Calculator Free
          </Link>
        </div>
      </section>
    </article>
  )
}
