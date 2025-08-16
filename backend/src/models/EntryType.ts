import z from 'zod/v4'

import User from '@/models/User'
import Model, { ValidateSchema } from '@/utils/Model'
import { EntryKind } from 'prisma/client'

export type EntryTypeSchema = {
  userId: string
  name: string
  description?: string
  kind: EntryKind
  parentId?: string
}

export type EntryTypeSchemaWhere = {
  userId: string
  name: string
  kind: EntryKind
  parentId?: string
}

export default class EntryType extends Model<'EntryType', EntryTypeSchema> {
  static prisma = this.client.entryType

  static schema: ValidateSchema<EntryTypeSchema> = z.object({
    userId: z.uuid(),
    name: z.string(),
    description: z.string().optional(),
    kind: z.enum(Object.keys(EntryKind) as [EntryKind, ...EntryKind[]]),
    parentId: z.uuid().optional(),
  })

  userId: string
  name: string
  description?: string
  kind: EntryKind
  parentId?: string

  get user() {
    return User.byId(this.userId)
  }

  get parent() {
    return this.parentId ? EntryType.byId(this.parentId) : null
  }

  get children() {
    return EntryType.all(this.userId, { parentId: this.id })
  }

  static byId = this._byId<'EntryType', EntryTypeSchema, EntryTypeSchemaWhere, EntryType>
  static all = this._all<'EntryType', EntryTypeSchema, EntryTypeSchemaWhere, EntryType>
}
