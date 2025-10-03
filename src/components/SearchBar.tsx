interface Props {
  value: string
  onChange: (value: string) => void
}

const SearchBar = ({ value, onChange }: Props) => {
  return (
    <input
      type="text"
      placeholder="Search by name or email"
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ marginBottom: '20px', padding: '8px', width: '300px' }}
    />
  )
}

export default SearchBar
