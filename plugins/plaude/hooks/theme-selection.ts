export function plaudePalette(value: unknown): 'Graphite' | 'Porcelain' | undefined {
  if (value === 'custom:plaude:plaude-graphite') return 'Graphite'
  if (value === 'custom:plaude:plaude-porcelain') return 'Porcelain'
  return undefined
}
