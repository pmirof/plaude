import type { CommandRunInput, ConfigRow, On, RenderElement, RenderInput } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

const start = { surface: 'terminal', isInteractive: true, cwd: '/work' } as const
const welcome = {
  component: 'Welcome',
  surface: 'terminal',
  requestId: 'site:welcome',
  viewport: { columns: 100, rows: 35 },
  props: { version: '2.1.337', model: 'Claude', plan: '', cwd: '/work', agent: null, isLive: true },
} satisfies RenderInput
const native = { type: 'engine', ref: 0 } as const
const engine = { type: 'engine' } as const

function command(args = ''): CommandRunInput {
  return { command: 'plaude', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } }
}

function setup(on: On, layout?: unknown, isScreenReader = false) {
  mock.store(on, layout === undefined ? {} : { layout })
  on('session.start', (_, event) => ({ cwd: event.cwd }))
  on('session.info', () => ({ value: { transcriptPath: '', isScreenReader } }))
  on('command.register', () => ({ value: { command: 'plaude' } }))
}

function themeRow(value: string, isLocked = false): ConfigRow {
  return {
    key: 'theme',
    label: 'Theme',
    kind: 'choice',
    value,
    options: ['auto', 'dark', 'light'],
    provider: { plugin: 'engine', tier: 'core' },
    isLocked,
  }
}

test('preserves the welcome with an orange rule, with a fallback below 24 columns', async ($, on) => {
  setup(on)
  on('ui.render', (_, event) => {
    expect(event.props).toEqual(welcome.props)
    return native
  })
  await $.session.start(start)
  const tree = await $.ui.render(welcome)
  expect(tree.type).toBe('Box')
  expect(tree).toMatchObject({
    props: { paddingBottom: 1 },
    children: [engine, { type: 'Text', props: { color: 'claude' }, children: ['────────────────'] }],
  })
  expect((await $.ui.render({ ...welcome, viewport: { columns: 52, rows: 30 } })).type).toBe('Box')
  expect(await $.ui.render({ ...welcome, viewport: { columns: 20, rows: 30 } })).toMatchObject(engine)
  expect(await $.ui.render({ ...welcome, viewport: undefined })).toMatchObject(engine)
})

test('keeps the native welcome in screen reader mode', async ($, on) => {
  setup(on, undefined, true)
  on('ui.render', () => native)
  await $.session.start(start)
  expect(await $.ui.render(welcome)).toMatchObject(engine)
})

test('keeps another mod’s entire drawing and passes desktop through', async ($, on) => {
  setup(on)
  const custom: RenderElement = { type: 'Text', props: { bold: true }, children: ['Another mod’s welcome'] }
  on('ui.render', { surface: 'terminal' }, () => custom)
  on('ui.render', { surface: 'desktop' }, () => native)
  await $.session.start(start)
  expect(await $.ui.render(welcome)).toMatchObject(custom)
  expect(await $.ui.render({
    component: 'AssistantMessage', surface: 'desktop', requestId: 'answer',
    viewport: welcome.viewport, props: { text: 'Reply', isFirstOfReply: true },
  })).toMatchObject(engine)
})

test('frames native prompts and separates first reply blocks without rewriting content', async ($, on) => {
  setup(on)
  on('ui.render', (_, event) => {
    if (event.component === 'UserMessage' || event.component === 'AssistantMessage') {
      expect(event.props.text).toBe('A **bold** message')
    }
    return native
  })
  await $.session.start(start)
  const prompt = {
    component: 'UserMessage', surface: 'terminal', requestId: 'prompt', viewport: welcome.viewport,
    props: { text: 'A **bold** message', isExpanded: false, origin: { kind: 'composer' } },
  } satisfies RenderInput
  const reply = {
    component: 'AssistantMessage', surface: 'terminal', requestId: 'reply', viewport: welcome.viewport,
    props: { text: 'A **bold** message', isFirstOfReply: true },
  } satisfies RenderInput
  const promptFrame = { type: 'Box', props: { paddingY: 1, backgroundColor: 'userMessageBackground' }, children: [engine] }
  expect(await $.ui.render(prompt)).toMatchObject(promptFrame)
  expect(await $.ui.render({ ...prompt, props: { ...prompt.props, isExpanded: true } })).toMatchObject(promptFrame)
  expect(await $.ui.render({
    ...prompt, props: { ...prompt.props, origin: { kind: 'unclassified' } },
  })).toMatchObject(engine)
  expect(await $.ui.render({ ...prompt, viewport: { columns: 52, rows: 30 } })).toMatchObject(engine)
  expect(await $.ui.render(reply)).toMatchObject({ type: 'Box', props: { paddingTop: 1 }, children: [engine] })
  expect(await $.ui.render({ ...reply, props: { ...reply.props, isSummary: true } })).toMatchObject(engine)
  expect(await $.ui.render({ ...reply, props: { ...reply.props, isFirstOfReply: false } })).toMatchObject(engine)
})

