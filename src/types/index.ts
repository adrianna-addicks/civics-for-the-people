export interface Official {
  id: string
  name: string
  city: 'San Antonio' | 'Austin'
  party: 'progressive' | 'conservative' | 'independent'
  ideology: number
}

export interface Vote {
  officialId: string
  issueId: string
  position: -1 | 0 | 1
}

export interface Issue {
  id: string
  title: string
  date: string
  city: 'San Antonio' | 'Austin'
}

export interface Connection {
  source: string
  target: string
  strength: number
  type: 'aligned' | 'contradicted' | 'influenced'
}

export interface VotingBloc {
  members: string[]
  ideology: string
  agreementRate: number
}

export interface OfficialMetrics {
  centralityScore: number
  influenceScore: number
  contradictionScore: number
  consistencyScore: number
  votingBlocId?: string
}

export interface AgreementMatrix {
  [key: string]: { [key: string]: number }
}

export interface NetworkNode {
  id: string
  name: string
  x?: number
  y?: number
  party: string
  ideology: number
  influenceScore: number
  color: string
}

export interface NetworkEdge {
  source: string
  target: string
  strength: number
  type: string
}
