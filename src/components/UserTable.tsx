import type { User } from '../types/User'
import { useNavigate } from 'react-router-dom'

interface Props {
  users: User[]
  onDelete: (id: number) => void
  onUpdate: (user: User) => void
}

const UserTable = ({ users, onDelete, onUpdate }: Props) => {
  const navigate = useNavigate()

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Email</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Company</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Update</th>
          <th style={{ border: '1px solid #ddd', padding: '8px' }}>Delete</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td style={{ border: '1px solid #ddd', padding: '8px', cursor: 'pointer', color: 'blue' }} onClick={() => navigate(`/users/${u.id}`)}>{u.name}</td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{u.email}</td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{u.company.name}</td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>
              <button onClick={() => onUpdate(u)}>Update</button>
            </td>
            <td style={{ border: '1px solid #ddd', padding: '8px' }}>
              <button onClick={() => onDelete(u.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default UserTable
