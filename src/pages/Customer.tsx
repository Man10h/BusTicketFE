import { useEffect, useState } from 'react'
import { createInvoice, getAllInvoices, getAllTickets, updateInvoice } from '../services/customerApi'
import type { InvoiceResponse, TicketResponse } from '../types/response'

export default function Customer(){
  const [tickets, setTickets] = useState<TicketResponse[]>([])
  const [invoices, setInvoices] = useState<InvoiceResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})
  const [invoiceExpanded, setInvoiceExpanded] = useState<Record<number, boolean>>({})
  const [selectedTicketIds, setSelectedTicketIds] = useState<number[]>([])

  // removed create-ticket seat picker and pricing

  const loadAll = async () => {
    setLoading(true)
    setError('')
    try {
      const [rTickets, rInvoices] = await Promise.all([
        getAllTickets().catch(()=>[]),
        getAllInvoices().catch(()=>[]),
      ])
      setTickets(rTickets as any)
      setInvoices(rInvoices as any)
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load')
    } finally { setLoading(false) }
  }

  useEffect(() => { loadAll() }, [])

  const toggleTicketSelect = (id: number, enabled: boolean) => {
    if (!enabled) return
    setSelectedTicketIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const createAndPayInvoice = async () => {
    if (selectedTicketIds.length === 0) return
    setLoading(true)
    setError('')
    try {
      const inv = await createInvoice({ ticketIds: selectedTicketIds })
      if (inv?.id != null) {
        await updateInvoice({ invoiceId: inv.id as number })
      }
      setSelectedTicketIds([])
      await loadAll()
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || 'Create/Pay invoice failed')
    } finally { setLoading(false) }
  }

  // removed manual invoice creation form (no total input)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">🎫 Quản lý vé của bạn</h1>
            <p className="text-blue-100">Xem và thanh toán vé xe buýt của bạn</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{tickets.length}</div>
            <div className="text-blue-100 text-sm">Tổng số vé</div>
          </div>
        </div>
      </div>

      {/* Loading & Error States */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
          </div>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center">
            <span className="text-red-500 text-xl mr-3">⚠️</span>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">🎫</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{tickets.length}</div>
              <div className="text-gray-600 text-sm">Tổng vé</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">✅</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{tickets.filter(t => t.status).length}</div>
              <div className="text-gray-600 text-sm">Đã thanh toán</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">⏳</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{tickets.filter(t => !t.status).length}</div>
              <div className="text-gray-600 text-sm">Chưa thanh toán</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <span className="text-2xl mr-3">🎫</span>
              Danh sách vé
            </h2>
            <button 
              onClick={loadAll}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <span>🔄</span>
              <span>Làm mới</span>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {tickets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎫</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có vé nào</h3>
              <p className="text-gray-600">Hãy đặt vé để bắt đầu hành trình của bạn!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tickets.map(t => {
                const trip = t.tripResponse
                const bus = trip?.busResponse
                const total = (t.seatPriceResponses || []).reduce((sum, sp: any) => sum + (sp?.price || 0), t.price || 0)
                const isOpen = !!expanded[t.id]
                const selectable = !t.status
                const checked = selectedTicketIds.includes(t.id)
                
                return (
                  <div key={t.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={!selectable}
                          onChange={() => toggleTicketSelect(t.id, selectable)}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                          title={selectable ? 'Chọn để thanh toán' : 'Đã thanh toán'}
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-4">
                            <span className="font-bold text-lg text-gray-900">#{t.id}</span>
                            <span className="text-gray-600">{trip?.departure} → {trip?.destination}</span>
                            <span className="text-sm text-gray-500">Xe: {bus?.name}</span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              t.status 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-orange-100 text-orange-800'
                            }`}>
                              {t.status ? '✅ Đã thanh toán' : '⏳ Chưa thanh toán'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setExpanded(prev => ({...prev, [t.id]: !prev[t.id]}))}
                        className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <span>{isOpen ? 'Ẩn' : 'Xem'}</span>
                        <span>{isOpen ? '👆' : '👇'}</span>
                      </button>
                    </div>
                    
                    {isOpen && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Thông tin ghế</h4>
                            <p className="text-gray-600">
                              {(t.seatPriceResponses || []).map((sp: any) => sp?.seatResponse?.name || sp?.seat?.name).filter(Boolean).join(', ') || 'N/A'}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Tổng tiền</h4>
                            <p className="text-2xl font-bold text-green-600">{total.toLocaleString('vi-VN')} VNĐ</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
          
          {tickets.length > 0 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Đã chọn {selectedTicketIds.length} vé để thanh toán
              </div>
              <button
                disabled={loading || selectedTicketIds.length === 0}
                onClick={createAndPayInvoice}
                className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
              >
                <span>💳</span>
                <span>{loading ? 'Đang xử lý...' : `Thanh toán ${selectedTicketIds.length} vé`}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Invoices Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="text-2xl mr-3">🧾</span>
            Hóa đơn
          </h2>
        </div>
        
        <div className="p-6">
          {invoices.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🧾</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có hóa đơn nào</h3>
              <p className="text-gray-600">Hóa đơn sẽ xuất hiện sau khi bạn thanh toán vé</p>
            </div>
          ) : (
            <div className="space-y-4">
              {invoices.map(inv => {
                const isOpen = !!invoiceExpanded[inv.id as number]
                const total = inv.price || 0
                const created = inv.dayCreated ? new Date(inv.dayCreated).toLocaleString() : ''
                
                return (
                  <div key={inv.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-xl">🧾</span>
                        </div>
                        <div>
                          <div className="font-bold text-lg text-gray-900">#{inv.id}</div>
                          <div className="text-sm text-gray-600">{created}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900">{total.toLocaleString('vi-VN')} VNĐ</div>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            inv.status === 'PAID' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {inv.status}
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setInvoiceExpanded(prev => ({...prev, [inv.id as number]: !prev[inv.id as number]}))}
                        className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <span>{isOpen ? 'Ẩn' : 'Xem'}</span>
                        <span>{isOpen ? '👆' : '👇'}</span>
                      </button>
                    </div>
                    
                    {isOpen && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Vé trong hóa đơn</h4>
                        <p className="text-gray-600">
                          {(inv.ticketResponses || []).map(tr => `#${tr.id}`).join(', ') || 'N/A'}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
