import { ProductSidebarServer } from '@/components/products/ProductSidebarServer'
import { ProductGridServer } from '@/components/products/ProductGridServer'

export async function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Main content */}
      <div className="flex-1 min-w-0">
        {children}

        {/* Products at bottom of blog post */}
        <ProductGridServer 
          title="Recommended Products" 
          subtitle="Hand-picked products to support your health journey" 
        />
      </div>

      {/* Sidebar with products */}
      <aside className="w-full lg:w-72 flex-shrink-0 hidden lg:block">
        <ProductSidebarServer />
      </aside>
    </div>
  )
}