test('streams open fences through and adds spacing to completed native code blocks', async ($, on) => {
  setup(on)
  const block = {
    component: 'CodeBlock', surface: 'terminal', requestId: 'code', viewport: welcome.viewport,
    props: { language: 'typescript', source: 'const warm = true', isClosed: true },
  } satisfies RenderInput
  on('ui.render', { component: 'CodeBlock' }, (_, event) => {
    expect(event.props.source).toBe(event.props.isClosed ? 'const warm = true' : '')
    return native
  })
  await $.session.start(start)
  expect(await $.ui.render({ ...block, props: { ...block.props, isClosed: false, source: '' } })).toMatchObject(engine)
  expect(await $.ui.render(block)).toMatchObject({ type: 'Box', props: { paddingBottom: 1 }, children: [engine] })
})

test('loads persisted layout, handles /clear, and resets explicitly', async ($, on) => {
  setup(on, 'compact')
  on('config.list', () => ({ value: [themeRow('custom:plaude:plaude-graphite')] }))
  on('classic.SessionStart', () => ({}))
  on('session.surfaces', () => ({ value: ['terminal'] }))
  on('ui.render', () => native)

  await $.session.start(start)
  expect(await $.ui.render(welcome)).toMatchObject(engine)
  const status = (await $.command.run(command())).text
  expect(status).toContain('Layout: compact.')
  expect(status).toContain('Palette setting: Graphite.')
  const input = command()
  const colorless = await $.command.run({ ...input, presentation: { ...input.presentation, isColorless: true } })
  expect(colorless.text).toContain('Color output is disabled in this session.')
  expect((await $.command.run(command('reset'))).text).toBe('Layout: comfortable.')
  expect((await $.ui.render(welcome)).type).toBe('Box')
  await $.classic.SessionStart({ source: 'clear' })
  expect((await $.command.run(command())).text).toContain('Layout: comfortable.')
})

test('an unfamiliar saved preference falls back to native drawing', async ($, on) => {
  setup(on, { version: 2, layout: 'new' })
  on('ui.render', () => native)
  await $.session.start(start)
  expect(await $.ui.render(welcome)).toMatchObject(engine)
})

test('off restores native Auto when the selected palette came from Plaude', async ($, on) => {
  setup(on)
  on('config.list', () => ({ value: [themeRow('custom:plaude:plaude-graphite')] }))
  on('config.set', { key: 'theme' }, (_, event) => {
    expect(event.value).toBe('auto')
    return { value: event.value }
  })
  on('ui.render', () => native)
  await $.session.start(start)
  const result = await $.command.run(command('off'))
  expect(result.text).toBe('Layout: off. Theme: native Auto.')
  expect(await $.ui.render(welcome)).toMatchObject(engine)
})

test('off preserves other themes and Auto uses the native setter only when unlocked', async ($, on) => {
  setup(on)
  let locked = true
  const values: unknown[] = []
  on('config.list', () => ({ value: [themeRow('custom:another:theme', locked)] }))
  on('config.set', { key: 'theme' }, (_, event) => {
    values.push(event.value)
    return { value: event.value }
  })
  await $.session.start(start)
  expect((await $.command.run(command('off'))).text).toBe('Layout: off.')
  expect((await $.command.run(command('auto'))).text).toContain('/theme')
  expect(values).toEqual([])
  locked = false
  expect((await $.command.run(command('auto'))).text).toBe('Theme: native Auto.')
  expect(values).toEqual(['auto'])
})
