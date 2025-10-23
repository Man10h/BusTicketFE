// DTOs mapped from backend
export type QueryDTO = {
  departure?: string
  destination?: string
  startTime?: string // HH:mm
  endTime?: string // HH:mm
  dateTime?: string // YYYY-MM-DD
}

export type BusDTO = {
  id?: number
  name?: string
  description?: string
  multipartFiles?: File[]
  numberOfSeats?: number
}

export type TripDTO = {
  id?: number
  departure?: string
  destination?: string
  description?: string
  dateTimes?: string[]
  startTime?: string
  endTime?: string
  price?: number
  busId?: number
}

export type TicketDTO = {
  id?: number
  price?: number
  seatPriceIdList?: number[]
  busId?: number
  tripId?: number
}

export type PagedTrips = {
  totalPages: number
  trips: import('./response').TripResponse[]
}
