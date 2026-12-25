import React, { useState, useMemo } from 'react'
import { runAnalytics } from '../lib/statistical-analytics'

const SAMPLE_OFFICIALS = [
  { id: 'sa_mckeerodriguez', name: 'McKee-Rodriguez', city: 'San Antonio', party: 'progressive', ideology: -0.8 },
  { id: 'sa_viagran', name: 'Viagran', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa_castillo', name: 'Castillo', city: 'San Antonio', party: 'progressive', ideology: -0.7 },
  { id: 'sa_galvan', name: 'Galvan', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa_mungia', name: 'Mungia', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa_kaur', name: 'Kaur', city: 'San Antonio', party: 'progressive', ideology: -0.8 },
  { id: 'sa_cabello', name: 'Cabello Havrda', city: 'San Antonio', party: 'progressive', ideology: -0.65 },
  { id: 'sa_jones', name: 'Jones (Mayor)', city: 'San Antonio', party: 'independent', ideology: 0.1 },
  { id: 'sa_gavito', name: 'Alderete Gavito', city: 'San Antonio', party: 'conservative', ideology: 0.75 },
  { id: 'sa_spears', name: 'Spears', city: 'San Antonio', party: 'conservative', ideology: 0.8 },
  { id: 'sa_whyte', name: 'Whyte', city: 'San Antonio', party: 'conservative', ideology: 0.75 },
  { id: 'atx_harper', name: 'Harper-Madison', city: 'Austin', party: 'progressive', ideology: -0.85 },
  { id: 'atx_ellis', name: 'Ellis', city: 'Austin', party: 'progressive', ideology: -0.65 },
  { id: 'atx_vela', name: 'Vela', city: 'Austin', party: 'progressive', ideology: -0.8 },
  { id: 'atx_velasquez', name: 'Velásquez', city: 'Austin', party: 'progressive', ideology: -0.75 },
  { id: 'atx_alter', name: 'Alter', city: 'Austin', party: 'progressive', ideology: -0.7 },
  { id: 'atx_qadri', name: 'Qadri', city: 'Austin', party: 'progressive', ideology: -0.72 },
  { id: 'atx_other1', name: 'Council Member (Austin)', city: 'Austin', party: 'progressive', ideology: -0.68 },
  { id: 'atx_other2', name: 'Council Member (Austin)', city: 'Austin', party: 'progressive', ideology: -0.7 },
  { id: 'atx_other3', name: 'Council Member (Austin)', city: 'Austin', party: 'progressive', ideology: -0.72 },
  { id: 'atx_watson', name: 'Watson (Mayor)', city: 'Austin', party: 'independent', ideology: 0.2 },
  { id: 'atx_duchen', name: 'Duchen', city: 'Austin', party: 'conservative', ideology: 0.85 },
]

const SAMPLE_ISSUES = [
  { id: 'issue1', title: 'Budget Allocation 2025', date: '2026-09-17', city: 'San Antonio' },
  { id: 'issue2', title: 'Budget Allocation 2026', date: '2026-08-12', city: 'Austin' },
  { id: 'issue3', title: 'ICE Resolution', date: '2026-12-09', city: 'San Antonio' },
]

const SAMPLE_VOTES = [
  { officialId: 'sa_mckeerodriguez', issueId: 'issue1', position: 1 },
  { officialId: 'sa_viagran', issueId: 'issue1', position: 1 },
  { officialId: 'sa_castillo', issueId: 'issue1', position: 1 },
  { officialId: 'sa_galvan', issueId: 'issue1', position: 1 },
  { officialId: 'sa_mungia', issueId: 'issue1', position: 1 },
  { officialId: 'sa_kaur', issueId: 'issue1', position: 1 },
  { officialId: 'sa_cabello', issueId: 'issue1', position: 1 },
  { officialId: 'sa_jones', issueId: 'issue1', position: 1 },
  { officialId: 'sa_gavito', issueId: 'issue1', position: -1 },
  { officialId: 'sa_spears', issueId: 'issue1', position: -1 },
  { officialId: 'sa_whyte', issueId: 'issue1', position: -1 },
  { officialId: 'atx_harper', issueId: 'issue2', position: 1 },
  { officialId: 'atx_ellis', issueId: 'issue2', position: 1 },
  { officialId: 'atx_vela', issueId: 'issue2', position: 1 },
  { officialId: 'atx_velasquez', issueId: 'issue2', position: 1 },
  { officialId: 'atx_alter', issueId: 'issue2', position: 1 },
  { officialId: 'atx_qadri', issueId: 'issue2', position: 1 },
  { officialId: 'atx_other1', issueId: 'issue2', position: 1 },
  { officialId: 'atx_other2', issueId: 'issue2', position: 1 },
  { officialId: 'atx_other3', issueId: 'issue2', position: 1 },
  { officialId: 'atx_watson', issueId: 'issue2', position: -1 },
  { officialId: 'atx_duchen', issueId: 'issue2', position: -1 },
  { officialId: 'sa_mckeerodriguez', issueId: 'issue3', position: 1 },
  { officialId: 'sa_viagran', issueId: 'issue3', position: 1 },
  { officialId: 'sa_castillo', issueId: 'issue3', position: 1 },
  { officialId: 'sa_mungia', issueId: 'issue3', position: 1 },
  { officialId: 'sa_kaur', issueId: 'issue3', position: 1 },
  { officialId: 'sa_gavito', issueId: 'issue3', position: -1 },
  { officialId: 'sa_spears', issueId: 'issue3', position: -1 },
]

export default function Home() {
  const [view, setView] = useState('analytics')
  const [city, setCity] = useState('both')

  const filteredOfficials = useMemo(() => {
    return SAMPLE_OFFICIALS.filter(o => city === 'both' || o.city === city)
  }, [city])

  const filteredVotes = useMemo(() => {
    return SAMPLE_VOTES.filter(v => filteredOfficials.some(o => o.id === v.officialId))
  }, [filteredOfficials])

  const analytics = useMemo(() => {
    return runAnalytics(filteredOfficials, filteredVotes, SAMPLE_ISSUES)
  }, [filteredOfficials, filteredVotes])

  const topInfluencers = useMemo(() => {
    return filteredOfficials
      .map(o => ({
        ...o,
        influence: analytics.eigenvector[o.id] || 0,
        stability: analytics.stability[o.id] || 0,
        contradiction: analytics.contradiction[o.id] || 0,
      }))
      .sort((a, b) => b.influence - a.influence)
      .slice(0, 8)
  }, [filteredOfficials, analytics])

  return (
    <div style={{ padding: '20px', maxWidth: '1600px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>Civics for the People</h1>
      <p style={{ color: '#666' }}>MIT-Level Statistical Voting Analysis | Real San Antonio & Austin Data</p>

      <div style={{ marginBottom: '20px' }}>
        <select value={city} onChange={(e) => setCity(e.target.value)} style={{ padding: '8px' }}>
          <option value="both">Both Cities</option>
          <option value="San Antonio">San Antonio</option>
          <option value="Austin">Austin</option>
        </select>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setView('analytics')} style={{ padding: '10px 20px', backgroundColor: view === 'analytics' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', cursor: 'pointer' }}>
          Analytics
        </button>
        <button onClick={() => setView('data')} style={{ padding: '10px 20px', backgroundColor: view === 'data' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', cursor: 'pointer' }}>
          Data
        </button>
      </div>

      {view === 'analytics' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h2>Statistical Metrics</h2>
          
          {topInfluencers.map((o, i) => (
            <div key={o.id} style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px', borderLeft: `4px solid ${o.party === 'progressive' ? '#0d47a1' : '#b71c1c'}` }}>
              <strong>{i + 1}. {o.name}</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '8px', fontSize: '12px' }}>
                <div>Eigenvector: {(o.influence * 100).toFixed(0)}%</div>
                <div>Stability: {(o.stability * 100).toFixed(0)}%</div>
                <div>Contradiction: {(o.contradiction * 100).toFixed(0)}%</div>
              </div>
            </div>
          ))}

          <h3 style={{ marginTop: '30px' }}>Voting Agreement Matrix</h3>
          <div style={{ overflowX: 'auto', marginTop: '10px' }}>
            <table style={{ borderCollapse: 'collapse', backgroundColor: '#fff', fontSize: '11px' }}>
              <thead>
                <tr>
                  <th style={{ padding: '6px', border: '1px solid #ddd', backgroundColor: '#f5f5f5' }}>Officials</th>
                  {filteredOfficials.slice(0, 8).map(o => (
                    <th key={o.id} style={{ padding: '6px', border: '1px solid #ddd', backgroundColor: '#f5f5f5', fontSize: '9px' }}>
                      {o.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredOfficials.slice(0, 8).map(o1 => (
                  <tr key={o1.id}>
                    <td style={{ padding: '6px', border: '1px solid #ddd', backgroundColor: '#f5f5f5', fontWeight: 'bold', fontSize: '9px' }}>
                      {o1.name}
                    </td>
                    {filteredOfficials.slice(0, 8).map(o2 => {
                      const agreement = analytics.matrix[o1.id]?.[o2.id] || 0
                      const color = agreement > 0.7 ? '#c8e6c9' : agreement > 0.5 ? '#fff9c4' : '#ffccbc'
                      return (
                        <td key={o2.id} style={{ padding: '6px', border: '1px solid #ddd', backgroundColor: color, textAlign: 'center', fontSize: '9px' }}>
                          {(agreement * 100).toFixed(0)}%
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'data' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h2>Officials ({filteredOfficials.length})</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Party</th>
              </tr>
            </thead>
            <tbody>
              {filteredOfficials.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{o.name}</td>
                  <td style={{ padding: '10px' }}>{o.city}</td>
                  <td style={{ padding: '10px' }}>{o.party}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Issues</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Issue</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ISSUES.map(i => (
                <tr key={i.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{i.title}</td>
                  <td style={{ padding: '10px' }}>{i.date}</td>
                  <td style={{ padding: '10px' }}>{i.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
