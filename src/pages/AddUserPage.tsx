import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, updateUser } from '../store/UserSlice'
import type { RootState } from '../store/store'
import type { User } from '../types/User'

const AddUserPage = () => {
  const users = useSelector((state: RootState) => state.users.users)
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as { user?: User, isUpdate?: boolean }
  const isUpdate = state?.isUpdate || false
  const existingUser = state?.user

  const [name, setName] = useState(existingUser?.name || '')
  const [email, setEmail] = useState(existingUser?.email || '')
  const [company, setCompany] = useState(existingUser?.company.name || '')
  const [street, setStreet] = useState(existingUser?.address.street || '')
  const [suite, setSuite] = useState(existingUser?.address.suite || '')
  const [city, setCity] = useState(existingUser?.address.city || '')
  const [zipcode, setZipcode] = useState(existingUser?.address.zipcode || '')
  const [phone, setPhone] = useState(existingUser?.phone || '')
  const [website, setWebsite] = useState(existingUser?.website || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) { alert("Name and Email required"); return }

    const newUser: User = {
      id: isUpdate && existingUser ? existingUser.id : Date.now(),
      name, email, phone, website,
      address: { street, suite, city, zipcode },
      company: { name: company }
    }

    if (isUpdate) dispatch(updateUser(newUser))
    else dispatch(addUser(newUser))

    localStorage.setItem(
      'users',
      JSON.stringify(isUpdate ? users.map(u => u.id === newUser.id ? newUser : u) : [newUser, ...users])
    )
    navigate('/')
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      backgroundColor: '#1e1e1e',
      padding: '40px 20px',
      boxSizing: 'border-box',
      color: '#fff'
    }}>
      <h1 style={{ marginBottom: '30px' }}>{isUpdate ? 'Update User' : 'Add User'}</h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', width: '100%', gap: '10px' }}
      >
        <input style={inputStyle} placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input style={inputStyle} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input style={inputStyle} placeholder="Company" value={company} onChange={e => setCompany(e.target.value)} />
        <input style={inputStyle} placeholder="Street" value={street} onChange={e => setStreet(e.target.value)} />
        <input style={inputStyle} placeholder="Suite" value={suite} onChange={e => setSuite(e.target.value)} />
        <input style={inputStyle} placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
        <input style={inputStyle} placeholder="Zipcode" value={zipcode} onChange={e => setZipcode(e.target.value)} />
        <input style={inputStyle} placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
        <input style={inputStyle} placeholder="Website" value={website} onChange={e => setWebsite(e.target.value)} />

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button type="submit" style={submitButtonStyle}>
            {isUpdate ? 'Update User' : 'Add User'}
          </button>
          <button
            type="button"
            style={cancelButtonStyle}
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

// Styles
const inputStyle: React.CSSProperties = {
  padding: '10px 15px',
  borderRadius: '6px',
  border: '1px solid #555',
  backgroundColor: '#2a2a2a',
  color: '#fff'
}

const submitButtonStyle: React.CSSProperties = {
  padding: '10px 20px',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: '#4caf50',
  color: '#fff',
  fontWeight: 'bold',
  cursor: 'pointer',
  flex: 1
}

const cancelButtonStyle: React.CSSProperties = {
  padding: '10px 20px',
  borderRadius: '6px',
  border: '1px solid #f44336',
  backgroundColor: 'transparent',
  color: '#f44336',
  fontWeight: 'bold',
  cursor: 'pointer',
  flex: 1
}

export default AddUserPage
