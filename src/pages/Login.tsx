import { getLoginUrl } from '../auth'

export default function Login(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-md w-full mx-4">
        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔑</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">Chào mừng trở lại!</h1>
            <p className="text-blue-100">Đăng nhập để tiếp tục sử dụng dịch vụ</p>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Đăng nhập tài khoản</h2>
              <p className="text-gray-600">Sử dụng Keycloak để xác thực an toàn</p>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="text-sm">Bảo mật cao với OAuth 2.0</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="text-sm">Đăng nhập một lần cho tất cả dịch vụ</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="text-sm">Quản lý thông tin cá nhân dễ dàng</span>
              </div>
            </div>

            {/* Login Button */}
            <button 
              onClick={() => { window.location.href = getLoginUrl() }}
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span className="text-xl">🚀</span>
              <span className="font-semibold text-lg">Đăng nhập với Keycloak</span>
            </button>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500">
                Bằng cách đăng nhập, bạn đồng ý với 
                <a href="#" className="text-blue-600 hover:underline ml-1">Điều khoản sử dụng</a>
                {' '}và{' '}
                <a href="#" className="text-blue-600 hover:underline">Chính sách bảo mật</a>
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Cần hỗ trợ? 
            <a href="#" className="text-blue-600 hover:underline ml-1">Liên hệ chúng tôi</a>
          </p>
        </div>
      </div>
    </div>
  )
}
