import React, { useState } from 'react'

const SAMPLE_OFFICIALS = [
  { id: 'sa1', name: 'John Rodriguez', city: 'San Antonio', party: 'progressive' },
  { id: 'sa2', name: 'Maria Garcia', city: 'San Antonio', party: 'progressive' },
  { id: 'sa3', name: 'David Santos', city: 'San Antonio', party: 'progressive' },
  { id: 'sa4', name: 'Angela Martinez', city: 'San Antonio', party: 'progressive' },
  { id: 'sa5', name: 'Robert Johnson', city: 'San Antonio', party: 'progressive' },
  { id: 'sa6', name: 'James Wilson', city: 'San Antonio', party: 'conservative' },
  { id: 'sa7', name: 'Patricia Brown', city: 'San Antonio', party: 'conservative' },
  { id: 'atx1', name: 'Greg Casar', city: 'Austin', party: 'progressive' },
  { id: 'atx2', name: 'Jimmy Flannigan', city: 'Austin', party: 'progressive' },
  { id: 'atx3', name: 'Vanessa Fuentes', city: 'Austin', party: 'progressive' },
]

export default function Home() {
  const [city, setCity] = useState('both')

  const officials = city === 'both' ? SAMPLE_OFFICIALS : SAMPLE_OFFICIALS.filter(o => o.city === city)

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>Civics for the People</h1>
      <p style={{ color: '#666' }}>Civic Network Intelligence Platform</p>
      
      <div style={{ marginBottom: '20px' }}>
        <label>
          City Filter:
          <select value={city} onChange={(e) => setCity(e.target.value)} style={{ marginLeft: '10px', padding: '5px' }}>
            <option value="both">Both Cities</option>
            <option value="San Antonio">San Antonio</option>
            <option value="Austin">Austin</option>
          </select>
        </label>
      </div>

      <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <h2>Officials ({officials.length})</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#e0e0e0' }}>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Party</th>
            </tr>
          </thead>
          <tbody>
            {officials.map(official => (
              <tr key={official.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>{official.name}</td>
                <td style={{ padding: '10px' }}>{official.city}</td>
                <td style={{ padding: '10px' }}>{official.party}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
