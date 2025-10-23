import api from './api'
import { QueryDTO, PagedTrips } from '../types/dto'
import { TripResponse } from '../types/response'

export async function findTripByQuery(query: QueryDTO, page: number, pageSize: number): Promise<PagedTrips> {
  const params = new URLSearchParams()
  if (query.departure) params.set('departure', query.departure)
  if (query.destination) params.set('destination', query.destination)
  if (query.startTime) params.set('startTime', query.startTime as any)
  if (query.endTime) params.set('endTime', query.endTime as any)
  if (query.dateTime) params.set('dateTime', query.dateTime as any)
  params.set('page', String(page))
  params.set('pageSize', String(pageSize))
  const { data } = await api.get(`/home/findTripByQuery?${params.toString()}`)
  return data
}

export async function findTripById(tripId: number): Promise<TripResponse> {
  const { data } = await api.get('/home/findTripById', { params: { tripId } })
  return data
}
