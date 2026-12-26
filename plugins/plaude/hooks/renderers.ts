import type { BoxProps, ElementTable, RenderElement, RenderInput } from 'claude-code'
import { spacing, welcomeRule } from './tokens'

export function nativeSpacing(event: RenderInput): BoxProps | undefined {
  switch (event.component) {
    case 'Welcome':
      return event.props.isLive === true ? { paddingBottom: spacing.section } : undefined
    case 'UserMessage':
      return event.props.origin?.kind === 'composer' && !event.props.task && !event.props.from
        ? { paddingY: spacing.section, backgroundColor: 'userMessageBackground' }
        : undefined
    case 'AssistantMessage':
      return event.props.isFirstOfReply === true && !event.props.isSummary
        ? { paddingTop: spacing.section }
        : undefined
    case 'CodeBlock':
      // Returning a tree for an open fence would hold the live stream.
      return event.props.isClosed === true ? { paddingBottom: spacing.section } : undefined
    default:
      return undefined
  }
}

export function frameNativeRow(
  { Box, Text }: ElementTable<'terminal'>,
  component: RenderInput['component'],
  props: BoxProps,
  drawing: RenderElement,
): RenderElement {
  const children = component === 'Welcome'
    ? [drawing, Text({ color: welcomeRule.color, children: [welcomeRule.text] })]
    : [drawing]

  return Box({ ...props, flexDirection: 'column', children })
}
