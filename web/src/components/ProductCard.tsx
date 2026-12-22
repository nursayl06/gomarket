import { Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { cartStore } from '@/api/cart'
import { wishlistApi } from '@/api/wishlist'
import { useAuth } from '@/context/AuthContext'
import type { Product } from '@/types'
import StarRating from './StarRating'
import StockBadge, { availableStock } from './StockBadge'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuth()
  const queryClient = useQueryClient()

  const { data: wishlist } = useQuery({
    queryKey: ['wishlist'],
    queryFn: wishlistApi.getWishlist,
    enabled: isAuthenticated,
  })

  const isWishlisted = wishlist?.some((w) => w.product_id === product.id)
  const available = availableStock(product)

  const handleAddToCart_ = () => {
    cartStore.add(product, 1)
    toast.success('Added to cart!')
  }

  const wishlistMutation = useMutation({
    mutationFn: async (): Promise<void> => {
      if (isWishlisted) {
        await wishlistApi.removeFromWishlist(product.id)
      } else {
        await wishlistApi.addToWishlist(product.id)
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] })
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
    },
    onError: () => toast.error('Failed to update wishlist'),
  })

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    handleAddToCart_()
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please login to use wishlist')
      return
    }
    wishlistMutation.mutate()
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white rounded-2xl shadow-soft border border-gray-100 hover:shadow-lift hover:border-primary-200 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-52 bg-brand-gradient-soft overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ShoppingCart className="h-16 w-16 text-primary-200" />
          </div>
        )}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full shadow-soft backdrop-blur transition-all hover:scale-110 ${
            isWishlisted
              ? 'bg-accent-500 text-white'
              : 'bg-white/90 text-gray-400 hover:text-accent-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute bottom-3 left-3">
          <StockBadge product={product} />
        </div>
      </div>

      <div className="p-5">
        {product.category && (
          <span className="text-[11px] text-accent-600 font-bold uppercase tracking-[0.14em]">
            {product.category.name}
          </span>
        )}
        <h3 className="mt-1.5 text-base font-bold text-gray-900 line-clamp-2 group-hover:text-primary-700 transition-colors">
          {product.name}
        </h3>

        <div className="mt-1 flex items-center gap-1">
          <StarRating rating={Math.round(product.average_rating || 0)} size="sm" />
          <span className="text-xs text-gray-500">
            ({product.review_count || 0})
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-extrabold text-gradient">
            ${product.price?.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={available === 0}
            className="flex items-center gap-1.5 px-4 py-2 bg-brand-gradient text-white text-xs font-bold rounded-xl shadow-sm hover:brightness-110 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </Link>
  )
}
