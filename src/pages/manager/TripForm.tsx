import { useEffect, useState } from 'react'
import type React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createTrip, getBusById, getBusByName, updateTrip } from '../../services/managerApi'
import { TripDTO } from '../../types/dto'

export default function TripForm(){
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [form, setForm] = useState<TripDTO>({ price: 0 })
  const [dates, setDates] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // If editing, you might fetch existing trip by a manager endpoint (not provided); skipping for now.
  }, [id])

  const update = (k: keyof TripDTO, v: any) => setForm((prev: TripDTO) => ({ ...prev, [k]: v }))

  const addDate = (d: string) => {
    if (!d) return
    setDates((prev: string[]) => Array.from(new Set([...prev, d])))
  }
  const removeDate = (d: string) => setDates((prev: string[]) => prev.filter((x: string) => x !== d))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const normTime = (t?: string) => (t && t.length === 5 ? `${t}:00` : t)
    const payload: TripDTO = {
      ...form,
      startTime: normTime(form.startTime),
      endTime: normTime(form.endTime),
      dateTimes: dates,
    }
    // basic client-side validations to avoid backend 400
    if (!payload.busId || payload.busId <= 0) {
      alert('Please enter a valid Bus ID')
      return
    }
    if (payload.startTime && payload.endTime && payload.endTime < payload.startTime) {
      alert('End time must be after start time')
      return
    }
    try {
      await getBusById(payload.busId)
    } catch {
      alert('Bus not found')
      return
    }
    setLoading(true)
    try {
      if (isEdit) await updateTrip({ ...payload, id: Number(id) })
      else await createTrip(payload)
      navigate('/manager')
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data || err?.message || 'Request failed'
      alert(`Create/Update trip failed: ${msg}`)
      console.error('Trip submit error:', err)
      return
    } finally { setLoading(false) }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-6">
          <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
            <span className="text-3xl">🛣️</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {isEdit ? '✏️ Chỉnh sửa chuyến đi' : '➕ Tạo chuyến đi mới'}
            </h1>
            <p className="text-purple-100">
              {isEdit ? 'Cập nhật thông tin chuyến đi' : 'Tạo chuyến đi mới cho hệ thống'}
            </p>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">
              {isEdit ? 'Đang tải thông tin chuyến...' : 'Đang xử lý...'}
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="text-2xl mr-3">📝</span>
            Thông tin chuyến đi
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
                    Điểm đi *
                  </span>
                </label>
                <input 
                  value={form.departure || ''} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('departure', e.target.value)} 
                  required 
                  placeholder="Nhập điểm đi..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">📍</span>
                    Điểm đến *
                  </span>
                </label>
                <input 
                  value={form.destination || ''} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('destination', e.target.value)} 
                  required 
                  placeholder="Nhập điểm đến..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">📝</span>
                    Mô tả
                  </span>
                </label>
                <textarea 
                  value={form.description || ''} 
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => update('description', e.target.value)} 
                  placeholder="Nhập mô tả chuyến đi..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md resize-none"
                />
              </div>
            </div>

            {/* Time & Price Info */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    <span className="flex items-center">
                      <span className="text-xl mr-2">🕐</span>
                      Giờ khởi hành *
                    </span>
                  </label>
                  <input 
                    type='time' 
                    value={form.startTime || ''} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('startTime', e.target.value)} 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    <span className="flex items-center">
                      <span className="text-xl mr-2">🕐</span>
                      Giờ kết thúc *
                    </span>
                  </label>
                  <input 
                    type='time' 
                    value={form.endTime || ''} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('endTime', e.target.value)} 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">💰</span>
                    Giá vé (VNĐ) *
                  </span>
                </label>
                <input 
                  type='number' 
                  step='0.01' 
                  value={form.price || 0} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('price', Number(e.target.value))} 
                  required 
                  placeholder="Nhập giá vé..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <span className="flex items-center">
                    <span className="text-xl mr-2">🚌</span>
                    ID xe buýt *
                  </span>
                </label>
                <input 
                  type='number' 
                  value={form.busId || 0} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('busId', Number(e.target.value))} 
                  required 
                  placeholder="Nhập ID xe buýt..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Dates Section */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-xl mr-2">📅</span>
              Ngày khởi hành
            </h3>
            <DateAdder onAdd={addDate} />
            {dates.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Các ngày đã chọn:</h4>
                <div className="flex flex-wrap gap-2">
                  {dates.map(d => (
                    <div key={d} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                      <span className="text-sm text-gray-700">{new Date(d).toLocaleDateString('vi-VN')}</span>
                      <button 
                        type='button' 
                        onClick={() => removeDate(d)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
              className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 disabled:opacity-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>{loading ? '⏳' : (isEdit ? '💾' : '➕')}</span>
              <span>{loading ? 'Đang xử lý...' : (isEdit ? 'Cập nhật chuyến đi' : 'Tạo chuyến đi')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function DateAdder({ onAdd }: { onAdd: (d: string) => void }){
  const [val, setVal] = useState('')
  return (
    <div className="flex items-center space-x-4">
      <input 
        type='date' 
        value={val} 
        onChange={e => setVal(e.target.value)} 
        className="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 shadow-sm hover:shadow-md"
      />
      <button 
        type='button' 
        onClick={() => { onAdd(val); setVal('') }} 
        disabled={!val}
        className="flex items-center space-x-2 px-4 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        <span>➕</span>
        <span>Thêm ngày</span>
      </button>
    </div>
  )
}
