import type { PluginState } from 'claude-code'

type Layout = PluginState['plaude']['layout']

export const defaultLayout: Layout = 'comfortable'

export function readLayout(value: unknown): Layout {
  if (value === undefined || value === defaultLayout) return defaultLayout
  return value === 'compact' ? value : 'off'
}
