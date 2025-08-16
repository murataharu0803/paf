/* eslint-disable @typescript-eslint/no-explicit-any */

import { z } from 'zod/v4'

import { prisma } from '@/prisma'
import { EntryKind, Prisma } from 'prisma/client'
import { DynamicModelExtensionThis, TypeMapDef } from 'prisma/client/runtime/library'

type TableNames = Prisma.ModelName // PascalCase
type Raw<T extends TableNames> =
  Prisma.TypeMap['model'][T]['operations']['findUniqueOrThrow']['result']

export type ValidateSchema<Schema extends Record<string, any> = Record<string, any>> =
  z.ZodSchema<Schema> & z.ZodObject


export default class Model<
  T extends TableNames,
  Schema extends Record<string, any> = Record<string, any>,
  // eslint-disable-next-line no-unused-vars
  _Where extends Partial<Schema> = Schema,
> {
  static tableName: string
  static client = prisma
  static prisma: DynamicModelExtensionThis<TypeMapDef, PropertyKey, Record<string, any>>

  id?: string

  /* override this type and value in subclasses */
  static schema?: ValidateSchema
  private static _baseSchema = z.object({ id: z.uuid().optional() })
  private static get _modelSchema() {
    return z.object({ ...Model._baseSchema.shape, ...Model.schema?.shape || {} })
  }

  /* override this in subclasses */
  validation: (_throwError: boolean) => boolean
  validate(_throwError = true): boolean {
    try {
      Model._modelSchema.parse(this)
      this.validation?.(_throwError)
      return true
    } catch(error) {
      if (_throwError) throw error
      return false
    }
  }

  protected assign(parsed: Schema | Raw<T>, validate = true) {
    Object.assign(this, parsed)
    if (validate) this.validate()
  }

  constructor(data: Raw<T>, validate = true) {
    this.assign(data, validate)
  }

  static async _byId<
    T extends TableNames,
    Schema extends Record<string, any> = Record<string, any>,
    Where extends Partial<Schema> = Schema,
    M extends Model<T, Schema, Where> = Model<T, Schema, Where>,
  >(id?: string) {
    if (!id) throw new Error('ID is required to fetch record')
    const data = await this.prisma.findUnique({ where: { id } }) as Raw<T>
    if (!data) throw new Error(`Record ${id} not found in table ${this.tableName}`)
    return new this(data) as M & { id: string }
  }
  /* override this function with type in subclasses */
  static byId: (..._: any[]) => Promise<any> = this._byId

  static async _all<
    T extends TableNames,
    Schema extends Record<string, any> = Record<string, any>,
    Where extends Partial<Schema> = Schema,
    M extends Model<T, Schema, Where> = Model<T, Schema, Where>,
  >(
    userId?: string,
    by: Partial<Where> = {},
    options: any = {}) {
    if (!userId) throw new Error('User ID is required to fetch records')
    const result: Array<Raw<T>> = await this.prisma.findMany({
      where: {
        ...by,
        userId,
      },
      ...options,
    })
    return result.map(e => new this(e)) as (M & { id: string })[]
  }
  /* override this function with type in subclasses */
  static all: (..._: any[]) => Promise<any[]> = this._all

  async save() {
    this.validate()
    const result: Raw<TableNames> = this.id ? await Model.prisma.update({
      where: { id: this.id },
      data: this as any,
    }) : await Model.prisma.create({
      data: this as any,
    })
    this.assign(result, false)
  }

  async delete() {
    if (!this.id) throw new Error('ID is required to delete record')
    await Model.prisma.delete({ where: { id: this.id } })
    this.id = undefined // Clear ID after deletion
  }

  static async _findAndUpdate<
    T extends TableNames,
    Schema extends Record<string, any> = Record<string, any>,
    Where extends Partial<Schema> = Schema,
    M extends Model<T, Schema, Where> = Model<T, Schema, Where>,
  >(
    data: Partial<Schema>,
    by: Partial<Where>,
    createIfNotExists = true,
  ) {
    const user: Raw<T> = createIfNotExists ? await Model.prisma.upsert({
      where: by,
      update: data,
      create: data,
    }) : await Model.prisma.update({
      where: by,
      data,
    })
    return new this(user, false) as M & { id: string }
  }
  /* override this function with type in subclasses */
  static upsert: (..._: any[]) => Promise<any> = this._findAndUpdate

  static fromPrisma<T extends TableNames>(data: Raw<T>) {
    return new this(data)
  }
}

export const EntryKindEnum = Object.keys(EntryKind) as [EntryKind, ...EntryKind[]]
