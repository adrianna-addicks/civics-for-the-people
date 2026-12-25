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

const NetworkDiagram = ({ officials, agreementMatrix }: any) => {
  const width = 600
  const height = 400
  const radius = 150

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
    <svg width="100%" height="400" viewBox={`0 0 ${width} ${height}`} style={{ backgroundColor: '#fafafa', border: '1px solid #ddd', borderRadius: '8px' }}>
      {/* Draw connections */}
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
              strokeWidth={agreement * 2}
              opacity="0.4"
            />
          ) : null
        })
      )}

      {/* Draw nodes */}
      {positions.map((p: any) => (
        <circle
          key={p.id}
          cx={p.x}
          cy={p.y}
          r="20"
          fill={p.party === 'progressive' ? '#0d47a1' : '#b71c1c'}
          stroke="#fff"
          strokeWidth="2"
        />
      ))}

      {/* Draw labels */}
      {positions.map((p: any) => (
        <text
          key={`${p.id}-label`}
          x={p.x}
          y={p.y + 35}
          textAnchor="middle"
          fontSize="12"
          fill="#333"
        >
          {p.name}
        </text>
      ))}

      {/* Legend */}
      <circle cx="30" cy="30" r="6" fill="#0d47a1" />
      <text x="45" y="35" fontSize="12">Progressive</text>
      <circle cx="30" cy="55" r="6" fill="#b71c1c" />
      <text x="45" y="60" fontSize="12">Conservative</text>
    </svg>
  )
}

const InfluenceChart = ({ officials, getTopInfluencers }: any) => {
  const topInfluencers = getTopInfluencers
  const maxScore = Math.max(...topInfluencers.map((o: any) => o.influence))

  return (
    <div>
      {topInfluencers.map((official: any) => (
        <div key={official.id} style={{ marginBottom: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{official.name}</span>
            <span style={{ fontSize: '14px' }}>{(official.influence * 100).toFixed(1)}%</span>
          </div>
          <div style={{ width: '100%', height: '20px', backgroundColor: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${(official.influence / maxScore) * 100}%`,
                height: '100%',
                backgroundColor: '#0d47a1',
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
  const officials = filteredOfficials.slice(0, 8)
  const cellSize = 50

  return (
    <div style={{ overflowX: 'auto', marginTop: '10px' }}>
      <svg width={cellSize * (officials.length + 1)} height={cellSize * (officials.length + 1)}>
        {/* Headers */}
        {officials.map((o: any, i: number) => (
          <text
            key={`header-${i}`}
            x={cellSize * (i + 1) + cellSize / 2}
            y="20"
            textAnchor="middle"
            fontSize="10"
            fill="#333"
            transform={`rotate(-45 ${cellSize * (i + 1) + cellSize / 2} 20)`}
          >
            {o.name.split(' ')[0]}
          </text>
        ))}

        {officials.map((o1: any, i: number) => (
          <g key={`row-${i}`}>
            <text x="20" y={cellSize * (i + 1) + cellSize / 2 + 3} fontSize="10" fill="#333">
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
                  fontSize="10"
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
        influence: filteredOfficials
          .filter(o => o.id !== official.id)
          .reduce((sum, other) => sum + calculateAgreement(official.id, other.id), 0) / (filteredOfficials.length - 1 || 1)
      }))
      .sort((a, b) => b.influence - a.influence)
      .slice(0, 5)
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
          <p style={{ color: '#666', marginBottom: '20px' }}>Officials as nodes. Green edges: high agreement (70%+). Orange: medium (50-70%). Node color: Blue=Progressive, Red=Conservative</p>
          <NetworkDiagram officials={filteredOfficials} agreementMatrix={agreementMatrix} />
        </div>
      )}

      {view === 'analytics' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h2>Top Influencers</h2>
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
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Party</th>
              </tr>
            </thead>
            <tbody>
              {filteredOfficials.map(official => (
                <tr key={official.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{official.name}</td>
                  <td style={{ padding: '10px' }}>{official.city}</td>
                  <td style={{ padding: '10px' }}>{official.party}</td>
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
    </div>
  )
}
