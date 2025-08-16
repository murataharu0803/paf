import { createNamespace } from 'cls-hooked'
import cors from 'cors'
import { randomUUID } from 'crypto'
import express from 'express'

import { BACKEND_PORT, FRONTEND_URL } from '@/env.config'
import console, { logger } from '@/log'
import session from '@/redis/session.config'
import auth from '@/routers/auth'
import { ControllerError } from '@/utils/ControllerError'
import { middleware } from '@/utils/routeHandlers'

import { NanaServer } from '@harlos/nana'

const server = new NanaServer({ port: BACKEND_PORT })
const app = server.expressApp
const ns = createNamespace('request')

app.set('trust proxy', true)
app.use((req, res, next) => {
  req.id = randomUUID()
  res.setHeader('X-Request-Id', req.id)
  ns.run(() => {
    ns.set('id', req.id)
    next()
  })
})
app.use(express.json())
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}))
app.use(await session())
app.use(logger)

app.use('/auth', auth)
app.use(middleware(req => {
  if (!req.session.user) throw new ControllerError(401, 'Unauthorized')
}))

console.log('Starting backend server on port', BACKEND_PORT)
server.run()
