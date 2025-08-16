import { DateTime } from 'luxon'
import z from 'zod/v4'

import Entry from '@/models/Entry'
import User from '@/models/User'
import Model, { ValidateSchema } from '@/utils/Model'

export type RecurringEntrySchema = {
  userId: string
  parentId?: string
  templateId: string
  cron: string
  startDate?: DateTime
  endDate?: DateTime
  active: boolean
}

export type RecurringEntrySchemaWhere = {
  userId: string
  parentId?: string
  templateId: string
  active: boolean
}

export default class RecurringEntry extends Model<'RecurringEntry', RecurringEntrySchema> {
  static prisma = this.client.recurringEntry

  static schema: ValidateSchema<RecurringEntrySchema> = z.object({
    userId: z.uuid(),
    parentId: z.uuid(),
    templateId: z.uuid(),
    cron: z.string(),
    startDate: z.custom<DateTime>().optional(),
    endDate: z.custom<DateTime>().optional(),
    active: z.boolean(),
  })

  userId: string
  parentId?: string
  templateId: string
  cron: string
  startDate?: DateTime
  endDate?: DateTime
  active: boolean

  get user() {
    return User.byId(this.userId)
  }

  get template() {
    return RecurringEntry.byId(this.templateId)
  }

  get entries() {
    return Entry.all(this.userId, { entityId: this.id })
  }

  static byId = this._byId<
    'RecurringEntry',
    RecurringEntrySchema,
    RecurringEntrySchemaWhere,
    RecurringEntry
  >
  static all = this._all<
    'RecurringEntry',
    RecurringEntrySchema,
    RecurringEntrySchemaWhere,
    RecurringEntry
  >
}
