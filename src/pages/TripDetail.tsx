import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { findTripById } from '../services/homeApi'
import { TripResponse } from '../types/response'
import { createTicket } from '../services/customerApi'

export default function TripDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [trip, setTrip] = useState<TripResponse | null>(null)
  const [selected, setSelected] = useState<number[]>([])
  const [working, setWorking] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    findTripById(Number(id)).then(setTrip)
  }, [id])

  const seatCells = useMemo(() => {
    const spList = trip?.seatPriceResponses || []
    if (spList.length) {
      return spList
        .map((sp: any) => ({
          id: sp?.id as number,
          name: sp?.seat?.name || sp?.seatResponse?.name,
          available: sp?.isAvailable === true,
          hasPrice: true,
        }))
        .filter((x: any) => !!x.name && x.id != null)
    }
    // Fallback: show bus layout but disabled when no seat prices
    const busSeats = trip?.busResponse?.seatResponses || []
    return busSeats
      .map((s: any, i: number) => ({ id: undefined as any, name: s?.name || String(i + 1), available: false, hasPrice: false }))
      .filter((x: any) => !!x.name)
  }, [trip])

  const priceById = useMemo(() => {
    const map = new Map<number, number>()
    ;(trip?.seatPriceResponses || []).forEach((sp: any) => {
      if (sp?.id != null) map.set(sp.id as number, sp?.price || 0)
    })
    return map
  }, [trip])

  const totalPrice = useMemo(() => {
    return selected.reduce((sum, id) => sum + (priceById.get(id) || 0), 0)
  }, [selected, priceById])

  const toggleSelect = (sid: number, available: boolean) => {
    if (!available) return
    setSelected(prev => prev.includes(sid) ? prev.filter(x=>x!==sid) : [...prev, sid])
  }

  const submitTicket = async () => {
    if (!trip) return
    if (selected.length === 0) { alert('Chọn ít nhất 1 ghế trống'); return }
    setWorking(true)
    setError('')
    try {
      await createTicket({
        seatPriceIdList: selected,
        tripId: trip.id,
        busId: trip.busResponse?.id,
      } as any)
      navigate('/customer')
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || 'Tạo vé thất bại')
    } finally { setWorking(false) }
  }

  if (!trip) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải thông tin chuyến xe...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {trip.departure} → {trip.destination}
            </h1>
            <p className="text-blue-100 text-lg">{trip.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{trip.busResponse?.numberOfSeats || 0}</div>
            <div className="text-blue-100 text-sm">Tổng số ghế</div>
          </div>
        </div>
      </div>

      {/* Trip Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Bus Info */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-3">🚌</span>
            Thông tin xe buýt
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🚌</span>
              <div>
                <p className="font-semibold text-gray-900">{trip.busResponse?.name}</p>
                <p className="text-sm text-gray-600">Tên xe buýt</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">💺</span>
              <div>
                <p className="font-semibold text-gray-900">{trip.busResponse?.numberOfSeats} ghế</p>
                <p className="text-sm text-gray-600">Số ghế</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trip Details */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-3">🕐</span>
            Chi tiết chuyến
          </h3>
          <div className="space-y-3">
            {trip.tripDetailResponses?.map((d, index) => (
              <div key={d.id} className="flex items-center space-x-3">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="font-semibold text-gray-900">
                    {new Date(d.dateTime).toLocaleDateString('vi-VN')}
                  </p>
                  <p className="text-sm text-gray-600">
                    {d.startTime} - {d.endTime}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-3">💰</span>
            Tổng tiền
          </h3>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {totalPrice.toLocaleString('vi-VN')} VNĐ
            </div>
            <p className="text-gray-600 text-sm">
              {selected.length} ghế đã chọn
            </p>
          </div>
        </div>
      </div>

      {/* Seat Selection */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="text-2xl mr-3">💺</span>
            Chọn ghế
          </h2>
        </div>
        
        <div className="p-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <div className="flex items-center">
                <span className="text-red-500 text-xl mr-3">⚠️</span>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          {(() => {
            let seats = seatCells.length ? seatCells : []
            if (!seats.length) {
              const n = trip.busResponse?.numberOfSeats || 0
              seats = Array.from({ length: n }, (_, i) => ({ id: undefined as any, name: String(i + 1), available: false, hasPrice: false }))
            }

            return (
              <div className="space-y-6">
                {/* Seat Grid */}
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
                  {seats.map((s: any) => {
                    const isSelected = s.id != null && selected.includes(s.id)
                    const isOccupied = !s.available
                    const isAvailable = s.available && s.id != null
                    
                    return (
                      <button
                        key={s.id || s.name}
                        type='button'
                        onClick={() => s.id != null && toggleSelect(s.id, s.available)}
                        disabled={!isAvailable}
                        className={`
                          w-12 h-12 rounded-lg border-2 font-semibold text-sm transition-all duration-200
                          ${isOccupied 
                            ? 'bg-red-100 border-red-300 text-red-700 cursor-not-allowed' 
                            : isSelected 
                            ? 'bg-green-500 border-green-600 text-white shadow-lg transform scale-105' 
                            : isAvailable 
                            ? 'bg-white border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-400 hover:shadow-md' 
                            : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                          }
                        `}
                        title={
                          isOccupied ? 'Đã có người' : 
                          isSelected ? 'Đã chọn' : 
                          isAvailable ? 'Có thể chọn' : 'Không khả dụng'
                        }
                      >
                        {s.name}
                      </button>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center space-x-8 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-100 border-2 border-red-300 rounded"></div>
                    <span className="text-gray-600">Đã có người</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 border-2 border-green-600 rounded"></div>
                    <span className="text-gray-600">Đã chọn</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded"></div>
                    <span className="text-gray-600">Có thể chọn</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Đã chọn {selected.length} ghế
                  </div>
                  <button 
                    type='button' 
                    onClick={submitTicket} 
                    disabled={working || selected.length === 0}
                    className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <span>{working ? '⏳' : '🎫'}</span>
                    <span>{working ? 'Đang tạo vé...' : 'Tạo vé'}</span>
                  </button>
                </div>
              </div>
            )
          })()}
        </div>
      </div>
    </div>
  )
}
