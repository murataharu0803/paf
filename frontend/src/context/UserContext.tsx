import { createContext } from 'react'

export interface User {
  name: string
  email: string
}

interface UserContextProps {
  user: User | null
  setUser: (_user: User) => void
}

const UserContext = createContext<UserContextProps>({
  user: null,
  setUser: () => void 0,
})

export default UserContext
