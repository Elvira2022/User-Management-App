import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { RootState } from '../store/store'
import { deleteUser, sortUsersByName, sortUsersByEmail } from '../store/UserSlice'

const HomePage = () => {
  const users = useSelector((state: RootState) => state.users.users)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleSort = (value: string) => {
    if (value === 'name') dispatch(sortUsersByName())
    else if (value === 'email') dispatch(sortUsersByEmail())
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
      <h1 style={{ marginBottom: '30px' }}>User Management</h1>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        alignItems: 'center',
        width: '100%',
        maxWidth: '900px',
        gap: '15px',
        marginBottom: '30px',
        backgroundColor: '#2a2a2a',
        padding: '15px 20px',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
      }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/add-user')}
            style={primaryButtonStyle}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#45a049'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#4caf50'}
          >
            Add User
          </button>

          <select
            onChange={e => handleSort(e.target.value)}
            defaultValue=""
            style={selectStyle}
          >
            <option value="" disabled>Sort By</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={inputStyle}
        />
      </div>

     
      <div style={{
        width: '100%',
        maxWidth: '900px',
        overflowX: 'auto',
        backgroundColor: '#2a2a2a',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ backgroundColor: '#3a3a3a' }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Company</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}
                style={{ borderBottom: '1px solid #444', transition: '0.2s', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3a3a3a'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={tdStyle} onClick={() => navigate(`/users/${user.id}`)}>
                  {user.name}
                </td>
                <td style={tdStyle}>{user.email}</td>
                <td style={tdStyle}>{user.company.name}</td>
                <td style={{ ...tdStyle, display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => navigate('/add-user', { state: { user, isUpdate: true } })}
                    style={updateButtonStyle}
                  >
                    Update
                  </button>
                  <button
                   onClick={() => {
                      if (window.confirm('Are you sure you want to delete this user?')) {
                        const updatedUsers = users.filter(u => u.id !== user.id) 
                        dispatch(deleteUser(user.id))                            
                        localStorage.setItem('users', JSON.stringify(updatedUsers))  
                      }
                    }}

                    style={deleteButtonStyle}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && <p style={{ textAlign: 'center', padding: '20px' }}>No users found.</p>}
      </div>
    </div>
  )
}

// Styles
const primaryButtonStyle: React.CSSProperties = {
  padding: '10px 20px',
  cursor: 'pointer',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: '#4caf50',
  color: 'white',
  fontWeight: 'bold',
  transition: '0.2s',
}

const selectStyle: React.CSSProperties = {
  padding: '10px 15px',
  borderRadius: '6px',
  border: '1px solid #555',
  backgroundColor: '#1e1e1e',
  color: '#fff',
  fontWeight: '500',
  cursor: 'pointer'
}

const inputStyle: React.CSSProperties = {
  padding: '10px 15px',
  borderRadius: '6px',
  border: '1px solid #555',
  backgroundColor: '#1e1e1e',
  color: '#fff',
  flexGrow: 1,
  maxWidth: '250px'
}

const thStyle: React.CSSProperties = {
  border: '1px solid #555',
  padding: '12px',
  textAlign: 'left',
  color: '#fff'
}

const tdStyle: React.CSSProperties = {
  padding: '12px',
  color: '#fff'
}

const updateButtonStyle: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: '6px',
  border: '1px solid #4caf50',
  backgroundColor: 'transparent',
  color: '#4caf50',
  fontWeight: '500',
  cursor: 'pointer'
}

const deleteButtonStyle: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: '#f44336',
  color: 'white',
  cursor: 'pointer',
  fontWeight: '500'
}

export default HomePage
