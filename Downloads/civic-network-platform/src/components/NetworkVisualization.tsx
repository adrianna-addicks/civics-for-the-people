import React, { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { NetworkNode, NetworkEdge } from '../types/index'
import { D3Visualizer } from '../lib/d3-visualization'

interface NetworkVisualizationProps {
  nodes: NetworkNode[]
  edges: NetworkEdge[]
}

export const NetworkVisualization: React.FC<NetworkVisualizationProps> = ({ nodes, edges }) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const [layout, setLayout] = useState<'force' | 'hierarchical' | 'circular'>('force')

  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return

    const width = svgRef.current.clientWidth
    const height = svgRef.current.clientHeight
    const visualizer = new D3Visualizer()

    let layoutNodes = JSON.parse(JSON.stringify(nodes))
    visualizer.updateNodeColors(layoutNodes)

    if (layout === 'force') {
      const simulation = visualizer.createForceSimulation(layoutNodes, edges, width, height)
      
      const svg = d3.select(svgRef.current)
      svg.selectAll('*').remove()

      const g = svg.append('g')
      
      const link = g.append('g')
        .selectAll('line')
        .data(edges)
        .join('line')
        .attr('stroke-width', (d: any) => 1 + (d.strength * 3))
        .attr('stroke', (d: any) => d.type === 'aligned' ? '#4caf50' : d.type === 'contradicted' ? '#f44336' : '#2196f3')
        .attr('opacity', 0.6)

      const node = g.append('g')
        .selectAll('circle')
        .data(layoutNodes)
        .join('circle')
        .attr('r', 8)
        .attr('fill', (d: any) => d.color)
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .call(drag(simulation) as any)

      const text = g.append('g')
        .selectAll('text')
        .data(layoutNodes)
        .join('text')
        .text((d: any) => d.name.split(' ')[0])
        .attr('font-size', '10px')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.3em')
        .attr('fill', '#333')

      simulation.on('tick', () => {
        link
          .attr('x1', (d: any) => d.source.x)
          .attr('y1', (d: any) => d.source.y)
          .attr('x2', (d: any) => d.target.x)
          .attr('y2', (d: any) => d.target.y)

        node
          .attr('cx', (d: any) => d.x)
          .attr('cy', (d: any) => d.y)

        text
          .attr('x', (d: any) => d.x)
          .attr('y', (d: any) => d.y)
      })
    } else if (layout === 'hierarchical') {
      visualizer.createHierarchicalLayout(layoutNodes, edges, width, height)
      renderStaticLayout(layoutNodes, edges)
    } else {
      visualizer.createCircularLayout(layoutNodes, width / 2)
      renderStaticLayout(layoutNodes, edges)
    }

    function renderStaticLayout(nodes: NetworkNode[], edges: NetworkEdge[]) {
      const svg = d3.select(svgRef.current)
      svg.selectAll('*').remove()

      const g = svg.append('g')

      g.append('g')
        .selectAll('line')
        .data(edges)
        .join('line')
        .attr('x1', (d: any) => {
          const source = nodes.find(n => n.id === d.source)
          return source?.x || 0
        })
        .attr('y1', (d: any) => {
          const source = nodes.find(n => n.id === d.source)
          return source?.y || 0
        })
        .attr('x2', (d: any) => {
          const target = nodes.find(n => n.id === d.target)
          return target?.x || 0
        })
        .attr('y2', (d: any) => {
          const target = nodes.find(n => n.id === d.target)
          return target?.y || 0
        })
        .attr('stroke-width', (d: any) => 1 + (d.strength * 3))
        .attr('stroke', (d: any) => d.type === 'aligned' ? '#4caf50' : d.type === 'contradicted' ? '#f44336' : '#2196f3')
        .attr('opacity', 0.6)

      g.append('g')
        .selectAll('circle')
        .data(nodes)
        .join('circle')
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y)
        .attr('r', 8)
        .attr('fill', (d: any) => d.color)
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)

      g.append('g')
        .selectAll('text')
        .data(nodes)
        .join('text')
        .text((d: any) => d.name.split(' ')[0])
        .attr('x', (d: any) => d.x)
        .attr('y', (d: any) => d.y)
        .attr('font-size', '10px')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.3em')
        .attr('fill', '#333')
    }

    function drag(simulation: d3.Simulation<NetworkNode, undefined>) {
      return d3.drag()
        .on('start', (event, d: any) => {
          if (!event.active) simulation.alphaTarget(0.3).restart()
          d.fx = d.x
          d.fy = d.y
        })
        .on('drag', (event, d: any) => {
          d.fx = event.x
          d.fy = event.y
        })
        .on('end', (event, d: any) => {
          if (!event.active) simulation.alphaTarget(0)
          d.fx = null
          d.fy = null
        })
    }
  }, [nodes, edges, layout])

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <div style={{ marginBottom: '10px' }}>
        <label>
          <input
            type="radio"
            value="force"
            checked={layout === 'force'}
            onChange={() => setLayout('force')}
          />
          Force-Directed
        </label>
        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            value="hierarchical"
            checked={layout === 'hierarchical'}
            onChange={() => setLayout('hierarchical')}
          />
          Hierarchical
        </label>
        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            value="circular"
            checked={layout === 'circular'}
            onChange={() => setLayout('circular')}
          />
          Circular
        </label>
      </div>
      <svg
        ref={svgRef}
        style={{
          width: '100%',
          height: '500px',
          border: '1px solid #ddd',
          borderRadius: '8px'
        }}
      />
    </div>
  )
}
