import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { User } from '../types/User'

interface UsersState {
  users: User[]
}

const initialState: UsersState = {
  users: [],
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.users.unshift(action.payload)
    },
    updateUser: (state, action: PayloadAction<User>) => {
      state.users = state.users.map(u => u.id === action.payload.id ? action.payload : u)
    },
    deleteUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter(u => u.id !== action.payload)
    },
    sortUsersByName: (state) => {
      state.users = [...state.users].sort((a, b) => a.name.localeCompare(b.name))
    },
    sortUsersByEmail: (state) => {
      state.users = [...state.users].sort((a, b) => a.email.localeCompare(b.email))
    }
  },
})

export const { setUsers, addUser, updateUser, deleteUser, sortUsersByName, sortUsersByEmail } = usersSlice.actions
export default usersSlice.reducer
