import { Official, Vote, Issue, VotingBloc, AgreementMatrix, OfficialMetrics, NetworkNode, NetworkEdge } from '../types/index'

export class CivicAnalytics {
  private officials: Official[]
  private votes: Vote[]
  private issues: Issue[]

  constructor(officials: Official[], votes: Vote[], issues: Issue[]) {
    this.officials = officials
    this.votes = votes
    this.issues = issues
  }

  calculateAgreement(official1Id: string, official2Id: string): number {
    const v1 = this.votes.filter(v => v.officialId === official1Id)
    const v2 = this.votes.filter(v => v.officialId === official2Id)
    
    const commonIssues = v1.filter(v => v2.some(v2 => v2.issueId === v.issueId))
    if (commonIssues.length === 0) return 0

    const agreements = commonIssues.filter(v1Vote => {
      const v2Vote = v2.find(v => v.issueId === v1Vote.issueId)
      return v2Vote && v1Vote.position === v2Vote.position
    }).length

    return agreements / commonIssues.length
  }

  buildAgreementMatrix(): AgreementMatrix {
    const matrix: AgreementMatrix = {}
    
    this.officials.forEach(o1 => {
      matrix[o1.id] = {}
      this.officials.forEach(o2 => {
        matrix[o1.id][o2.id] = this.calculateAgreement(o1.id, o2.id)
      })
    })

    return matrix
  }

  detectVotingBlocs(threshold: number = 0.7): VotingBloc[] {
    const matrix = this.buildAgreementMatrix()
    const blocs: VotingBloc[] = []
    const assigned = new Set<string>()

    this.officials.forEach(official => {
      if (assigned.has(official.id)) return

      const bloc: VotingBloc = {
        members: [official.id],
        ideology: official.party,
        agreementRate: 0
      }

      this.officials.forEach(other => {
        if (other.id !== official.id && !assigned.has(other.id)) {
          if (matrix[official.id][other.id] >= threshold) {
            bloc.members.push(other.id)
          }
        }
      })

      if (bloc.members.length > 1) {
        bloc.members.forEach(id => assigned.add(id))
        const agreementRates = bloc.members.flatMap((id, i) =>
          bloc.members.slice(i + 1).map(otherId => matrix[id][otherId])
        )
        bloc.agreementRate = agreementRates.length > 0 
          ? agreementRates.reduce((a, b) => a + b, 0) / agreementRates.length 
          : 0
        blocs.push(bloc)
      }
    })

    return blocs
  }

  calculateContradictionScore(officialId: string): number {
    const officialVotes = this.votes.filter(v => v.officialId === officialId)
    if (officialVotes.length === 0) return 0

    const issuePositions: { [key: string]: number[] } = {}
    officialVotes.forEach(vote => {
      if (!issuePositions[vote.issueId]) {
        issuePositions[vote.issueId] = []
      }
      issuePositions[vote.issueId].push(vote.position)
    })

    const contradictions = Object.values(issuePositions)
      .filter(positions => positions.length > 1)
      .map(positions => {
        const variance = positions.reduce((sum, pos) => sum + Math.abs(pos - (positions.reduce((a, b) => a + b) / positions.length)), 0) / positions.length
        return Math.min(variance, 1)
      })

    return contradictions.length > 0 ? contradictions.reduce((a, b) => a + b) / contradictions.length : 0
  }

  calculateCentrality(officialId: string, matrix: AgreementMatrix): number {
    const agreements = Object.values(matrix[officialId] || {})
    return agreements.length > 0 ? agreements.reduce((a, b) => a + b, 0) / agreements.length : 0
  }

  calculateInfluenceScore(officialId: string, matrix: AgreementMatrix): number {
    const official = this.officials.find(o => o.id === officialId)
    if (!official) return 0

    const centrality = this.calculateCentrality(officialId, matrix)
    const consistency = 1 - this.calculateContradictionScore(officialId)
    const blocInfluence = official.party === 'progressive' ? 0.6 : official.party === 'conservative' ? 0.4 : 0.5

    return (centrality * 0.4) + (consistency * 0.35) + (blocInfluence * 0.25)
  }

  generateMetrics(): { [key: string]: OfficialMetrics } {
    const matrix = this.buildAgreementMatrix()
    const metrics: { [key: string]: OfficialMetrics } = {}

    this.officials.forEach(official => {
      metrics[official.id] = {
        centralityScore: this.calculateCentrality(official.id, matrix),
        influenceScore: this.calculateInfluenceScore(official.id, matrix),
        contradictionScore: this.calculateContradictionScore(official.id),
        consistencyScore: 1 - this.calculateContradictionScore(official.id)
      }
    })

    return metrics
  }
}
