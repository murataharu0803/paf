import dotenv from 'dotenv'

dotenv.config({ path: '../.env', quiet: true })

export const DEV = process.env.NODE_ENV === 'development'
export const PROD = process.env.NODE_ENV === 'production'
export const TEST = process.env.NODE_ENV === 'test'

export const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379'
export const SESSION_SECRET = process.env.SESSION_SECRET || 'paf-session-secret'

export const FRONTEND_URL = process.env.FRONTEND_URL || 'https://localhost:3000'
export const FRONTEND_PORT = Number.parseInt(process.env.FRONTEND_PORT || '3000')

export const BACKEND_URL = process.env.BACKEND_URL || 'https://localhost:6789'
export const BACKEND_PORT = Number.parseInt(process.env.BACKEND_PORT || '6789')

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET)
  throw Error('Google client ID or secret not set')
export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET

export const GOOGLE_ANALYTICS_ID = process.env.GOOGLE_ANALYTICS_ID
