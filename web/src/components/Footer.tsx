import { Link } from 'react-router-dom'
import { Store } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 text-gray-300 mt-auto overflow-hidden">
      {/* Gradient hairline on top */}
      <div className="h-1 w-full bg-brand-gradient" />

      {/* Soft glow in the corner */}
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-primary-600/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-gradient">
                <Store className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                GoMarket
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Your one-stop destination for all your shopping needs. Quality products at great prices.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-[0.14em]">Shop</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/products" className="hover:text-accent-300 transition-colors">All Products</Link></li>
              <li><Link to="/products?order_by=created_at&order_desc=true" className="hover:text-accent-300 transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-[0.14em]">Account</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/profile" className="hover:text-accent-300 transition-colors">My Profile</Link></li>
              <li><Link to="/orders" className="hover:text-accent-300 transition-colors">My Orders</Link></li>
              <li><Link to="/cart" className="hover:text-accent-300 transition-colors">My Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-[0.14em]">Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-accent-300 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-accent-300 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-accent-300 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} GoMarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
