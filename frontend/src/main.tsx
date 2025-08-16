import { createTheme, MantineProvider } from '@mantine/core'
import { GoogleOAuthProvider } from '@react-oauth/google'
import React from 'react'
import ReactDOM from 'react-dom/client'

import App from '@/App'
import AppRouter from '@/AppRouter'

import '@mantine/core/styles.css'

import '@/assets/global.sass'

const theme = createTheme({})

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MantineProvider theme={theme}  defaultColorScheme="dark">
      <AppRouter>
        <GoogleOAuthProvider clientId={CLIENT_ID}>
          <App />
        </GoogleOAuthProvider>
      </AppRouter>
    </MantineProvider>
  </React.StrictMode>,
)
