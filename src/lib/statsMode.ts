// src/lib/statsMode.ts
import type { StatsMode } from '@/types/stats'

export function resolveStatsMode(): StatsMode {
  // 🔒 пока жёстко
  return 'capability'

  // 🔓 позже:
  // return hasPublishedProjects ? 'results' : 'capability'
}