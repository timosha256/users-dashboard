import { z } from 'zod'

export const userAddressSchema = z.object({
  address: z.string().default(''),
  city: z.string().default(''),
  state: z.string().default(''),
  stateCode: z.string().optional(),
  postalCode: z.string().default(''),
  country: z.string().default(''),
  coordinates: z
    .object({ lat: z.number(), lng: z.number() })
    .optional(),
})

export const userCompanySchema = z.object({
  department: z.string().default(''),
  name: z.string().default(''),
  title: z.string().default(''),
  address: userAddressSchema.optional(),
})

export const userBankSchema = z.object({
  cardExpire: z.string().default(''),
  cardNumber: z.string().default(''),
  cardType: z.string().default(''),
  currency: z.string().default(''),
  iban: z.string().default(''),
})

export const userCryptoSchema = z
  .object({
    coin: z.string().default(''),
    wallet: z.string().default(''),
    network: z.string().default(''),
  })
  .optional()

export const userHairSchema = z
  .object({
    color: z.string().default(''),
    type: z.string().default(''),
  })
  .optional()

export const userSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  maidenName: z.string().optional(),
  age: z.number().int(),
  gender: z.string(),
  email: z.string(),
  phone: z.string(),
  username: z.string(),
  birthDate: z.string(),
  image: z.string(),
  bloodGroup: z.string().optional(),
  height: z.number().optional(),
  weight: z.number().optional(),
  eyeColor: z.string().optional(),
  hair: userHairSchema,
  address: userAddressSchema,
  university: z.string().optional(),
  company: userCompanySchema,
  bank: userBankSchema,
  crypto: userCryptoSchema,
  role: z.string().optional(),
  ein: z.string().optional(),
  ssn: z.string().optional(),
})

export const usersResponseSchema = z.object({
  users: z.array(userSchema),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().nonnegative(),
})
