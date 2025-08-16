import { Button, Center, CopyButton, Text, Title } from '@mantine/core'
import { useEffect, useState } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import {
  useNavigate,
  useSearchParams,
} from 'react-router-dom'

import Layout from '@/Layout'
import UserContext, { User } from '@/context/UserContext'
import useServer from '@/hooks/useServer'

const App = () => {
  const navigate = useNavigate()
  const path = useSearchParams()[0].get('path') || ''
  const { GET } = useServer()

  useEffect(() => {
    if (path) navigate(path, { replace: true })
  }, [path, navigate])

  const [user, setUser] = useState<User | null>(null)

  const fetchUser = async() => {
    try {
      const { data } = await GET('auth/me')
      setUser(data.user)
    } catch(error) {
      console.error('Failed to fetch user:', error)
      setUser(null)
    }
  }

  useEffect(() => {
    fetchUser()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <ErrorBoundary
    fallbackRender={({ error, resetErrorBoundary }) => {
      const fullErrorMessage = error instanceof Error
        ? error.stack || error.message
        : String(error)
      const is404 = error.message === '404'
      if (is404) {
        return <Center w="100vw" h="100lvh" pos="absolute" style={{ flexDirection: 'column' }}>
          <Title order={1} mb="md">NOT FOUND</Title>
          <Button
            onClick={() => {
              resetErrorBoundary()
              navigate(path || '/', { replace: true })
            }}
            mt="md"
          >
            Home Page
          </Button>
        </Center>
      } else {
        return <Center w="100vw" h="100lvh" pos="absolute" style={{ flexDirection: 'column' }}>
          <Title order={1} mb="md">ERROR</Title>
          <Text
            size="xs"
            component='pre'
            style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
            mb="md"
          >
            {fullErrorMessage}
          </Text>
          <CopyButton value={fullErrorMessage} timeout={10000}>
            {({ copied, copy }) => (
              <Button color={copied ? 'teal' : 'blue'} onClick={copy}>
                {copied ? 'COPIED' : 'COPY'}
              </Button>
            )}
          </CopyButton>
          <Button onClick={resetErrorBoundary} mt="md">REFRESH</Button>
        </Center>
      }
    }}
  >
    <UserContext.Provider value={{ user, setUser }}>
      <Layout />
    </UserContext.Provider>
  </ErrorBoundary>
}

export default App
