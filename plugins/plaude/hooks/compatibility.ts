import type { RenderElement, RenderInput } from 'claude-code'
import { spacing } from './tokens'

export function hasRoom(event: RenderInput): boolean {
  const columns = event.viewport?.columns
  const minimum = event.component === 'Welcome' ? spacing.welcomeColumns : spacing.minColumns
  return typeof columns === 'number' && columns >= minimum
}

export function isNativeDrawing(tree: RenderElement | undefined): boolean {
  // The host may pass ref 0 for an unchanged native drawing.
  return tree?.type === 'engine' && Number.isSafeInteger(tree.ref) && tree.ref >= 0
}
