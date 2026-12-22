import { ArrowRight, ShoppingBag, Star, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { productsApi } from '@/api/products'
import { categoriesApi } from '@/api/categories'
import { useAuth } from '@/context/AuthContext'
import ProductCard from '@/components/ProductCard'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function HomePage() {
  const { isAuthenticated } = useAuth()
  const { data: productsData, isLoading: loadingProducts } = useQuery({
    queryKey: ['products', { page: 1, limit: 8 }],
    queryFn: () => productsApi.getProducts({ page: 1, limit: 8 }),
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.getCategories,
  })

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-brand-gradient text-white overflow-hidden">
        {/* Colour blobs */}
        <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-accent-400/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-primary-300/30 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_55%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="max-w-4xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] border border-white/25 mb-6">
              <Star className="h-3.5 w-3.5 fill-highlight-300 text-highlight-300" />
              New season, new deals
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
              Discover Amazing
              <br />
              Products at{' '}
              <span className="bg-gradient-to-r from-highlight-300 to-white bg-clip-text text-transparent">
                Great Prices
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mb-10 leading-relaxed">
              Shop thousands of products across all categories. Fast shipping, easy returns, and top-notch customer service.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-2xl hover:-translate-y-0.5 hover:shadow-glow transition-all duration-200 shadow-xl text-base"
              >
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-colors border-2 border-white/30 text-base"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Floating cards */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4">
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/25 shadow-glow animate-float">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-highlight-400 rounded-xl">
                <Star className="h-5 w-5 text-white fill-white" />
              </div>
              <div>
                <p className="text-xs text-white/70 font-semibold uppercase tracking-wider">Average Rating</p>
                <p className="font-extrabold text-xl">4.8 / 5</p>
              </div>
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/25 shadow-glow animate-float [animation-delay:1.5s]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-400 rounded-xl">
                <Truck className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/70 font-semibold uppercase tracking-wider">Free Shipping</p>
                <p className="font-extrabold text-lg">Orders over $50</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50', tint: 'from-primary-500 to-primary-700' },
              { icon: ShoppingBag, title: 'Easy Returns', desc: '30-day return policy', tint: 'from-accent-400 to-accent-600' },
              { icon: Star, title: 'Top Quality', desc: 'Verified products', tint: 'from-highlight-400 to-highlight-600' },
              { icon: ArrowRight, title: 'Fast Delivery', desc: '2-3 business days', tint: 'from-emerald-400 to-emerald-600' },
            ].map(({ icon: Icon, title, desc, tint }) => (
              <div key={title} className="flex items-center gap-3.5">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${tint} shadow-soft`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-8">
            <span className="eyebrow">Browse</span>
            <h2 className="section-title mt-2">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category_id=${category.id}`}
                className="group bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-soft hover:border-primary-200 hover:shadow-lift hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-brand-gradient-soft border border-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-gradient group-hover:border-transparent transition-all duration-300">
                  <ShoppingBag className="h-5 w-5 text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <p className="text-xs font-bold text-gray-700 group-hover:text-primary-700 transition-colors line-clamp-2">
                  {category.name}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8 gap-4">
          <div>
            <span className="eyebrow">Handpicked</span>
            <h2 className="section-title mt-2">Featured Products</h2>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-accent-600 hover:gap-2.5 transition-all shrink-0"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loadingProducts ? (
          <LoadingSpinner className="py-12" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productsData?.items?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="relative overflow-hidden bg-brand-gradient rounded-4xl p-10 md:p-16 text-white text-center shadow-lift">
          <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-highlight-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-accent-400/40 blur-3xl" />
          <h2 className="relative text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Ready to start shopping?
          </h2>
          <p className="relative text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of satisfied customers and discover your next favorite product.
          </p>
          <Link
            to="/products"
            className="relative inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-9 py-4 rounded-2xl hover:-translate-y-0.5 hover:shadow-glow transition-all duration-200 text-base"
          >
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
