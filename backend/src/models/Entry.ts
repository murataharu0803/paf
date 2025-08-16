import { DateTime } from 'luxon'
import z from 'zod/v4'

import Currency from '@/models/Currency'
import Entity from '@/models/Entity'
import EntryType from '@/models/EntryType'
import User from '@/models/User'
import Model, { EntryKindEnum, ValidateSchema } from '@/utils/Model'
import { EntryKind } from 'prisma/client'

export type EntrySchema = {
  userId: string
  timestamp: DateTime
  amount: number
  currencyId: string
  entityId: string
  confirmed: boolean
  description?: string
  isTemplate: boolean
  recurringFromId?: string
  kind: EntryKind
  parentId?: string

  targetCurrencyId?: string
  targetEntityId?: string
  from?: string
  to?: string
}

export type EntrySchemaWhere = {
  userId: string
  currencyId: string
  entityId: string
  confirmed: boolean
  isTemplate: boolean
  recurringFromId?: string
  kind: EntryKind
  parentId?: string
  targetCurrencyId?: string
  targetEntityId?: string
}

export default class Entry extends Model<'Entry', EntrySchema> {
  static prisma = this.client.entry

  static schema: ValidateSchema<EntrySchema> = z.object({
    userId: z.uuid(),
    timestamp: z.custom<DateTime>(),
    amount: z.number().min(0.0000).max(99999999.9999),
    currencyId: z.uuid(),
    entityId: z.uuid(),
    confirmed: z.boolean(),
    description: z.string().optional(),
    isTemplate: z.boolean(),
    recurringFromId: z.uuid().optional(),
    kind: z.enum(EntryKindEnum),
    parentId: z.uuid().optional(),

    targetCurrencyId: z.uuid().optional(),
    targetEntityId: z.uuid().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
  })

  userId: string
  timestamp: DateTime
  amount: number
  currencyId: string
  entityId: string
  confirmed: boolean
  description?: string
  isTemplate: boolean
  recurringFromId?: string
  kind: EntryKind
  typeId?: string

  targetCurrencyId?: string
  targetEntityId?: string
  from?: string
  to?: string

  get user() {
    return User.byId(this.userId)
  }

  get currency() {
    return Currency.byId(this.currencyId)
  }

  get entity() {
    return Entity.byId(this.entityId)
  }

  get entryType() {
    return this.typeId ? EntryType.byId(this.typeId) : null
  }

  get recurringFrom() {
    return this.recurringFromId ? Entry.byId(this.recurringFromId) : null
  }

  get targetCurrency() {
    return this.targetCurrencyId ? Currency.byId(this.targetCurrencyId) : null
  }

  get targetEntity() {
    return this.targetEntityId ? Entity.byId(this.targetEntityId) : null
  }

  static byId = this._byId<'Entry', EntrySchema, EntrySchemaWhere, Entry>
  static all = this._all<'Entry', EntrySchema, EntrySchemaWhere, Entry>
}
