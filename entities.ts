export type TripStatus = 'SCHEDULED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'
export type SeatStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD'
export type TicketStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED'
export type IdentityStatus = 'NONE' | 'PENDING' | 'VERIFIED' | 'REJECTED'

export interface Route {
  routeId: string
  routeOrigin: string
  routeDestination: string
  routeDistanceKm: number
  routeDurationMinutes: number
  routeBasePrice: number
  routeIsActive: boolean
}

export interface Trip {
  tripId: string
  routeId: string
  route?: Route
  tripDepartureAt: string
  tripArrivalAt: string
  tripPrice: number
  tripTotalSeats: number
  tripStatus: TripStatus
  availableSeats?: number
}

export interface Seat {
  seatId: string
  seatNumber: number
  seatStatus: SeatStatus
  seatReservedUntil: string | null
}

export interface HoldResult {
  expiresAt: string
  seats: Pick<Seat, 'seatId' | 'seatNumber' | 'seatStatus'>[]
}

export interface Ticket {
  ticketId: string
  ticketCode: string
  ticketPassengerName: string
  ticketPrice: number
  ticketStatus: TicketStatus
  ticketPurchasedAt: string
  ticketBoardedAt: string | null
  userId: string
  tripId: string
  seatId: string
  trip?: Trip
  seat?: Seat
  user?: User
}

export interface User {
  userId: string
  userEmail: string
  userFullName: string
  userRoles: string[]
  userIdentityDocument?: string | null
  userIdentityStatus: IdentityStatus
  userCreatedAt: string
}

export interface Employee {
  employeeId: string
  employeeName: string
  employeeLastName: string
  employeePhoneNumber: string
  employeeEmail: string
  photoUrl?: string | null
  terminal?: Terminal | null
  manager?: Manager | null
  user?: User | null
}

export interface Manager {
  managerId: string
  managerFullName: string
  managerSalary: number
  managerEmail: string
  managerPhoneNumber: string
  photoUrl?: string | null
  terminal?: Terminal | null
  employees?: Employee[]
  user?: User | null
}

export interface Terminal {
  terminalId: string
  terminalName: string
  terminalCity: string
  terminalState: string
  terminalAddress: string | null
  terminalPhone: string | null
  terminalIsActive: boolean
  managersCount?: number
  employeesCount?: number
  managers?: { managerId: string; managerFullName: string; managerEmail: string }[]
  employees?: { employeeId: string; employeeName: string; employeeLastName: string; employeeEmail: string }[]
}

// GET /auth/staff-profile
export interface StaffProfile {
  kind: 'Employee' | 'Manager'
  id: string
  fullName: string
  email: string
  phone: string
  photoUrl: string | null
  terminal: Terminal | null
  manager: { managerId: string; managerFullName: string } | null
}

export type ReportStatus = 'SUBMITTED' | 'REVIEWED'

export interface Report {
  reportId: string
  reportDate: string // YYYY-MM-DD
  reportSummary: string
  reportIncidents: string | null
  reportTicketsBoarded: number
  reportIdentitiesReviewed: number
  reportStatus: ReportStatus
  reportReviewNote: string | null
  reportReviewedAt: string | null
  reportAuthorRole: 'Employee' | 'Manager'
  author?: { userId: string; userFullName: string; userEmail: string }
  terminal?: { terminalId: string; terminalName: string } | null
}
