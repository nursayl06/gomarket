import { Link, useNavigate } from 'react-router-dom'
import {
  Heart,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Store,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/hooks/useCart'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const { cart } = useCart()
  const cartCount = cart.items.reduce((sum, l) => sum + l.quantity, 0)

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-gradient shadow-lift group-hover:scale-105 transition-transform">
              <Store className="h-5 w-5 text-white" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight text-gradient">
              GoMarket
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className="text-sm font-semibold text-gray-600 px-4 py-2 rounded-xl hover:text-primary-700 hover:bg-primary-50 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-sm font-semibold text-gray-600 px-4 py-2 rounded-xl hover:text-primary-700 hover:bg-primary-50 transition-colors"
            >
              Products
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/cart"
                  className="relative p-2.5 rounded-xl text-gray-600 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[1.25rem] h-[1.25rem] bg-accent-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center px-1 ring-2 ring-white">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 p-1 pr-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <div className="h-9 w-9 bg-brand-gradient rounded-full flex items-center justify-center shadow-sm">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span className="hidden sm:block text-sm font-semibold text-gray-700 max-w-[120px] truncate">
                      {user?.username || user?.email}
                    </span>
                  </button>

                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                      <Link
                        to="/profile"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Package className="h-4 w-4" />
                        My Orders
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Heart className="h-4 w-4" />
                        Wishlist
                      </Link>
                      {user?.role === 'admin' && (
                        <>
                          <div className="border-t border-gray-100 my-1" />
                          <Link
                            to="/admin/products"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-primary-600 hover:bg-primary-50"
                          >
                            <Settings className="h-4 w-4" />
                            Admin Panel
                          </Link>
                        </>
                      )}
                      <div className="border-t border-gray-100 my-1" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-gray-600 hover:text-primary-700 hover:bg-primary-50 transition-colors px-4 py-2 rounded-xl"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-bold bg-brand-gradient text-white px-5 py-2.5 rounded-xl shadow-lift hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
