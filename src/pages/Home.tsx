import { useEffect, useState } from 'react'
import { findTripByQuery } from '../services/homeApi'
import { QueryDTO, PagedTrips } from '../types/dto'
import SearchForm from '../components/SearchForm'
import TripCard from '../components/TripCard'

export default function Home() {
  const [query, setQuery] = useState<QueryDTO>({})
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState<PagedTrips | null>(null)
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const res = await findTripByQuery(query, page, pageSize)
      setData(res)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize])

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative px-8 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Tìm chuyến xe buýt
              <span className="block text-blue-200">phù hợp nhất</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Đặt vé xe buýt nhanh chóng, an toàn và tiện lợi. Hàng nghìn chuyến xe mỗi ngày để bạn lựa chọn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center text-white/90">
                <span className="text-2xl mr-3">🚌</span>
                <span className="font-medium">Hàng nghìn chuyến xe</span>
              </div>
              <div className="flex items-center text-white/90">
                <span className="text-2xl mr-3">🛡️</span>
                <span className="font-medium">An toàn tuyệt đối</span>
              </div>
              <div className="flex items-center text-white/90">
                <span className="text-2xl mr-3">⚡</span>
                <span className="font-medium">Đặt vé nhanh chóng</span>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <SearchForm value={query} onChange={setQuery} onSearch={() => { setPage(0); load() }} />
      </div>

      {/* Results */}
      {loading && (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
              <div className="absolute inset-0 animate-pulse rounded-full h-12 w-12 border-4 border-blue-100 mx-auto"></div>
            </div>
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Đang tìm kiếm chuyến xe...</h3>
              <p className="text-gray-600">Vui lòng chờ trong giây lát</p>
            </div>
            <div className="mt-4 flex justify-center space-x-1">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      )}
      
      {!loading && data && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Kết quả tìm kiếm
              <span className="text-blue-600 ml-2">({data.trips.length} chuyến)</span>
            </h2>
            <div className="text-sm text-gray-500">
              Trang {page + 1} / {data.totalPages}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.trips.map((t, index) => (
              <div 
                key={t.id} 
                className="animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <TripCard trip={t} />
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex items-center justify-center space-x-4 pt-8">
            <button
              className="flex items-center space-x-2 px-6 py-3 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
              disabled={page===0}
              onClick={() => setPage(p=>p-1)}
            >
              <span>←</span>
              <span>Trước</span>
            </button>
            
            <div className="flex items-center space-x-2">
              <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
                {page + 1}
              </span>
              <span className="text-gray-500">/</span>
              <span className="text-gray-500">{data.totalPages}</span>
            </div>
            
            <button
              className="flex items-center space-x-2 px-6 py-3 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
              disabled={(data.totalPages !== undefined) && (page + 1 >= data.totalPages)}
              onClick={() => setPage(p=>p+1)}
            >
              <span>Sau</span>
              <span>→</span>
            </button>
            
            <select
              className="ml-4 px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              value={pageSize}
              onChange={e=>setPageSize(Number(e.target.value))}
            >
              <option value={5}>5 chuyến/trang</option>
              <option value={10}>10 chuyến/trang</option>
              <option value={20}>20 chuyến/trang</option>
            </select>
          </div>
        </div>
      )}
    </div>
  )
}
