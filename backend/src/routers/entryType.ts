// src/routes/auth.ts
import express from 'express'

import EntryType from '@/models/EntryType'
import { ControllerError } from '@/utils/ControllerError'
import { controller, Empty } from '@/utils/routeHandlers'
import { EntryKind } from 'prisma/client'

const router = express.Router()

export type EntryTypeInput = {
  name: string
  description?: string
  kind: EntryKind
  parentId?: string
}

export type EntryTypeOutput = {
  name: string
  description?: string
  kind: EntryKind
}

router.get('/', controller<EntryTypeOutput[]>(async req => {
  const user = req.user!
  const entryTypes = await user.entryTypes
  return entryTypes.map(et => ({
    name: et.name,
    description: et.description,
    kind: et.kind,
  }))
}))

router.get('/:id', controller<EntryTypeOutput, Empty, Empty, { id: string }>(async req => {
  const user = req.user!
  const entryTypes = await user.entryTypes
  const entryType = entryTypes.find(et => et.id === req.params.id)
  if (!entryType) throw new ControllerError(404)
  return {
    name: entryType.name,
    description: entryType.description,
    kind: entryType.kind,
  }
}))

router.post('/', controller<EntryTypeOutput, EntryTypeInput>(async req => {
  const data = req.body
  const userId = req.session.user!.id
  const entryType = new EntryType({ userId, ...data })
  await entryType.save()
  const {
    id,
    name,
    description,
    kind,
  } = entryType
  return {
    id,
    name,
    description,
    kind,
  }
}))

export default router
