import { Link, useLocation } from 'react-router-dom'
import { Bell, Search } from 'lucide-react'
import { Logo } from './Logo'

const navLinks = [
  { path: '/home', label: 'Home' },
  { path: '/jobs', label: 'Find Jobs' },
  { path: '/organizations', label: 'Organization' },
  { path: '/news', label: 'News' }
]

export function Navbar() {
  const location = useLocation()

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
