import { createClient } from 'redis'

import { REDIS_URL } from '@/env.config'

const redisClient = createClient({ url: `${REDIS_URL}` })
redisClient.on('error', console.error)

export default () => redisClient.duplicate()
