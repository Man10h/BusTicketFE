import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteBus, getAllBus } from '../../services/managerApi'

type PageResp = { content?: any[]; totalPages?: number } | any

export default function BusList(){
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState<PageResp>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const load = async () => {
    setLoading(true)
    try {
      setError('')
      const res = await getAllBus(page, pageSize)
      setData(res)
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load buses')
      setData([])
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [page, pageSize])

  const onDelete = async (id: number) => {
    if (!confirm('Delete this bus?')) return
    await deleteBus(id)
    load()
  }

  const list: any[] = Array.isArray(data) ? data : (data?.content || data?.buses || []) // handle array or paged wrapper

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">🚌 Quản lý xe buýt</h1>
            <p className="text-green-100">Quản lý danh sách xe buýt và chuyến đi</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{list.length}</div>
            <div className="text-green-100 text-sm">Tổng số xe</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <Link 
          to={'/manager/bus/new'}
          className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <span className="text-xl">🚌</span>
          <span className="font-semibold">Thêm xe mới</span>
        </Link>
        <Link 
          to={'/manager/trip/new'}
          className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <span className="text-xl">🛣️</span>
          <span className="font-semibold">Tạo chuyến đi</span>
        </Link>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-200 border-t-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Đang tải danh sách xe...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {!!error && !loading && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center">
            <span className="text-red-500 text-xl mr-3">⚠️</span>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Bus List */}
      {!loading && list.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <span className="text-2xl mr-3">🚌</span>
              Danh sách xe buýt
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tên xe</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Số ghế</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Mô tả</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {list.map((b: any, index) => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-blue-600 font-bold text-sm">#{b.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">🚌</span>
                        <span className="font-semibold text-gray-900">{b.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">💺</span>
                        <span className="text-gray-900">{b.numberOfSeats}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-600 text-sm">{b.description || 'Không có mô tả'}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link 
                          to={`/manager/bus/${b.id}`}
                          className="flex items-center space-x-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <span>✏️</span>
                          <span>Chỉnh sửa</span>
                        </Link>
                        <button 
                          onClick={() => onDelete(b.id)}
                          className="flex items-center space-x-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <span>🗑️</span>
                          <span>Xóa</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && list.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
          <div className="text-6xl mb-4">🚌</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có xe buýt nào</h3>
          <p className="text-gray-600 mb-6">Hãy thêm xe buýt đầu tiên để bắt đầu quản lý</p>
          <Link 
            to={'/manager/bus/new'}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
          >
            <span className="text-xl">➕</span>
            <span>Thêm xe buýt đầu tiên</span>
          </Link>
        </div>
      )}

      {/* Pagination */}
      {list.length > 0 && (
        <div className="flex items-center justify-center space-x-4">
          <button 
            disabled={page === 0} 
            onClick={() => setPage(p => p - 1)}
            className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <span>←</span>
            <span>Trước</span>
          </button>
          
          <div className="flex items-center space-x-2">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
              {page + 1}
            </span>
            <span className="text-gray-500">/</span>
            <span className="text-gray-500">{Math.ceil((data?.totalElements || 0) / pageSize)}</span>
          </div>
          
          <button 
            onClick={() => setPage(p => p + 1)}
            className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
          >
            <span>Sau</span>
            <span>→</span>
          </button>
          
          <select 
            value={pageSize} 
            onChange={e => setPageSize(Number(e.target.value))}
            className="ml-4 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          >
            <option value={5}>5 xe/trang</option>
            <option value={10}>10 xe/trang</option>
            <option value={20}>20 xe/trang</option>
          </select>
        </div>
      )}
    </div>
  )
}
