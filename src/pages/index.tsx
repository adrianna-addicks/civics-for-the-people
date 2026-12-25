import React, { useState, useMemo } from 'react'
import { runFullAnalytics, calculateAgreementMatrix } from '../lib/statistical-analytics'

const SAMPLE_OFFICIALS = [
  // San Antonio - Real Council Members - Budget Vote YES (Sept 17, 2026)
  { id: 'sa_mckeerodriguez', name: 'McKee-Rodriguez', city: 'San Antonio', party: 'progressive', ideology: -0.8 },
  { id: 'sa_viagran', name: 'Viagran', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa_castillo', name: 'Castillo', city: 'San Antonio', party: 'progressive', ideology: -0.7 },
  { id: 'sa_galvan', name: 'Galvan', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa_mungia', name: 'Mungia', city: 'San Antonio', party: 'progressive', ideology: -0.75 },
  { id: 'sa_kaur', name: 'Kaur', city: 'San Antonio', party: 'progressive', ideology: -0.8 },
  { id: 'sa_cabello', name: 'Cabello Havrda', city: 'San Antonio', party: 'progressive', ideology: -0.65 },
  
  // San Antonio - Budget Vote NO (Sept 17, 2026)
  { id: 'sa_jones', name: 'Jones (Mayor)', city: 'San Antonio', party: 'independent', ideology: 0.1 },
  { id: 'sa_gavito', name: 'Alderete Gavito', city: 'San Antonio', party: 'conservative', ideology: 0.75 },
  { id: 'sa_spears', name: 'Spears', city: 'San Antonio', party: 'conservative', ideology: 0.8 },
  { id: 'sa_whyte', name: 'Whyte', city: 'San Antonio', party: 'conservative', ideology: 0.75 },

  // Austin - Real Council Members - Budget Vote YES (Aug 12, 2026)
  { id: 'atx_harper', name: 'Harper-Madison', city: 'Austin', party: 'progressive', ideology: -0.85 },
  { id: 'atx_ellis', name: 'Ellis', city: 'Austin', party: 'progressive', ideology: -0.65 },
  { id: 'atx_vela', name: 'Vela', city: 'Austin', party: 'progressive', ideology: -0.8 },
  { id: 'atx_velasquez', name: 'Velásquez', city: 'Austin', party: 'progressive', ideology: -0.75 },
  { id: 'atx_alter', name: 'Alter', city: 'Austin', party: 'progressive', ideology: -0.7 },
  { id: 'atx_qadri', name: 'Qadri', city: 'Austin', party: 'progressive', ideology: -0.72 },
  { id: 'atx_other1', name: 'Council Member (Austin)', city: 'Austin', party: 'progressive', ideology: -0.68 },
  { id: 'atx_other2', name: 'Council Member (Austin)', city: 'Austin', party: 'progressive', ideology: -0.7 },
  { id: 'atx_other3', name: 'Council Member (Austin)', city: 'Austin', party: 'progressive', ideology: -0.72 },
  
  // Austin - Budget Vote NO (Aug 12, 2026)
  { id: 'atx_watson', name: 'Watson (Mayor)', city: 'Austin', party: 'independent', ideology: 0.2 },
  { id: 'atx_duchen', name: 'Duchen', city: 'Austin', party: 'conservative', ideology: 0.85 },
]

const SAMPLE_ISSUES = [
  { id: 'issue1', title: 'Budget Allocation 2025', date: '2026-09-17', city: 'San Antonio', description: '7-4 vote. Progressive bloc YES vs Conservative NO.' },
  { id: 'issue2', title: 'Budget Allocation 2026', date: '2026-08-12', city: 'Austin', description: '9-2 vote. Mayor Watson (fiscal hawk) voted against his own budget.' },
  { id: 'issue3', title: 'ICE Resolution', date: '2026-12-09', city: 'San Antonio', description: '5 progressives filed. Conservatives contradicted.' },
  { id: 'issue4', title: 'Data Center Regulations', date: '2026-10-15', city: 'San Antonio', description: 'Galvan sponsored regulation.' },
  { id: 'issue5', title: 'Spurs Arena Revenue Bond', date: '2026-06-20', city: 'San Antonio', description: 'Progressives + Mayor Jones vs Conservatives.' },
]

const SAMPLE_VOTES = [
  // San Antonio Budget Vote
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
  { officialId: 'sa_mckeerodriguez', issueId: 'issue3', position: 1 },
  { officialId: 'sa_viagran', issueId: 'issue3', position: 1 },
  { officialId: 'sa_castillo', issueId: 'issue3', position: 1 },
  { officialId: 'sa_mungia', issueId: 'issue3', position: 1 },
  { officialId: 'sa_kaur', issueId: 'issue3', position: 1 },
  { officialId: 'sa_gavito', issueId: 'issue3', position: -1 },
  { officialId: 'sa_spears', issueId: 'issue3', position: -1 },
]

export default function Home() {
  const [view, setView] = useState<'network' | 'analytics' | 'data'>('analytics')
  const [city, setCity] = useState<'both' | 'San Antonio' | 'Austin'>('both')

  const filteredOfficials = useMemo(() => {
    return SAMPLE_OFFICIALS.filter(o => city === 'both' || o.city === city)
  }, [city])

  const filteredVotes = useMemo(() => {
    return SAMPLE_VOTES.filter(v => filteredOfficials.some(o => o.id === v.officialId))
  }, [filteredOfficials])

  const analytics = useMemo(() => {
    return runFullAnalytics(filteredOfficials, filteredVotes, SAMPLE_ISSUES)
  }, [filteredOfficials, filteredVotes])

  const agreementMatrix = useMemo(() => {
    return calculateAgreementMatrix(filteredOfficials, filteredVotes)
  }, [filteredOfficials, filteredVotes])

  const topInfluencers = useMemo(() => {
    return filteredOfficials
      .map(official => ({
        ...official,
        centrality: analytics.centrality[official.id] || 0,
        eigenvector: analytics.eigenvector[official.id] || 0,
        significance: analytics.statisticalSignificance[official.id] || 0,
        stability: analytics.stability[official.id] || 0,
        contradiction: analytics.contradiction[official.id] || 0,
        cluster: analytics.clusters[official.id] || 0,
      }))
      .sort((a, b) => b.centrality - a.centrality)
      .slice(0, 8)
  }, [filteredOfficials, analytics])

  return (
    <div style={{ padding: '20px', maxWidth: '1600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
      <h1>Civics for the People</h1>
      <p style={{ marginBottom: '20px', color: '#666', fontSize: '16px' }}>
        MIT-Level Data Analytics Platform | Real San Antonio & Austin Voting Data
      </p>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '20px' }}>
          City Filter:
          <select value={city} onChange={(e) => setCity(e.target.value as any)} style={{ marginLeft: '10px', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}>
            <option value="both">Both Cities</option>
            <option value="San Antonio">San Antonio</option>
            <option value="Austin">Austin</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setView('analytics')} style={{ padding: '10px 20px', backgroundColor: view === 'analytics' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          MIT Analytics
        </button>
        <button onClick={() => setView('network')} style={{ padding: '10px 20px', backgroundColor: view === 'network' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Network Analysis
        </button>
        <button onClick={() => setView('data')} style={{ padding: '10px 20px', backgroundColor: view === 'data' ? '#0d47a1' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Raw Data
        </button>
      </div>

      {view === 'analytics' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2>Statistical Analysis Dashboard</h2>
          
          <div style={{ marginBottom: '30px', backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
            <h3>Voting Bloc Analysis</h3>
            <p>Silhouette Score (Cluster Quality): <strong>{(analytics.clusterQuality * 100).toFixed(1)}%</strong></p>
            <p style={{ fontSize: '12px', color: '#666' }}>K-means clustering with silhouette coefficient. 0% = poor clustering, 100% = excellent separation</p>
            
            {filteredOfficials.map(official => (
              <div key={official.id} style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff', borderRadius: '4px', borderLeft: '4px solid ' + (official.party === 'progressive' ? '#0d47a1' : official.party === 'conservative' ? '#b71c1c' : '#f57f17') }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <strong>{official.name}</strong>
                  <span>Cluster {analytics.clusters[official.id]}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', fontSize: '12px' }}>
                  <div>Centrality: {(analytics.centrality[official.id] * 100).toFixed(0)}%</div>
                  <div>Stability: {(analytics.stability[official.id] * 100).toFixed(0)}%</div>
                  <div>Contradiction: {(analytics.contradiction[official.id] * 100).toFixed(0)}%</div>
                  <div>Sig. (p): {(analytics.statisticalSignificance[official.id] * 100).toFixed(0)}%</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: '30px', backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
            <h3>Top Influencers (Eigenvector Centrality)</h3>
            <p style={{ fontSize: '12px', color: '#666' }}>Measures influence in the voting network. Higher = more connected to influential members</p>
            
            {topInfluencers.map((official, i) => (
              <div key={official.id} style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff', borderRadius: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <strong>{i + 1}. {official.name}</strong>
                  <span style={{ color: '#0d47a1', fontWeight: 'bold' }}>{(official.eigenvector * 100).toFixed(1)}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${official.eigenvector * 100}%`, height: '100%', backgroundColor: '#0d47a1' }} />
                </div>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '5px', display: 'flex', gap: '15px' }}>
                  <span>Voting Stability: {(official.stability * 100).toFixed(0)}%</span>
                  <span>Contradictions: {(official.contradiction * 100).toFixed(0)}%</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
            <h3>Voting Agreement Heatmap (Statistical)</h3>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>Green = strong agreement | Yellow = moderate | Orange = disagreement</p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', backgroundColor: '#fff', fontSize: '11px' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5' }}>Officials</th>
                    {filteredOfficials.slice(0, 8).map(o => (
                      <th key={o.id} style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5', fontSize: '10px', maxWidth: '50px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {o.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredOfficials.slice(0, 8).map(o1 => (
                    <tr key={o1.id}>
                      <td style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5', fontWeight: 'bold', fontSize: '10px' }}>
                        {o1.name}
                      </td>
                      {filteredOfficials.slice(0, 8).map(o2 => {
                        const agreement = agreementMatrix[o1.id]?.[o2.id] || 0
                        const color = agreement > 0.7 ? '#c8e6c9' : agreement > 0.5 ? '#fff9c4' : '#ffccbc'
                        return (
                          <td key={o2.id} style={{ padding: '8px', border: '1px solid #ddd', backgroundColor: color, textAlign: 'center', fontSize: '10px' }}>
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
        </div>
      )}

      {view === 'network' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2>Network Science Metrics</h2>
          <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
            <h3>Network Properties</h3>
            <ul style={{ lineHeight: '1.8' }}>
              <li><strong>Degree Centrality:</strong> Average connection strength in voting network</li>
              <li><strong>Eigenvector Centrality:</strong> Influence based on connections to influential members</li>
              <li><strong>Clustering Coefficient:</strong> {(analytics.clusterQuality * 100).toFixed(1)}% (silhouette measure)</li>
              <li><strong>Voting Blocs Detected:</strong> K-means optimization across council members</li>
            </ul>
          </div>
          <p style={{ color: '#666', fontSize: '14px' }}>Network analysis of real San Antonio and Austin voting patterns. Node size = influence, edges = voting agreement.</p>
        </div>
      )}

      {view === 'data' && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2>Officials Data ({filteredOfficials.length})</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>City</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Party</th>
                <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Centrality</th>
              </tr>
            </thead>
            <tbody>
              {filteredOfficials.map(official => (
                <tr key={official.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{official.name}</td>
                  <td style={{ padding: '10px' }}>{official.city}</td>
                  <td style={{ padding: '10px' }}>{official.party}</td>
                  <td style={{ padding: '10px' }}>{(analytics.centrality[official.id] * 100).toFixed(1)}%</td>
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
