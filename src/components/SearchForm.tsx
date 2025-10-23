import { useState } from 'react'
import { QueryDTO } from '../types/dto'

type Props = {
  value: QueryDTO
  onChange: (q: QueryDTO) => void
  onSearch: () => void
}

export default function SearchForm({ value, onChange, onSearch }: Props) {
  const [local, setLocal] = useState<QueryDTO>(value)

  const update = (k: keyof QueryDTO, v: any) => {
    const next = { ...local, [k]: v }
    setLocal(next)
    onChange(next)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Tìm chuyến xe của bạn</h3>
        <p className="text-gray-600">Điền thông tin để tìm chuyến xe phù hợp nhất</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Departure */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <span className="flex items-center">
              <span className="text-lg mr-2">🚌</span>
              Điểm đi
            </span>
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
            placeholder='Nhập điểm đi...'
            value={local.departure || ''}
            onChange={e=>update('departure', e.target.value)}
          />
        </div>

        {/* Destination */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <span className="flex items-center">
              <span className="text-lg mr-2">📍</span>
              Điểm đến
            </span>
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
            placeholder='Nhập điểm đến...'
            value={local.destination || ''}
            onChange={e=>update('destination', e.target.value)}
          />
        </div>

        {/* Time */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <span className="flex items-center">
              <span className="text-lg mr-2">🕐</span>
              Giờ khởi hành
            </span>
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
            type='time'
            onChange={e=>update('startTime', e.target.value)}
          />
        </div>

        {/* Date */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <span className="flex items-center">
              <span className="text-lg mr-2">📅</span>
              Ngày khởi hành
            </span>
          </label>
          <input
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
            type='date'
            onChange={e=>update('dateTime', e.target.value)}
          />
        </div>
      </div>

      {/* Search Button */}
      <div className="flex justify-center pt-4">
        <button
          className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          onClick={onSearch}
        >
          <span className="text-xl">🔍</span>
          <span className="font-semibold text-lg">Tìm kiếm chuyến xe</span>
        </button>
      </div>
    </div>
  )
}
