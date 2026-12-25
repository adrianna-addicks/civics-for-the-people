import React from 'react'
import { VotingBloc, OfficialMetrics } from '../types/index'

interface AnalyticsDashboardProps {
  blocs: VotingBloc[]
  metrics: { [key: string]: OfficialMetrics }
  officialNames: { [key: string]: string }
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ blocs, metrics, officialNames }) => {
  const topInfluencers = Object.entries(metrics)
    .sort(([, a], [, b]) => b.influenceScore - a.influenceScore)
    .slice(0, 5)

  return (
    <div style={{ padding: '20px' }}>
      <h2>Voting Bloc Analysis</h2>
      <div style={{ marginBottom: '20px' }}>
        {blocs.map((bloc, i) => (
          <div key={i} style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            <h3>Bloc {i + 1}: {bloc.ideology}</h3>
            <p>Members: {bloc.members.map(id => officialNames[id]).join(', ')}</p>
            <p>Agreement Rate: {(bloc.agreementRate * 100).toFixed(1)}%</p>
          </div>
        ))}
      </div>

      <h2>Top Influencers</h2>
      <div style={{ marginBottom: '20px' }}>
        {topInfluencers.map(([id, metric], i) => (
          <div key={id} style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            <p><strong>{i + 1}. {officialNames[id]}</strong></p>
            <p>Influence Score: {(metric.influenceScore * 100).toFixed(1)}%</p>
            <p>Centrality: {(metric.centralityScore * 100).toFixed(1)}%</p>
            <p>Consistency: {(metric.consistencyScore * 100).toFixed(1)}%</p>
          </div>
        ))}
      </div>
    </div>
  )
}
