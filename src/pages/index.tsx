import React, { useState, useMemo } from 'react'

const SAMPLE_OFFICIALS = [
  { id: 'sa1', name: 'John Rodriguez', city: 'San Antonio', party: 'progressive', ideology: -0.8 },
  { id: 'sa2', name: 'Maria Garcia', city: 'San Antonio', party: 'progressive', ideology: -0.7 },
  { id: 'sa3', name: 'David Santos', city: 'San Antonio', party: 'progressive', ideology: -0.6 },
  { id: 'sa4', name: 'Angela Martinez', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa5', name: 'Robert Johnson', city: 'San Antonio', party: 'progressive', ideology: -0.65 },
  { id: 'sa6', name: 'James Wilson', city: 'San Antonio', party: 'conservative', ideology: 0.7 },
  { id: 'sa7', name: 'Patricia Brown', city: 'San Antonio', party: 'conservative', ideology: 0.8 },
  { id: 'atx1', name: 'Greg Casar', city: 'Austin', party: 'progressive', ideology: -0.85 },
  { id: 'atx2', name: 'Jimmy Flannigan', city: 'Austin', party: 'progressive', ideology: -0.6 },
  { id: 'atx3', name: 'Vanessa Fuentes', city: 'Austin', party: 'progressive', ideology: -0.75 },
]

const SAMPLE_ISSUES = [
  { id: 'issue1', title: 'Budget Allocation 2025', date: '2025-09-17', city: 'San Antonio' },
  { id: 'issue2', title: 'Housing Development Plan', date: '2025-08-12', city: 'Austin' },
  { id: 'issue3', title: 'Public Transit Expansion', date: '2025-07-15', city: 'San Antonio' },
]

const SAMPLE_VOTES = [
  { officialId: 'sa1', issueId: 'issue1', position: 1 },
  { officialId: 'sa2', issueId: 'issue1', position: 1 },
  { officialId: 'sa3', issueId: 'issue1', position: 1 },
  { officialId: 'sa4', issueId: 'issue1', position: 1 },
  { officialId: 'sa5', issueId: 'issue1', position: 1 },
  { officialId: 'sa6', issueId: 'issue1', position: -1 },
  { officialId: 'sa7', issueId: 'issue1', position: -1 },
  { officialId: 'atx1', issueId: 'issue2', position: 1 },
  { officialId: 'atx2', issueId: 'issue2', position: 1 },
  { officialId: 'atx3', issueId: 'issue2', position: 1 },
]

export default function Home() {
  const [view, setView] = useState<'network' | 'analytics' | 'data'>('data')
  const [city, setCity] = useState<'both' | 'San Antonio' | 'Austin'>('both')

  const filteredOfficials = useMemo(() => {
    return SAMPLE_OFFICIALS.filter(o => city === 'both' || o.city === city)
  }, [city])

  const filteredVotes = useMemo(() => {
    return SAMPLE_VOTES.filter(v => filteredOfficials.some(o => o.id === v.officialId))
  }, [filteredOfficials])

  const calculateAgreement = (official1Id: string, official2Id: string): number => {
    const v1 = filteredVotes.filter(v => v.officialId === official1Id)
    const v2 = filteredVotes.filter(v => v.officialId === official2Id)
    
    const commonIssues = v1.filter(v => v2.some(v2 => v2.issueId === v.issueId))
    if (commonIssues.length === 0) return 0

    const agreements = commonIssues.filter(v1Vote => {
      const v2Vote = v2.find(v => v.issueId === v1Vote.issueId)
      return v2Vote && v1Vote.position === v2Vote.position
    }).length

    return agreements / commonIssues.length
  }

  const getTopInfluencers = useMemo(() => {
    return filteredOfficials
      .map(official => ({
        ...official,
        influence: filteredOfficials
          .filter(o => o.id !== official.id)
          .reduce((sum, other) => sum + calculateAgreement(official.id, other.id), 0) / (filteredOfficials.length - 1 || 1)
      }))
      .sort((a, b) => b.influence - a.influence)
      .slice(0, 5)
  }, [filteredOfficials, filteredVotes])

  const agreementMatrix = useMemo(() => {
    const matrix: { [key: string]: { [key: string]: number } } = {}
    filteredOfficials.forEach(o1 => {
      matrix[o1.id] = {}
      filteredOfficials.forEach(o2 => {
        matrix[o1.id][o2.id] = calculateAgreement(o1.id, o2.id)
      })
    })
    return matrix
  }, [filteredOfficials, filteredVotes])

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>Civics for the People</h1>
      <p style={{ marginBottom: '20px', color: '#666' }}>Civic Network Intelligence Platform</p>

      <div style={{ marginBottom: '20px' }}>
        <label>
          City Filter:
          <select value={city} onChange={(e) => setCity(e.target.value as any)} style={{ marginLeft: '10px', padding: '5px' }}>
            <option value="both">Both Cities</option>
            <option value="San Antonio">San Antonio</option>
            <option value="Austin">Austin</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('data')} style={{ marginRight: '10px', padding: '8px 16px', backgroundColor: view === 'data' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Officials
        </button>
        <button onClick={() => setView('analytics')} style={{ marginRight: '10px', padding: '8px 16px', backgroundColor: view === 'analytics' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Analytics
        </button>
        <button onClick={() => setView('network')} style={{ padding: '8px 16px', backgroundColor: view === 'network' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Network
        </button>
      </div>

      {view === 'data' && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <h2>Officials ({filteredOfficials.length})</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Party</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Ideology</th>
              </tr>
            </thead>
            <tbody>
              {filteredOfficials.map(official => (
                <tr key={official.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{official.name}</td>
                  <td style={{ padding: '10px' }}>{official.city}</td>
                  <td style={{ padding: '10px' }}>{official.party}</td>
                  <td style={{ padding: '10px' }}>{official.ideology.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Issues ({SAMPLE_ISSUES.length})</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Issue</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ISSUES.map(issue => (
                <tr key={issue.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{issue.title}</td>
                  <td style={{ padding: '10px' }}>{issue.date}</td>
                  <td style={{ padding: '10px' }}>{issue.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'analytics' && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <h2>Top Influencers</h2>
          {getTopInfluencers.map((official, i) => (
            <div key={official.id} style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #ddd' }}>
              <p><strong>{i + 1}. {official.name}</strong></p>
              <p>Influence Score: {(official.influence * 100).toFixed(1)}%</p>
              <p>City: {official.city} | Party: {official.party}</p>
            </div>
          ))}

          <h2 style={{ marginTop: '20px' }}>Agreement Matrix (Sample)</h2>
          <div style={{ overflowX: 'auto', marginTop: '10px' }}>
            <table style={{ borderCollapse: 'collapse', backgroundColor: '#fff' }}>
              <thead>
                <tr>
                  <th style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5' }}>Officials</th>
                  {filteredOfficials.slice(0, 5).map(o => (
                    <th key={o.id} style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5', fontSize: '12px' }}>{o.name.split(' ')[0]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredOfficials.slice(0, 5).map(o1 => (
                  <tr key={o1.id}>
                    <td style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5', fontWeight: 'bold', fontSize: '12px' }}>{o1.name.split(' ')[0]}</td>
                    {filteredOfficials.slice(0, 5).map(o2 => (
                      <td key={o2.id} style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'center', backgroundColor: agreementMatrix[o1.id][o2.id] > 0.7 ? '#c8e6c9' : '#ffccbc' }}>
                        {(agreementMatrix[o1.id][o2.id] * 100).toFixed(0)}%
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'network' && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
          <h2>Network Visualization</h2>
          <p>D3.js network graph showing voting relationships and power dynamics</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Nodes: Officials | Edges: Voting agreement strength</p>
          <p style={{ color: '#666', fontSize: '14px' }}>View: Force-Directed, Hierarchical, Circular layouts</p>
          <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#fff', borderRadius: '4px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: '#999' }}>Interactive D3 visualization (component integration)</p>
          </div>
        </div>
      )}
    </div>
  )
}
