// src/routes/auth.ts
import express, { Request } from 'express'
import { OAuth2Client } from 'google-auth-library'

import { GOOGLE_CLIENT_ID } from '@/env.config'
import User from '@/models/User'
import { ControllerError } from '@/utils/ControllerError'
import { controller, redirect } from '@/utils/routeHandlers'

type SessionUser = Request['session']['user']

const router = express.Router()
const client = new OAuth2Client(GOOGLE_CLIENT_ID)

router.get('/me', controller<{ user: SessionUser }>(req => {
  if (!req.session.user) throw new ControllerError(401, 'Unauthorized')
  return { user: req.session.user }
}))

router.post('/login/google', controller<{ user: SessionUser }>(async req => {
  const credential = req.body.credential
  if (!credential) throw new ControllerError(400, 'Missing credentials')

  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: GOOGLE_CLIENT_ID,
  })

  const payload = ticket.getPayload()
  if (!payload?.sub || !payload.email || !payload.name)
    throw new ControllerError(400, 'Invalid token payload')

  const user = await User.upsert({
    googleId: payload.sub,
    email: payload.email,
    name: payload.name,
  }, {
    googleId: payload.sub,
  })

  const sessionUser: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  }

  req.session.user = sessionUser
  req.session.save()

  return { user: sessionUser }
}))

router.delete('/logout', redirect(async req => {
  await new Promise<void>((resolve, reject) => {
    req.session.destroy(err => {
      if (err) reject(err)
      else resolve()
    })
  })
  return '/login'
}))

export default router
