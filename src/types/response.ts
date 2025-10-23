export type ImageResponse = {
  id?: number
  url?: string
}

export type SeatResponse = {
  id?: number
  name?: string
}

export type SeatPriceResponse = {
  id?: number
  price?: number
  isAvailable?: boolean
  seat?: SeatResponse
  seatResponse?: SeatResponse
}

export type BusResponse = {
  id?: number
  name?: string
  description?: string
  numberOfSeats?: number
  seatResponses?: SeatResponse[]
  imageResponses?: ImageResponse[]
}

export type TripDetailResponse = {
  id?: number
  dateTime?: string
  startTime?: string
  endTime?: string
}

export type TripResponse = {
  id: number
  departure?: string
  destination?: string
  description?: string
  busResponse?: BusResponse
  tripDetailResponses?: TripDetailResponse[]
  seatPriceResponses?: SeatPriceResponse[]
}

export type TicketResponse = {
  id: number
  price?: number
  dayCreated?: string
  status?: boolean
  seatPriceResponses?: SeatPriceResponse[]
  tripResponse?: TripResponse
}

export type UserResponse = {
  id: string
  username?: string
  email?: string
  imageResponses?: ImageResponse[]
  role?: string
}

export type InvoiceResponse = {
  id?: number
  price?: number
  status?: string
  dayCreated?: string
  ticketResponses?: TicketResponse[]
}
