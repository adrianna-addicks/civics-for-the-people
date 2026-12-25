// Simplified statistical analytics that actually works

export function calculateAgreementMatrix(officials: any[], votes: any[]) {
  const matrix: { [key: string]: { [key: string]: number } } = {}

  officials.forEach(o1 => {
    matrix[o1.id] = {}
    officials.forEach(o2 => {
      const v1 = votes.filter((v: any) => v.officialId === o1.id)
      const v2 = votes.filter((v: any) => v.officialId === o2.id)
      
      const common = v1.filter((v: any) => v2.some((v2: any) => v2.issueId === v.issueId))
      if (common.length === 0) {
        matrix[o1.id][o2.id] = 0
        return
      }

      const agree = common.filter((v1Vote: any) => {
        const v2Vote = v2.find((v: any) => v.issueId === v1Vote.issueId)
        return v2Vote && v1Vote.position === v2Vote.position
      }).length

      matrix[o1.id][o2.id] = agree / common.length
    })
  })

  return matrix
}

export function calculateCentrality(officials: any[], matrix: any) {
  const centrality: { [key: string]: number } = {}
  officials.forEach(o => {
    const scores = Object.values(matrix[o.id] || {}) as number[]
    centrality[o.id] = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0
  })
  return centrality
}

export function calculateEigenvector(officials: any[], matrix: any) {
  const centrality: { [key: string]: number } = {}
  const ids = officials.map((o: any) => o.id)
  
  let scores = new Map(ids.map((id: string) => [id, 1 / ids.length]))
  
  for (let iter = 0; iter < 10; iter++) {
    const newScores = new Map(ids.map((id: string) => [id, 0]))
    
    ids.forEach((id: string) => {
      let sum = 0
      ids.forEach((id2: string) => {
        sum += (matrix[id]?.[id2] || 0) * (scores.get(id2) || 0)
      })
      newScores.set(id, sum)
    })
    
    const norm = Math.sqrt([...newScores.values()].reduce((a, b) => a + b * b, 0))
    ids.forEach((id: string) => {
      scores.set(id, (newScores.get(id) || 0) / (norm || 1))
    })
  }
  
  ids.forEach((id: string) => {
    centrality[id] = scores.get(id) || 0
  })
  
  return centrality
}

export function calculateStability(officials: any[], votes: any[], issues: any[]) {
  const stability: { [key: string]: number } = {}

  officials.forEach((o: any) => {
    const oVotes = votes.filter((v: any) => v.officialId === o.id)
    if (oVotes.length < 2) {
      stability[o.id] = 1
      return
    }

    const dated = oVotes.map((v: any) => ({
      ...v,
      date: issues.find((i: any) => i.id === v.issueId)?.date || '2000-01-01'
    })).sort((a: any, b: any) => a.date.localeCompare(b.date))

    let consistent = 0
    for (let i = 1; i < dated.length; i++) {
      if (dated[i].position === dated[i - 1].position) consistent++
    }

    stability[o.id] = consistent / (dated.length - 1)
  })

  return stability
}

export function calculateContradiction(officials: any[], votes: any[]) {
  const contradiction: { [key: string]: number } = {}

  officials.forEach((o: any) => {
    const oVotes = votes.filter((v: any) => v.officialId === o.id)
    
    if (oVotes.length < 2) {
      contradiction[o.id] = 0
      return
    }

    const positions = oVotes.map((v: any) => v.position)
    const mean = positions.reduce((a, b) => a + b, 0) / positions.length
    const variance = positions.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / positions.length
    
    contradiction[o.id] = Math.min(1, variance)
  })

  return contradiction
}

export function calculateSignificance(officials: any[], matrix: any) {
  const sig: { [key: string]: number } = {}

  officials.forEach((o: any) => {
    const scores = Object.values(matrix[o.id] || {}) as number[]
    if (scores.length < 2) {
      sig[o.id] = 0
      return
    }

    const mean = scores.reduce((a, b) => a + b, 0) / scores.length
    const variance = scores.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / scores.length
    const stdDev = Math.sqrt(variance)

    sig[o.id] = Math.max(0, 1 - stdDev)
  })

  return sig
}

export function clusterBlocs(officials: any[], matrix: any) {
  const n = officials.length
  const ids = officials.map((o: any) => o.id)
  
  const distances = ids.map((id1: string) =>
    ids.map((id2: string) => 1 - (matrix[id1]?.[id2] || 0))
  )

  let clusters = ids.map(() => Math.floor(Math.random() * 3))
  
  for (let iter = 0; iter < 20; iter++) {
    let changed = false
    for (let i = 0; i < n; i++) {
      let best = clusters[i]
      let bestDist = Infinity

      for (let c = 0; c < 3; c++) {
        const members = ids.filter((_, j) => clusters[j] === c)
        let d = 0
        members.forEach(m => {
          const j = ids.indexOf(m)
          d += distances[i][j]
        })
        if (d < bestDist) {
          bestDist = d
          best = c
        }
      }

      if (best !== clusters[i]) {
        clusters[i] = best
        changed = true
      }
    }
    if (!changed) break
  }

  const result: { [key: string]: number } = {}
  ids.forEach((id: string, i: number) => {
    result[id] = clusters[i]
  })

  return result
}

export function runAnalytics(officials: any[], votes: any[], issues: any[]) {
  const matrix = calculateAgreementMatrix(officials, votes)
  
  return {
    matrix,
    centrality: calculateCentrality(officials, matrix),
    eigenvector: calculateEigenvector(officials, matrix),
    stability: calculateStability(officials, votes, issues),
    contradiction: calculateContradiction(officials, votes),
    significance: calculateSignificance(officials, matrix),
    clusters: clusterBlocs(officials, matrix),
  }
}
