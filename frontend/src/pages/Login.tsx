import { Center } from '@mantine/core'
import React from 'react'

import { GoogleLoginButton } from '@/components/GoogleLoginButton'

const Login: React.FC = () => {
  return <Center h="100lvh">
    <GoogleLoginButton />
  </Center>
}

export default Login
