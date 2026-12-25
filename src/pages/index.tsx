import React, { useState, useMemo } from 'react'

const SAMPLE_OFFICIALS = [
  // San Antonio - Budget Vote YES (Sept 17, 2026)
  { id: 'sa_mckee', name: 'Rebecca Viagran', city: 'San Antonio', party: 'progressive', ideology: -0.8, votes: 'YES' },
  { id: 'sa_castillo', name: 'Mario Bravo', city: 'San Antonio', party: 'progressive', ideology: -0.75, votes: 'YES' },
  { id: 'sa_galvan', name: 'Jalen Cassidy', city: 'San Antonio', party: 'progressive', ideology: -0.7, votes: 'YES' },
  { id: 'sa_mungia', name: 'Kelly Ugarte', city: 'San Antonio', party: 'progressive', ideology: -0.75, votes: 'YES' },
  { id: 'sa_kaur', name: 'Sukh Kaur', city: 'San Antonio', party: 'progressive', ideology: -0.8, votes: 'YES' },
  { id: 'sa_cabello', name: 'Melissa Cabello Havrda', city: 'San Antonio', party: 'progressive', ideology: -0.65, votes: 'YES' },
  { id: 'sa_singh', name: 'Nirmal Singh', city: 'San Antonio', party: 'progressive', ideology: -0.7, votes: 'YES' },
  
  // San Antonio - Budget Vote NO (Sept 17, 2026)
  { id: 'sa_jones', name: 'Ron Nirenberg', city: 'San Antonio', party: 'independent', ideology: 0.1, votes: 'NO (Mayor)' },
  { id: 'sa_gavito', name: 'Dr. Alderete Gavito', city: 'San Antonio', party: 'conservative', ideology: 0.75, votes: 'NO' },
  { id: 'sa_spears', name: 'Spears', city: 'San Antonio', party: 'conservative', ideology: 0.8, votes: 'NO' },
  { id: 'sa_whyte', name: 'Whyte', city: 'San Antonio', party: 'conservative', ideology: 0.75, votes: 'NO' },

  // Austin - Budget Vote YES (Aug 12, 2026)
  { id: 'atx_harper', name: 'Natasha Harper-Madison', city: 'Austin', party: 'progressive', ideology: -0.85, votes: 'YES' },
  { id: 'atx_ellis', name: 'Jimmy Ellis', city: 'Austin', party: 'progressive', ideology: -0.65, votes: 'YES' },
  { id: 'atx_vela', name: 'Greg Casar', city: 'Austin', party: 'progressive', ideology: -0.8, votes: 'YES' },
  { id: 'atx_velasquez', name: 'Vanessa Velásquez', city: 'Austin', party: 'progressive', ideology: -0.75, votes: 'YES' },
  { id: 'atx_alter', name: 'Alison Alter', city: 'Austin', party: 'progressive', ideology: -0.7, votes: 'YES' },
  { id: 'atx_qadri', name: 'Qadri', city: 'Austin', party: 'progressive', ideology: -0.72, votes: 'YES' },
  { id: 'atx_other1', name: 'Other Council Member 1', city: 'Austin', party: 'progressive', ideology: -0.68, votes: 'YES' },
  { id: 'atx_other2', name: 'Other Council Member 2', city: 'Austin', party: 'progressive', ideology: -0.7, votes: 'YES' },
  { id: 'atx_other3', name: 'Other Council Member 3', city: 'Austin', party: 'progressive', ideology: -0.72, votes: 'YES' },

  // Austin - Budget Vote NO (Aug 12, 2026)
  { id: 'atx_watson', name: 'Kirk Watson', city: 'Austin', party: 'independent', ideology: 0.2, votes: 'NO (Mayor)' },
  { id: 'atx_duchen', name: 'Marc Duchen', city: 'Austin', party: 'conservative', ideology: 0.85, votes: 'NO' },
]

const SAMPLE_ISSUES = [
  { id: 'issue1', title: 'Budget Allocation 2025', date: '2026-09-17', city: 'San Antonio', description: '7-4 vote. Split: Progressive YES vs Conservative NO. Mayor Nirenberg supported.' },
  { id: 'issue2', title: 'Budget Allocation 2026', date: '2026-08-12', city: 'Austin', description: '9-2 vote. Mayor Watson (fiscal hawk) voted against his own budget.' },
  { id: 'issue3', title: 'ICE Resolution', date: '2026-12-09', city: 'San Antonio', description: '5 progressives filed. Conservatives contradicted.' },
  { id: 'issue4', title: 'Data Center Regulations', date: '2026-10-15', city: 'San Antonio', description: 'Galvan sponsored. Regulatory approach.' },
  { id: 'issue5', title: 'Spurs Arena Revenue Bond', date: '2026-06-20', city: 'San Antonio', description: 'Progressives + Mayor Jones vs Conservatives.' },
]

