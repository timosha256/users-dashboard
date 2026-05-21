export interface UserAddress {
  address: string
  city: string
  state: string
  stateCode?: string
  postalCode: string
  country: string
  coordinates?: { lat: number; lng: number }
}

export interface UserCompany {
  department: string
  name: string
  title: string
  address?: UserAddress
}

export interface UserBank {
  cardExpire: string
  cardNumber: string
  cardType: string
  currency: string
  iban: string
}

export interface UserCrypto {
  coin: string
  wallet: string
  network: string
}

export interface UserHair {
  color: string
  type: string
}

export interface User {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender: 'male' | 'female' | (string & {})
  email: string
  phone: string
  username: string
  birthDate: string
  image: string
  bloodGroup?: string
  height?: number
  weight?: number
  eyeColor?: string
  hair?: UserHair
  address: UserAddress
  university?: string
  company: UserCompany
  bank: UserBank
  crypto?: UserCrypto
  role?: string
  ein?: string
  ssn?: string
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}

export interface ListParams {
  q?: string
  gender?: string
  page?: number
  limit?: number
  sortBy?: string
  order?: 'asc' | 'desc'
}
