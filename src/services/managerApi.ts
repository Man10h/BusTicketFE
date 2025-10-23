import api from './api'
import { BusDTO, TripDTO } from '../types/dto'

export async function getAllBus(page:number, pageSize:number) {
  const { data } = await api.get('/manager/getAllBus', { params: { page, pageSize } })
  return data
}

export async function getBusById(busId:number) {
  const { data } = await api.get('/manager/bus', { params: { busId } })
  return data
}

export async function getBusByName(busName:string) {
  const { data } = await api.get('/manager/getBusByName', { params: { busName } })
  return data
}

export async function createBus(form: FormData) {
  const { data } = await api.post('/manager/createBus', form, { headers: { 'Content-Type': 'multipart/form-data' } })
  return data
}

export async function updateBus(form: FormData) {
  const { data } = await api.post('/manager/updateBus', form, { headers: { 'Content-Type': 'multipart/form-data' } })
  return data
}

export async function deleteBus(busId:number) {
  const { data } = await api.delete(`/manager/bus/${busId}`)
  return data
}

export async function createTrip(trip: TripDTO) {
  const { data } = await api.post('/manager/createTrip', trip)
  return data
}

export async function updateTrip(trip: TripDTO) {
  const { data } = await api.post('/manager/updateTrip', trip)
  return data
}

export async function deleteTrip(tripId:number) {
  const { data } = await api.delete(`/manager/deleteTrip/${tripId}`)
  return data
}
