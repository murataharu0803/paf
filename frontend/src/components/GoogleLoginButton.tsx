import { GoogleLogin } from '@react-oauth/google'
import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router'

import UserContext from '@/context/UserContext'
import useServer from '@/hooks/useServer'

export function GoogleLoginButton() {
  const navigate = useNavigate()

  const { user, setUser } = useContext(UserContext)
  const { POST } = useServer()

  useEffect(() => {
    if (user) navigate('/', { replace: true })
  }, [user, navigate])

  return <GoogleLogin
    onSuccess={async credentialResponse => {
      const { data } = await POST('auth/login/google', credentialResponse)
      setUser(data.user)
      navigate('/', { replace: true })
    }}
    onError={() => {
      console.error('Login Failed')
    }}
    useOneTap
  />
}
