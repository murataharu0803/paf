import z from 'zod/v4'

import Entity from '@/models/Entity'
import Entry from '@/models/Entry'
import EntryType from '@/models/EntryType'
import RecurringEntry from '@/models/RecurringEntry'
import Model, { ValidateSchema } from '@/utils/Model'

export type UserSchema = {
  googleId: string
  email: string
  name: string
}

export default class User extends Model<'User', UserSchema, UserSchema> {
  static prisma: typeof User.client.user = User.client.user

  static schema: ValidateSchema<UserSchema> = z.object({
    googleId: z.string(),
    email: z.email(),
    name: z.string(),
  })

  googleId: string
  email: string
  name: string

  get entries() {
    return Entry.all(this.id)
  }

  get entryTypes() {
    return EntryType.all(this.id)
  }

  get entities() {
    return Entity.all(this.id)
  }

  get recurringEntries() {
    return RecurringEntry.all(this.id)
  }

  static byId = this._byId<'User', UserSchema, UserSchema, User>
  static all = this._all<'User', UserSchema, UserSchema, User>
  static upsert = this._findAndUpdate<'User', UserSchema, UserSchema, User>
}
