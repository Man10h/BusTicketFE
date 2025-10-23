import { useEffect, useState } from 'react'
import { getProfile, updateProfile, updateProfileMultipart } from '../services/customerApi'
import { UserResponse } from '../types/response'

export default function Profile(){
  const [user, setUser] = useState<UserResponse | null>(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [roleId, setRoleId] = useState<number | ''>('')
  const [msg, setMsg] = useState('')
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    getProfile()
      .then(setUser)
      .catch(() => setError('Need valid Bearer token'))
  }, [])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setSaving(true)
    setMsg('')
    try {
      if (file) {
        const form = new FormData()
        form.append('id', user.id)
        form.append('multipartFiles', file)
        if (roleId !== '') form.append('roleId', String(roleId))
        const updated = await updateProfileMultipart(form)
        setUser(updated)
      } else if (roleId !== '') {
        const updated = await updateProfile({ id: user.id, roleId: Number(roleId) })
        setUser(updated)
      } else {
        setMsg('No changes to update')
        return
      }
      setMsg('Profile updated')
      setEditing(false)
      setFile(null)
      setRoleId('')
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  const avatarUrl = user?.imageResponses && user.imageResponses.length > 0 ? user.imageResponses[0].url : undefined

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-6">
          <div className="relative">
            {avatarUrl ? (
              <img 
                src={avatarUrl} 
                alt="avatar" 
                className="w-24 h-24 rounded-full border-4 border-white/20 shadow-lg object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/20 flex items-center justify-center">
                <span className="text-4xl">👤</span>
              </div>
            )}
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">Hồ sơ cá nhân</h1>
            <p className="text-purple-100">Quản lý thông tin và cài đặt tài khoản của bạn</p>
          </div>
        </div>
      </div>

      {/* Error & Success Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center">
            <span className="text-red-500 text-xl mr-3">⚠️</span>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}
      
      {msg && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center">
            <span className="text-green-500 text-xl mr-3">✅</span>
            <p className="text-green-700">{msg}</p>
          </div>
        </div>
      )}

      {user && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <span className="text-2xl mr-3">👤</span>
                  Thông tin cá nhân
                </h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tên đăng nhập</label>
                      <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                        <span className="text-2xl">👤</span>
                        <span className="text-gray-900 font-medium">{user.username || 'Chưa có'}</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                        <span className="text-2xl">📧</span>
                        <span className="text-gray-900 font-medium">{user.email || 'Chưa có'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vai trò</label>
                      <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                        <span className="text-2xl">🔑</span>
                        <span className="text-gray-900 font-medium">{user.role || 'Chưa có'}</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                      <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                        <span className="text-2xl">✅</span>
                        <span className="text-green-800 font-medium">Hoạt động</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Sidebar */}
          <div className="space-y-6">
            {/* Edit Profile Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <span className="text-xl mr-3">⚙️</span>
                  Cài đặt
                </h3>
              </div>
              
              <div className="p-6">
                {!editing ? (
                  <button 
                    onClick={() => setEditing(true)}
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    <span>✏️</span>
                    <span>Chỉnh sửa hồ sơ</span>
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="flex items-center">
                          <span className="text-lg mr-2">🔑</span>
                          Thay đổi vai trò (tùy chọn)
                        </span>
                      </label>
                      <input 
                        type="number" 
                        value={roleId} 
                        onChange={e => setRoleId(e.target.value === '' ? '' : Number(e.target.value))} 
                        placeholder="Nhập ID vai trò..." 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <span className="flex items-center">
                          <span className="text-lg mr-2">🖼️</span>
                          Ảnh đại diện (tùy chọn)
                        </span>
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={e => setFile(e.target.files?.[0] || null)} 
                          className="hidden"
                          id="avatar-upload"
                        />
                        <label htmlFor="avatar-upload" className="cursor-pointer">
                          <div className="text-4xl mb-2">📷</div>
                          <p className="text-gray-600 text-sm">Nhấp để chọn ảnh</p>
                          {file && (
                            <p className="text-blue-600 text-sm mt-1">Đã chọn: {file.name}</p>
                          )}
                        </label>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button 
                        type="button"
                        onClick={onSubmit}
                        disabled={saving}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                      >
                        <span>{saving ? '⏳' : '💾'}</span>
                        <span>{saving ? 'Đang cập nhật...' : 'Cập nhật'}</span>
                      </button>
                      
                      <button 
                        type="button" 
                        onClick={() => { setEditing(false); setFile(null); setRoleId(''); }}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        <span>❌</span>
                        <span>Hủy</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <span className="text-xl mr-3">📊</span>
                  Thống kê
                </h3>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tham gia từ</span>
                  <span className="font-semibold text-gray-900">Hôm nay</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Trạng thái</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Hoạt động</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Bảo mật</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Bảo mật cao</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
