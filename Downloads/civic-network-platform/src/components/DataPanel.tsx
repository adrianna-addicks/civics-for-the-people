import React from 'react'
import { Official, Vote, Issue } from '../types/index'

interface DataPanelProps {
  officials: Official[]
  votes: Vote[]
  issues: Issue[]
}

export const DataPanel: React.FC<DataPanelProps> = ({ officials, votes, issues }) => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Officials</h2>
      <table style={{ width: '100%', marginBottom: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>City</th>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Party</th>
          </tr>
        </thead>
        <tbody>
          {officials.map(official => (
            <tr key={official.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px' }}>{official.name}</td>
              <td style={{ padding: '10px' }}>{official.city}</td>
              <td style={{ padding: '10px' }}>{official.party}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Recent Votes</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Issue</th>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>For</th>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Abstain</th>
            <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Against</th>
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => {
            const issueVotes = votes.filter(v => v.issueId === issue.id)
            const forCount = issueVotes.filter(v => v.position === 1).length
            const againstCount = issueVotes.filter(v => v.position === -1).length
            const abstainCount = issueVotes.filter(v => v.position === 0).length

            return (
              <tr key={issue.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{issue.title}</td>
                <td style={{ padding: '10px', color: '#4caf50' }}>{forCount}</td>
                <td style={{ padding: '10px', color: '#ff9800' }}>{abstainCount}</td>
                <td style={{ padding: '10px', color: '#f44336' }}>{againstCount}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
