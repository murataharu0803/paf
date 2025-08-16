import 'express-session'

import User from '@/models/User'

declare module 'express-session' {
  interface SessionData {
    user: {
      id: string
      name: string
      email: string
    }
  }
}

declare global {
  namespace Express {
    interface Request {
      id: string
      log: () => void
      startTime?: number
      user?: User
    }
  }
}