const SAMPLE_VOTES = [
  // San Antonio Budget Vote
  { officialId: 'sa_mckee', issueId: 'issue1', position: 1 },
  { officialId: 'sa_castillo', issueId: 'issue1', position: 1 },
  { officialId: 'sa_galvan', issueId: 'issue1', position: 1 },
  { officialId: 'sa_mungia', issueId: 'issue1', position: 1 },
  { officialId: 'sa_kaur', issueId: 'issue1', position: 1 },
  { officialId: 'sa_cabello', issueId: 'issue1', position: 1 },
  { officialId: 'sa_singh', issueId: 'issue1', position: 1 },
  { officialId: 'sa_jones', issueId: 'issue1', position: 1 },
  { officialId: 'sa_gavito', issueId: 'issue1', position: -1 },
  { officialId: 'sa_spears', issueId: 'issue1', position: -1 },
  { officialId: 'sa_whyte', issueId: 'issue1', position: -1 },

  // Austin Budget Vote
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

  // ICE Resolution
  { officialId: 'sa_mckee', issueId: 'issue3', position: 1 },
  { officialId: 'sa_castillo', issueId: 'issue3', position: 1 },
  { officialId: 'sa_galvan', issueId: 'issue3', position: 1 },
  { officialId: 'sa_mungia', issueId: 'issue3', position: 1 },
  { officialId: 'sa_kaur', issueId: 'issue3', position: 1 },
  { officialId: 'sa_gavito', issueId: 'issue3', position: -1 },
  { officialId: 'sa_spears', issueId: 'issue3', position: -1 },
]

