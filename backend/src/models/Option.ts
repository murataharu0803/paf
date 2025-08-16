import z from 'zod/v4'

import User from '@/models/User'
import Model, { ValidateSchema } from '@/utils/Model'

export type OptionSchema = {
  userId: string
  parentId?: string
  name: string
  templateId: string
}

export type OptionSchemaWhere = {
  userId: string
  parentId?: string
  name: string
  templateId: string
}

export default class Option extends Model<'Option', OptionSchema> {
  static prisma = this.client.entryType

  static schema: ValidateSchema<OptionSchema> = z.object({
    userId: z.uuid(),
    parentId: z.uuid(),
    name: z.string(),
    templateId: z.uuid(),
  })

  userId: string
  parentId?: string
  name: string
  templateId: string

  get user() {
    return User.byId(this.userId)
  }

  get parent() {
    return this.parentId ? Option.byId(this.parentId) : null
  }

  get children() {
    return Option.all(this.userId, { parentId: this.id })
  }

  static byId = this._byId<'Option', OptionSchema, OptionSchemaWhere, Option>
  static all = this._all<'Option', OptionSchema, OptionSchemaWhere, Option>
}
