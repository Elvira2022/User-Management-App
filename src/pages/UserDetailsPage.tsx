import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { useParams, useNavigate } from 'react-router-dom'

const UserDetailsPage = () => {
  const users = useSelector((state: RootState) => state.users.users)
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const user = users.find(u => u.id === Number(id))

  if (!user) return <p style={{ textAlign: 'center', marginTop: '50px' }}>User not found</p>

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      backgroundColor: '#1e1e1e',
      padding: '50px 20px'
    }}>
      <div style={{
        backgroundColor: '#2a2a2a',
        padding: '30px',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '600px',
        color: '#fff',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '8px 15px',
            borderRadius: '6px',
            border: '1px solid #646cff',
            backgroundColor: 'transparent',
            color: '#646cff',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          Back to Home
        </button>

        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>{user.name}</h1>
        <DetailRow label="Email" value={user.email}/>
        <DetailRow label="Company" value={user.company.name}/>
        <DetailRow label="Address" value={`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`}/>
        <DetailRow label="Phone" value={user.phone}/>
        <DetailRow label="Website" value={user.website}/>
      </div>
    </div>
  )
}

const DetailRow = ({ label, value }: { label: string, value: string }) => (
  <p style={{ margin: '8px 0' }}><strong>{label}:</strong> {value}</p>
)

export default UserDetailsPage
