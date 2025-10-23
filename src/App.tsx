import { Link, Outlet, useLocation } from 'react-router-dom'
import { getLoginUrl, logout } from './auth'

export default function App() {
  const { pathname } = useLocation()
  const hasToken = typeof localStorage !== 'undefined' && !!localStorage.getItem('access_token')
  
  const navItems = [
    { path: '/', label: 'Trang chủ', icon: '🏠' },
    { path: '/profile', label: 'Hồ sơ', icon: '👤' },
    { path: '/customer', label: 'Khách hàng', icon: '👥' },
    { path: '/manager', label: 'Quản lý', icon: '⚙️' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-white font-bold text-lg">🚌</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900">BusTicket</h1>
                <p className="text-xs text-gray-500 -mt-1">Đặt vé xe buýt</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === item.path
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-3">
              {hasToken ? (
                <button 
                  className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-sm hover:shadow-md"
                  onClick={() => logout()}
                >
                  <span>🚪</span>
                  <span className="hidden sm:inline">Đăng xuất</span>
                </button>
              ) : (
                <a 
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
                  href={getLoginUrl()}
                >
                  <span>🔑</span>
                  <span className="hidden sm:inline">Đăng nhập</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
