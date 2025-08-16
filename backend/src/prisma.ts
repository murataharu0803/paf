import { PrismaClient } from '../prisma/client'

export const prisma = new PrismaClient().$extends({
  // name: '',
  // model: {},
  // query: {},
  // client: {},
  // result: {},
})
