import api from './api'
import { TicketDTO } from '../types/dto'
import { TicketResponse, InvoiceResponse, UserResponse } from '../types/response'

export async function getProfile(): Promise<UserResponse> {
  const { data } = await api.get('/customer/profile')
  return data
}

export async function updateProfile(user: { id: string; roleId?: number }): Promise<UserResponse> {
  // Backend expects @RequestBody UserDTO (application/json)
  const { data } = await api.post('/customer/updateProfile', user)
  return data
}

export async function updateProfileMultipart(form: FormData): Promise<UserResponse> {
  const { data } = await api.post('/customer/updateProfile', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function getRecommendationTrips() {
  const { data } = await api.get('/customer/getRecommendationTrips')
  return data
}

export async function getAllTickets(): Promise<TicketResponse[]> {
  const { data } = await api.get('/customer/getAllTickets')
  return data
}

export async function createTicket(ticket: TicketDTO): Promise<TicketResponse> {
  const { data } = await api.post('/customer/createTicket', ticket)
  return data
}

export async function getAllInvoices(): Promise<InvoiceResponse[]> {
  const { data } = await api.get('/customer/getAllInvoices')
  return data
}

export async function createInvoice(payload: any): Promise<InvoiceResponse> {
  const { data } = await api.post('/customer/createInvoice', payload)
  return data
}

export async function updateInvoice(payload: { invoiceId: number }): Promise<InvoiceResponse> {
  const { data } = await api.post('/customer/updateInvoice', payload)
  return data
}
