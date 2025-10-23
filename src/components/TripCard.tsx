import { Link } from 'react-router-dom'
import { TripResponse } from '../types/response'

export default function TripCard({ trip }: { trip: TripResponse }) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🚌</span>
            <div>
              <h4 className="font-bold text-lg">{trip.departure}</h4>
              <p className="text-blue-100 text-sm">Điểm đi</p>
            </div>
          </div>
          <div className="text-center">
            <div className="w-8 h-0.5 bg-white/30 mx-auto mb-1"></div>
            <span className="text-xs text-blue-100">→</span>
            <div className="w-8 h-0.5 bg-white/30 mx-auto mt-1"></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <h4 className="font-bold text-lg">{trip.destination}</h4>
              <p className="text-blue-100 text-sm">Điểm đến</p>
            </div>
            <span className="text-2xl">📍</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-4">
          {/* Description */}
          <div className="flex items-start space-x-3">
            <span className="text-lg">📝</span>
            <div>
              <p className="text-gray-600 text-sm leading-relaxed">{trip.description}</p>
            </div>
          </div>

          {/* Bus Info */}
          <div className="flex items-center space-x-3">
            <span className="text-lg">🚌</span>
            <div>
              <p className="text-sm text-gray-500">Xe buýt</p>
              <p className="font-semibold text-gray-900">{trip.busResponse?.name || 'Chưa xác định'}</p>
            </div>
          </div>

          {/* Price if available */}
          {trip.seatPrices && trip.seatPrices.length > 0 && (
            <div className="flex items-center space-x-3">
              <span className="text-lg">💰</span>
              <div>
                <p className="text-sm text-gray-500">Giá từ</p>
                <p className="font-bold text-green-600 text-lg">
                  {Math.min(...trip.seatPrices.map(sp => sp.price)).toLocaleString('vi-VN')} VNĐ
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <Link 
            to={`/trip/${trip.id}`}
            className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <span>👁️</span>
            <span className="font-semibold">Xem chi tiết</span>
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
