# Civic Network Intelligence Platform

Sophisticated civic network analysis system for San Antonio & Austin. Real-time voting bloc detection, influence metrics, contradiction scoring, and multi-layout visualization.

## Features

**🗳️ Voting Bloc Detection**
- Automatic clustering based on voting agreement
- Bloc stability tracking over time
- Ideology-based grouping

**⭐ Influence & Centrality Metrics**
- Eigenvector centrality scoring
- Betweenness analysis
- Clustering coefficient calculation
- Influence score synthesis

**⚠️ Contradiction Detection**
- Statement vs. action analysis
- Voting consistency scoring
- Pattern identification

**📊 Visualizations**
- Force-directed layout (default)
- Hierarchical layout (tree view)
- Circular layout (radial)
- Multi-axis agreement heatmaps
- Voting pattern time series

**🔍 Advanced Analytics**
- Real-time agreement matrix
- Bloc predictive modeling
- Voting bias detection
- Cross-city comparison

**📥 Data Management**
- JSON import/export
- CSV parsing
- API integrations (ready for San Antonio & Austin city council APIs)
- Data validation & conflict resolution

## Tech Stack

- **Frontend**: Next.js + React + TypeScript
- **Visualization**: D3.js v7+ (force, hierarchy, circular layouts)
- **Backend**: Cloudflare Workers (serverless)
- **Database**: Cloudflare D1 (SQLite)
- **Analytics**: Custom graph algorithms (centrality, clustering, bloc detection)
- **Deployment**: Cloudflare Pages

## Deployment to Cloudflare Pages

### Step 1: Clone & Install
```bash
git clone https://github.com/adrianna-addicks/civic-network-platform.git
cd civic-network-platform
npm install
```

### Step 2: Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial: civic network intelligence platform"
git remote add origin https://github.com/adrianna-addicks/civic-network-platform.git
git branch -M main
git push -u origin main
```

### Step 3: Connect to Cloudflare Pages
1. Log into **Cloudflare Dashboard**
2. Go to **Pages** → **Create a project** → **Connect to Git**
3. Select `adrianna-addicks/civic-network-platform`
4. Build settings:
   - Framework: **Next.js**
   - Build command: `npm run build`
   - Build output directory: `.next/static`
5. Deploy

### Step 4: Optional - Add Cloudflare Workers Backend
```bash
npx wrangler pages functions build
wrangler pages deploy
```

## Local Development

```bash
npm run dev
# Open http://localhost:3000
```

## Architecture

```
src/
├── pages/          # Next.js pages & API routes
├── components/     # React components
│   ├── NetworkVisualization.tsx    # D3 network with multi-layout
│   ├── AnalyticsDashboard.tsx      # Blocs, metrics, heatmaps
│   ├── TimelineControl.tsx         # Date range filtering
│   ├── AdvancedFilters.tsx         # Voting, ideology, bloc filters
│   └── DataPanel.tsx               # Import/export
├── lib/
│   ├── analytics.ts                # CivicAnalytics engine
│   │   ├── detectVotingBlocs()     # Clustering algorithm
│   │   ├── calculateAgreement()    # Pairwise agreement
│   │   ├── calculateCentrality()   # Network centrality
│   │   ├── calculateInfluence()    # Composite influence
│   │   └── generateMetrics()       # All metrics
│   └── d3-visualization.ts         # Layout algorithms
└── types/                          # TypeScript interfaces
```

## Analytics Algorithms

### Voting Bloc Detection
- Builds agreement matrix (pairwise voting agreement %)
- Thresholds members at 70% agreement
- Outputs bloc membership and agreement rates

### Influence Scoring (0-1)
```
influence = 0.4 × centrality 
          + 0.35 × consistency 
          + 0.25 × bloc_influence
```

### Contradiction Scoring (0-1)
- Variance of voting positions (yes/no/abstain)
- Normalized by vote count
- Inverse consistency = contradiction

### Agreement Matrix
- N×N matrix where N = number of officials
- Entry = % of shared votes where they agreed
- Computed pairwise for all officials

## Data Models

```typescript
Official {
  id: string
  name: string
  city: 'sa' | 'atx'
  district: string
  ideology: 'progressive' | 'conservative' | 'moderate'
  role: 'council' | 'mayor'
}

Vote {
  id: string
  officialId: string
  issueId: string
  position: 'yes' | 'no' | 'abstain'
  date: string
}

Issue {
  id: string
  title: string
  city: 'sa' | 'atx'
  date: string
  category: 'budget' | 'resolution' | 'policy' | 'development'
}

VotingBloc {
  id: string
  name: string
  members: string[]
  agreementRate: number
  ideology: string
  size: number
}
```

## Future Enhancements

- [ ] Live API integrations (San Antonio & Austin city council data)
- [ ] Real-time vote tracking
- [ ] Natural language processing for statement analysis
- [ ] Predictive bloc formation modeling
- [ ] Temporal network evolution
- [ ] Cross-city influence flow
- [ ] Mobile app (React Native)
- [ ] GraphQL API layer
- [ ] Advanced access controls

## License

Proprietary - Civic Network Intelligence Platform

---

**Built for**: San Antonio & Austin civic power analysis
**Deployed on**: Cloudflare Pages + Workers + D1
**Live at**: civic-network-platform.pages.dev
