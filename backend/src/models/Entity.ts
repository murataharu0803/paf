import z from 'zod/v4'

import Entry from '@/models/Entry'
import User from '@/models/User'
import Model, { ValidateSchema } from '@/utils/Model'

export type EntitySchema = {
  userId: string
  name: string
  description?: string
}

export type EntitySchemaWhere = {
  userId: string
  name: string
}

export default class Entity extends Model<'Entity', EntitySchema> {
  static prisma = this.client.entity

  static schema: ValidateSchema<EntitySchema> = z.object({
    userId: z.uuid(),
    name: z.string(),
    description: z.string().optional(),
  })

  userId: string
  name: string
  description?: string

  get user() {
    return User.byId(this.userId)
  }

  get entries() {
    return Entry.all(this.userId, { entityId: this.id })
  }

  static byId = this._byId<'Entity', EntitySchema, EntitySchemaWhere, Entity>
  static all = this._all<'Entity', EntitySchema, EntitySchemaWhere, Entity>
}
