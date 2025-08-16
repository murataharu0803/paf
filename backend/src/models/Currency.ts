import z from 'zod/v4'

import Model, { ValidateSchema } from '@/utils/Model'

export type CurrencySchema = {
  name: string
}

export default class Currency extends Model<'Currency', CurrencySchema> {
  static prisma = this.client.currency

  static schema: ValidateSchema<CurrencySchema> = z.object({
    name: z.string(),
  })

  name: string

  static byId = this._byId<'Currency', CurrencySchema, CurrencySchema, Currency>
  static all = this._all<'Currency', CurrencySchema, CurrencySchema, Currency>
}
