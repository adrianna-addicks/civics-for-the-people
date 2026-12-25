# Civics for the People

Civic Network Intelligence Platform - An interactive platform for visualizing voting patterns, tracking power dynamics, and uncovering contradictions in civic leadership across San Antonio and Austin.

## Features

- **Network Visualization**: D3.js-powered interactive network graphs with three layout options (force-directed, hierarchical, circular)
- **Voting Bloc Detection**: Automatic identification of voting blocs based on agreement thresholds
- **Influence Scoring**: Calculate official influence based on centrality, consistency, and bloc impact
- **Contradiction Detection**: Track inconsistencies between stated positions and actual votes
- **Analytics Dashboard**: Real-time metrics, heatmaps, and comparative analysis
- **Multi-City Support**: Integrated San Antonio and Austin council data
- **Advanced Filtering**: Search, filter by ideology, city, and voting bloc
- **Data Import/Export**: JSON export for external analysis

## Deployment

Deployed to Vercel:
- **URL**: https://civics-for-the-people.vercel.app
- **Auto-builds**: On every GitHub push to main branch

## Local Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Architecture

- **Frontend**: Next.js, React, TypeScript
- **Visualization**: D3.js v7
- **Analytics**: CivicAnalytics engine with voting bloc detection, centrality scoring, influence metrics
- **Data**: Static JSON with San Antonio and Austin voting records

## Data

Pre-loaded with:
- San Antonio: 8 council members, 3 voting issues
- Austin: 7 council members, 2 voting issues
- Real voting data from 2026 budget and policy votes

## License

MIT