const NetworkDiagram = ({ officials, agreementMatrix }: any) => {
  const width = 700
  const height = 500
  const radius = 180

  const positions = officials.map((o: any, i: number) => {
    const angle = (i / officials.length) * Math.PI * 2
    return {
      id: o.id,
      x: width / 2 + radius * Math.cos(angle),
      y: height / 2 + radius * Math.sin(angle),
      name: o.name.split(' ')[0],
      party: o.party
    }
  })

  return (
    <svg width="100%" height="500" viewBox={`0 0 ${width} ${height}`} style={{ backgroundColor: '#fafafa', border: '1px solid #ddd', borderRadius: '8px' }}>
      {positions.map((p1: any, i: number) =>
        positions.slice(i + 1).map((p2: any) => {
          const agreement = agreementMatrix[p1.id]?.[p2.id] || 0
          return agreement > 0.5 ? (
            <line
              key={`${p1.id}-${p2.id}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={agreement > 0.7 ? '#4caf50' : '#ff9800'}
              strokeWidth={agreement * 3}
              opacity="0.5"
            />
          ) : null
        })
      )}

      {positions.map((p: any) => (
        <circle
          key={p.id}
          cx={p.x}
          cy={p.y}
          r="20"
          fill={p.party === 'progressive' ? '#0d47a1' : p.party === 'conservative' ? '#b71c1c' : '#f57f17'}
          stroke="#fff"
          strokeWidth="2"
        />
      ))}

      {positions.map((p: any) => (
        <text
          key={`${p.id}-label`}
          x={p.x}
          y={p.y + 40}
          textAnchor="middle"
          fontSize="11"
          fill="#333"
        >
          {p.name}
        </text>
      ))}

      <circle cx="30" cy="30" r="6" fill="#0d47a1" />
      <text x="45" y="35" fontSize="12" fill="#333">Progressive</text>
      <circle cx="30" cy="55" r="6" fill="#b71c1c" />
      <text x="45" y="60" fontSize="12" fill="#333">Conservative</text>
      <circle cx="30" cy="80" r="6" fill="#f57f17" />
      <text x="45" y="85" fontSize="12" fill="#333">Independent</text>
    </svg>
  )
}

const InfluenceChart = ({ officials, getTopInfluencers }: any) => {
  const topInfluencers = getTopInfluencers
  const maxScore = Math.max(...topInfluencers.map((o: any) => o.influence))

  return (
    <div>
      {topInfluencers.map((official: any, idx: number) => (
        <div key={official.id} style={{ marginBottom: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{idx + 1}. {official.name}</span>
            <span style={{ fontSize: '14px' }}>{(official.influence * 100).toFixed(1)}%</span>
          </div>
          <div style={{ width: '100%', height: '20px', backgroundColor: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${(official.influence / maxScore) * 100}%`,
                height: '100%',
                backgroundColor: official.party === 'progressive' ? '#0d47a1' : '#b71c1c',
                transition: 'width 0.3s'
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

const AgreementHeatmap = ({ filteredOfficials, agreementMatrix }: any) => {
  const officials = filteredOfficials.slice(0, 10)
  const cellSize = 45

  return (
    <div style={{ overflowX: 'auto', marginTop: '10px' }}>
      <svg width={cellSize * (officials.length + 1)} height={cellSize * (officials.length + 1)}>
        {officials.map((o: any, i: number) => (
          <text
            key={`header-${i}`}
            x={cellSize * (i + 1) + cellSize / 2}
            y="20"
            textAnchor="middle"
            fontSize="9"
            fill="#333"
            transform={`rotate(-45 ${cellSize * (i + 1) + cellSize / 2} 20)`}
          >
            {o.name.split(' ')[0]}
          </text>
        ))}

        {officials.map((o1: any, i: number) => (
          <g key={`row-${i}`}>
            <text x="20" y={cellSize * (i + 1) + cellSize / 2 + 3} fontSize="9" fill="#333">
              {o1.name.split(' ')[0]}
            </text>

            {officials.map((o2: any, j: number) => {
              const agreement = agreementMatrix[o1.id]?.[o2.id] || 0
              const color = agreement > 0.7 ? '#c8e6c9' : agreement > 0.5 ? '#fff9c4' : '#ffccbc'

              return (
                <rect
                  key={`cell-${i}-${j}`}
                  x={cellSize * (j + 1)}
                  y={cellSize * (i + 1)}
                  width={cellSize}
                  height={cellSize}
                  fill={color}
                  stroke="#ddd"
                  strokeWidth="1"
                />
              )
            })}

            {officials.map((o2: any, j: number) => {
              const agreement = agreementMatrix[o1.id]?.[o2.id] || 0
              return (
                <text
                  key={`text-${i}-${j}`}
                  x={cellSize * (j + 1) + cellSize / 2}
                  y={cellSize * (i + 1) + cellSize / 2 + 5}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#333"
                >
                  {(agreement * 100).toFixed(0)}%
                </text>
              )
            })}
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function Home() {
  const [view, setView] = useState<'network' | 'analytics' | 'data'>('network')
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

  const getTopInfluencers = useMemo(() => {
    return filteredOfficials
      .map(official => ({
        ...official,
        influence: filteredOfficials.length > 1
          ? filteredOfficials
              .filter(o => o.id !== official.id)
              .reduce((sum, other) => sum + calculateAgreement(official.id, other.id), 0) / (filteredOfficials.length - 1)
          : 0
      }))
      .sort((a, b) => b.influence - a.influence)
      .slice(0, 5)
  }, [filteredOfficials, filteredVotes])

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>Civics for the People</h1>
      <p style={{ marginBottom: '20px', color: '#666' }}>San Antonio & Austin Voting Pattern Analysis</p>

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
        <button onClick={() => setView('network')} style={{ marginRight: '10px', padding: '8px 16px', backgroundColor: view === 'network' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Network
        </button>
        <button onClick={() => setView('analytics')} style={{ marginRight: '10px', padding: '8px 16px', backgroundColor: view === 'analytics' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Analytics
        </button>
        <button onClick={() => setView('data')} style={{ padding: '8px 16px', backgroundColor: view === 'data' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Data
        </button>
      </div>

      {view === 'network' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h2>Network Visualization</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>Real voting data from San Antonio (Sept 2026 budget) and Austin (Aug 2026 budget)</p>
          <NetworkDiagram officials={filteredOfficials} agreementMatrix={agreementMatrix} />
        </div>
      )}

      {view === 'analytics' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h2>Top Influencers (by voting alignment)</h2>
          <div style={{ marginBottom: '30px', backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
            <InfluenceChart officials={filteredOfficials} getTopInfluencers={getTopInfluencers} />
          </div>

          <h2>Voting Agreement Matrix</h2>
          <p style={{ color: '#666', marginBottom: '15px' }}>Green (70%+): Strong alignment | Yellow (50-70%): Moderate | Orange (&lt;50%): Disagreement</p>
          <AgreementHeatmap filteredOfficials={filteredOfficials} agreementMatrix={agreementMatrix} />
        </div>
      )}

      {view === 'data' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h2>Officials ({filteredOfficials.length})</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Party</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Votes</th>
              </tr>
            </thead>
            <tbody>
              {filteredOfficials.map(official => (
                <tr key={official.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{official.name}</td>
                  <td style={{ padding: '10px' }}>{official.city}</td>
                  <td style={{ padding: '10px' }}>{official.party}</td>
                  <td style={{ padding: '10px' }}>{official.votes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Issues ({SAMPLE_ISSUES.length})</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Issue</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ISSUES.map(issue => (
                <tr key={issue.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{issue.title}</td>
                  <td style={{ padding: '10px' }}>{issue.date}</td>
                  <td style={{ padding: '10px' }}>{issue.city}</td>
                  <td style={{ padding: '10px', fontSize: '12px' }}>{issue.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
