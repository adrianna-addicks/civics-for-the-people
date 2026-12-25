import React from 'react'

interface AdvancedFiltersProps {
  onFilter: (ideology: string, city: string, search: string) => void
}

export const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({ onFilter }) => {
  return (
    <div style={{ padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '8px', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search officials..."
        onChange={(e) => onFilter('', '', e.target.value)}
        style={{ padding: '8px', marginRight: '10px', width: '200px' }}
      />
      <select onChange={(e) => onFilter(e.target.value, '', '')} style={{ padding: '8px', marginRight: '10px' }}>
        <option value="">All Ideologies</option>
        <option value="progressive">Progressive</option>
        <option value="conservative">Conservative</option>
        <option value="independent">Independent</option>
      </select>
      <select onChange={(e) => onFilter('', e.target.value, '')} style={{ padding: '8px' }}>
        <option value="">All Cities</option>
        <option value="San Antonio">San Antonio</option>
        <option value="Austin">Austin</option>
      </select>
    </div>
  )
}
