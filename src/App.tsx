import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AddUserPage from './pages/AddUserPage'
import UserDetailsPage from './pages/UserDetailsPage'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUsers } from './store/UserSlice'
import type { User } from './types/User'

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const localUsers = localStorage.getItem('users')
    axios.get<User[]>('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        const apiUsers = res.data
        const addedUsers = localUsers ? JSON.parse(localUsers).filter((u: User) => u.id > 1000) : []
        const mergedUsers = [...addedUsers, ...apiUsers]
        dispatch(setUsers(mergedUsers))
        localStorage.setItem('users', JSON.stringify(mergedUsers))
      })
      .catch(err => console.error(err))
  }, [dispatch])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/add-user" element={<AddUserPage />} />
      <Route path="/users/:id" element={<UserDetailsPage />} />
    </Routes>
  )
}

export default App
