import type { EngineInterface, Register } from 'claude-code'
import { hasRoom, isNativeDrawing } from './compatibility'
import { defaultLayout, readLayout } from './preferences'
import { frameNativeRow, nativeSpacing } from './renderers'
import { plaudePalette } from './theme-selection'

const layoutRef = { plugin: 'plaude', key: 'layout' } as const
const themeHelp = 'Palettes: /theme → Graphite (dark) or Porcelain (light).'
const layoutHelp = 'Layout: /plaude compact, /plaude reset, or /plaude off. Use /plaude auto for native Auto colors.'

async function loadLayout($: EngineInterface) {
  let value: unknown
  try {
    value = await $.store.get('layout')
  } catch {
    value = 'off'
  }
  await $.state.set(layoutRef, readLayout(value))
}

async function selectAuto($: EngineInterface, onlyIfPlaude: boolean): Promise<string> {
  try {
    const row = (await $.config.list()).find(row => row.key === 'theme')
    if (row && onlyIfPlaude && !plaudePalette(row.value)) return ''
    if (row && !row.isLocked && row.options?.includes('auto')) {
      const result = await $.config.set({ key: 'theme', value: 'auto' })
      if (result.value === 'auto') return 'Theme: native Auto.'
    }
  } catch {
    // Older builds and managed settings can make the theme row unavailable.
  }
  return 'Select Auto (or your previous theme) in /theme.'
}

async function paletteStatus($: EngineInterface): Promise<string> {
  try {
    const row = (await $.config.list()).find(row => row.key === 'theme')
    if (row && typeof row.value === 'string') {
      return `Palette setting: ${plaudePalette(row.value) ?? row.value}.`
    }
  } catch {
    // The theme picker stays available when the config row cannot be listed.
  }
  return 'Check the active palette in /theme.'
}

export const register: Register = on => {
  on('session.start', async ($, event, next) => {
    if (event.surface !== 'terminal') return next(event)

    await $.command.register({
      name: 'plaude',
      description: 'Configure the appearance of Claude Code',
      argumentHint: '[compact | reset | off | auto]',
      isTerminalOnly: true,
    })
    await loadLayout($)
    return next(event)
  }).catch((_, event, next) => next(event))

  on('classic.SessionStart', async ($, event, next) => {
    if ((event.source === 'clear' || event.source === 'resume' || event.source === 'fork')
      && (await $.session.surfaces()).includes('terminal')) {
      await loadLayout($)
    }
    return next(event)
  }).catch((_, event, next) => next(event))

  on('command.run', { command: 'plaude' }, async ($, event, next) => {
    if (event.origin.kind !== 'composer') return next(event)
    const { value } = await $.state.get(layoutRef)
    if (value === undefined) return next(event)

    const action = event.args.trim()
    if (!action) {
      const status = [`Layout: ${value}.`, await paletteStatus($)]
      if (event.presentation.isColorless) status.push('Color output is disabled in this session.')
      return { text: [...status, themeHelp, layoutHelp].join('\n') }
    }
    if (action === 'auto') return { text: await selectAuto($, false) }

    if (action !== 'reset' && action !== 'compact' && action !== 'off') {
      return { text: [themeHelp, layoutHelp].join('\n') }
    }
    const layout = action === 'reset' ? defaultLayout : action
    try {
      await $.store.set('layout', layout)
      await $.state.set(layoutRef, layout)
    } catch {
      return { text: 'Could not apply the layout. Run /plaude again or restart Claude Code.' }
    }
    const theme = layout === 'off' ? await selectAuto($, true) : ''
    return { text: [`Layout: ${layout}.`, theme].filter(Boolean).join(' ') }
  }).catch((_, event, next) => next(event))

  on('ui.render', { component: ['Welcome', 'UserMessage', 'AssistantMessage', 'CodeBlock'], surface: 'terminal' },
    async ($, event, next) => {
      const drawing = await next(event)
      if (!isNativeDrawing(drawing) || !hasRoom(event)) return drawing

      const props = nativeSpacing(event)
      if (!props) return drawing
      const { value } = await $.state.get(layoutRef)
      if (value !== 'comfortable') return drawing

      if (event.component === 'Welcome' && (await $.session.info()).isScreenReader) return drawing
      return frameNativeRow($.ui.resolve(event), event.component, props, drawing)
    })
}
