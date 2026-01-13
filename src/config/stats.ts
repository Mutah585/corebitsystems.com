// src/config/stats.ts
import type { StatConfig, StatsMode } from '@/types/stats'

export const STATS_CONFIG: Record<StatsMode, StatConfig[]> = {
  capability: [
    { id: 'approach', value: '100%' },
    { id: 'architecture', value: 'Always' },
    { id: 'regions', value: 'EU / Global' },
    { id: 'response', value: '< 24h' },
  ],

  results: [
    { id: 'projects', value: '12+' },
    { id: 'clients', value: '100%' },
    { id: 'years', value: '3+' },
    { id: 'countries', value: '6+' },
  ],
}
