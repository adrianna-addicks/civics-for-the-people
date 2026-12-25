import * as d3 from 'd3'
import { NetworkNode, NetworkEdge } from '../types/index'

export class D3Visualizer {
  createForceSimulation(nodes: NetworkNode[], edges: NetworkEdge[], width: number, height: number) {
    return d3.forceSimulation(nodes)
      .force('link', d3.forceLink(edges).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
  }

  createHierarchicalLayout(nodes: NetworkNode[], edges: NetworkEdge[], width: number, height: number) {
    const dag = this.buildDAG(nodes, edges)
    const levels = this.assignLevels(dag)
    const positions = this.positionNodes(levels, width, height)
    
    nodes.forEach(node => {
      const pos = positions[node.id]
      if (pos) {
        node.x = pos.x
        node.y = pos.y
      }
    })

    return nodes
  }

  createCircularLayout(nodes: NetworkNode[], radius: number) {
    const angle = (2 * Math.PI) / nodes.length
    nodes.forEach((node, i) => {
      node.x = radius * Math.cos(i * angle)
      node.y = radius * Math.sin(i * angle)
    })
    return nodes
  }

  private buildDAG(nodes: NetworkNode[], edges: NetworkEdge[]) {
    const dag: { [key: string]: string[] } = {}
    nodes.forEach(n => dag[n.id] = [])
    edges.forEach(e => {
      dag[e.source as any] = dag[e.source as any] || []
      dag[e.source as any].push(e.target as any)
    })
    return dag
  }

  private assignLevels(dag: { [key: string]: string[] }) {
    const levels: { [key: string]: number } = {}
    const visited = new Set<string>()

    const dfs = (nodeId: string, level: number): number => {
      if (visited.has(nodeId)) return levels[nodeId] || 0
      visited.add(nodeId)
      levels[nodeId] = level
      
      let maxChildLevel = level
      for (const child of dag[nodeId] || []) {
        maxChildLevel = Math.max(maxChildLevel, dfs(child, level + 1))
      }
      levels[nodeId] = maxChildLevel
      return maxChildLevel
    }

    Object.keys(dag).forEach(nodeId => {
      if (!visited.has(nodeId)) dfs(nodeId, 0)
    })

    return levels
  }

  private positionNodes(levels: { [key: string]: number }, width: number, height: number) {
    const positions: { [key: string]: { x: number; y: number } } = {}
    const levelCounts: { [key: number]: number } = {}

    Object.entries(levels).forEach(([nodeId, level]) => {
      levelCounts[level] = (levelCounts[level] || 0) + 1
    })

    const levelPositions: { [key: number]: number } = {}
    Object.entries(levels).forEach(([nodeId, level]) => {
      const count = levelCounts[level]
      const index = levelPositions[level] = (levelPositions[level] || 0) + 1
      positions[nodeId] = {
        x: (index / (count + 1)) * width,
        y: level * (height / Object.keys(levelCounts).length)
      }
    })

    return positions
  }

  updateNodeColors(nodes: NetworkNode[]) {
    nodes.forEach(node => {
      if (node.party === 'progressive') {
        node.color = '#0d47a1'
      } else if (node.party === 'conservative') {
        node.color = '#b71c1c'
      } else {
        node.color = '#f57f17'
      }
    })
  }

  getEdgeStyle(edge: NetworkEdge) {
    const baseWidth = 1 + (edge.strength * 3)
    const opacity = 0.3 + (edge.strength * 0.7)

    return {
      strokeWidth: baseWidth,
      opacity,
      stroke: edge.type === 'aligned' ? '#4caf50' : edge.type === 'contradicted' ? '#f44336' : '#2196f3'
    }
  }
}
