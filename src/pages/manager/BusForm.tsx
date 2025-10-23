import { useEffect, useState } from 'react'
import type React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createBus, getBusById, updateBus } from '../../services/managerApi'

export default function BusForm(){
  const { id } = useParams()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [numberOfSeats, setNumberOfSeats] = useState<number>(40)
  const [files, setFiles] = useState<FileList | null>(null)
  const [loading, setLoading] = useState(false)
  const isEdit = Boolean(id)

  useEffect(() => {
    if (!id) return
    (async () => {
      setLoading(true)
      try {
        const bus = await getBusById(Number(id))
        setName(bus?.name || '')
        setDescription(bus?.description || '')
        setNumberOfSeats(bus?.numberOfSeats || 40)
      } finally { setLoading(false) }
    })()
  }, [id])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData()
    if (isEdit) fd.append('id', String(id))
    fd.append('name', name)
    fd.append('description', description)
    fd.append('numberOfSeats', String(numberOfSeats))
    if (files) {
      Array.from(files as FileList).forEach((f: File) => fd.append('multipartFiles', f))
    }
    setLoading(true)
    try {
      if (isEdit) await updateBus(fd)
      else await createBus(fd)
      navigate('/manager')
    } finally { setLoading(false) }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-6">
          <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
            <span className="text-3xl">🚌</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {isEdit ? '✏️ Chỉnh sửa xe buýt' : '➕ Thêm xe buýt mới'}
            </h1>
            <p className="text-indigo-100">
              {isEdit ? 'Cập nhật thông tin xe buýt' : 'Tạo xe buýt mới cho hệ thống'}
            </p>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">
              {isEdit ? 'Đang tải thông tin xe...' : 'Đang xử lý...'}
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="text-2xl mr-3">📝</span>
            Thông tin xe buýt
          </h2>
        </div>
        
        <form onSubmit={onSubmit} className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Basic Info */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">🚌</span>
                    Tên xe buýt *
                  </span>
                </label>
                <input 
                  value={name} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} 
                  required 
                  placeholder="Nhập tên xe buýt..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">💺</span>
                    Số ghế *
                  </span>
                </label>
                <input 
                  type='number' 
                  value={numberOfSeats} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNumberOfSeats(Number(e.target.value))} 
                  min={1} 
                  required 
                  placeholder="Nhập số ghế..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md"
                />
              </div>
            </div>

            {/* Description & Images */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">📝</span>
                    Mô tả
                  </span>
                </label>
                <textarea 
                  value={description} 
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)} 
                  placeholder="Nhập mô tả về xe buýt..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md resize-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">🖼️</span>
                    Hình ảnh xe buýt
                  </span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-indigo-400 transition-colors">
                  <input 
                    type='file' 
                    multiple 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFiles(e.target.files)} 
                    className="hidden"
                    id="bus-images"
                    accept="image/*"
                  />
                  <label htmlFor="bus-images" className="cursor-pointer">
                    <div className="text-4xl mb-3">📷</div>
                    <p className="text-gray-600 mb-2">Nhấp để chọn hình ảnh</p>
                    <p className="text-sm text-gray-500">Có thể chọn nhiều ảnh cùng lúc</p>
                    {files && files.length > 0 && (
                      <div className="mt-3">
                        <p className="text-indigo-600 text-sm font-medium">
                          Đã chọn {files.length} ảnh
                        </p>
                        <div className="mt-2 space-y-1">
                          {Array.from(files).map((file, index) => (
                            <p key={index} className="text-xs text-gray-500">{file.name}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Card */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-xl mr-2">👁️</span>
              Xem trước
            </h3>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🚌</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{name || 'Tên xe buýt'}</h4>
                  <p className="text-sm text-gray-600">{description || 'Mô tả xe buýt'}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-indigo-600">{numberOfSeats || 0} ghế</div>
                  <div className="text-sm text-gray-500">Số ghế</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button 
              type='button' 
              onClick={() => navigate('/manager')}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors shadow-lg"
            >
              <span>❌</span>
              <span>Hủy</span>
            </button>
            <button 
              type='submit'
              disabled={loading}
              className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>{loading ? '⏳' : (isEdit ? '💾' : '➕')}</span>
              <span>{loading ? 'Đang xử lý...' : (isEdit ? 'Cập nhật xe buýt' : 'Tạo xe buýt')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
