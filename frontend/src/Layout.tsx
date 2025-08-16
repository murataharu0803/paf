import { Box } from '@mantine/core'
import React from 'react'
import { Outlet } from 'react-router'



const Layout: React.FC = () => {
  return <Box
    pos="relative"
    h="100lvh"
    style={{ overflow: 'hidden' }}
    flex={0}
  >
    <Outlet />
  </Box>
}

export default Layout
