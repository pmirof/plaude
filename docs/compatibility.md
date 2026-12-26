# Compatibility

Plaude 0.1.1 uses the Claude Code 2.1.337 terminal plugin API. The installed binary generated the declarations used to verify the API. TypeScript runs inside the existing Claude Code process. The marketplace installs the appearance package from `plugins/plaude`, which is independent of the skills at the repository root. [Mods reference](https://code.claude.com/docs/en/plugins/mods/reference) · [2.1.337 declarations](https://github.com/anthropics/claude-code/blob/v2.1.337/mods/types/claude-code.d.ts)

## What it can style

| Surface | Approach |
| --- | --- |
| Welcome | Adds a short orange rule below the live native header from 24 columns. Screen reader mode keeps the native header. Claude Code draws the mascot, its animation, and the header contents. The header props are read-only. |
| Prompts and replies | From 64 columns, extends the native user message background one row above and below typed prompts, and adds one row before first reply blocks. Summaries and messages from other sources use native spacing. |
| Composer and activity | The palettes recolor the active theme’s border, hints, and warning accents. The input field, spinner, motion, and reasoning disclosure are native. |
| Diffs, separators, and errors | Uses documented native tokens for diff lines and words, secondary text, dividers, and semantic colors. Claude Code keeps its own syntax theme and diff controls. |
| Code and Markdown | Adds space below completed top-level code fences. Open fences continue through the native stream, and Claude Code renders the code, syntax, links, and copy controls. |
| Tools and permission dialogs | Claude Code retains execution, results, approvals, and interaction. Third-party drawing slots retain their own renderers. |
| Terminal profile | The profile owns the window background and font. Select the corresponding light or dark palette in `/theme`. |

The palette files extend native presets and inherit Claude’s orange, its shimmer, and unlisted tokens. They specify indexed colors for the composer border and user message background so those accents are distinct at 256 colors. `$.theme.set` styling is for attached surfaces such as Desktop. Terminal palettes use the plugin theme files. The installed `$.config.set` rejects custom palette IDs and the `/theme` command opens a picker even when passed an ID. Auto is a native selectable value. [Terminal customization](https://code.claude.com/docs/en/terminal-config#match-the-color-theme) · [Plugin theme files](https://code.claude.com/docs/en/plugins/components#themes-and-output-styles) · [Mods UI](https://code.claude.com/docs/en/plugins/mods/interface)

## Composition and fallback

Each render hook calls `next(event)` once with the exact event it received. The result is either a native drawing reference or a tree from later middleware. Plaude adds decoration around recognized native references. Trees from other renderers pass through intact, including their interaction handles. A renderer earlier in the chain can replace a site and end the chain as usual. Plaude works in the standard user tier with no ordering dependencies. The native layout applies below the width threshold for the affected component, when the width is unknown, or when Plaude encounters an unfamiliar saved setting. Claude Code provides middleware fallback if a hook fails. [Middleware order and fallback](https://code.claude.com/docs/en/plugins/mods/events#run-alongside-other-mods)

| Mod inspected locally | Current integration |
| --- | --- |
| Enhance 0.1.0 | Draws its control in `AbovePrompt` and handles the editable prompt. |
| AutoModel 0.1.4 | Owns its selection logic and draws in `SessionMode` and its own command output. |
| UsageBar 0.1.0 | Adds usage to `PromptHint` through the original props and invalidates as measurements change. |
| Future mods | Separate draw sites compose independently. On shared sites, a custom tree takes precedence over Plaude spacing. For color themes, Claude Code selects one palette at a time. |

Glowup demonstrates mods that combine pane, status-line, and transcript changes. UI Themes draws its own message boxes and reply Markdown. ModMyClaude demonstrates official marketplace packaging and CLI tests. Plaude uses the documented composition mechanism and native palettes so the rendering and interactive controls remain with Claude Code or their owning mod. [Glowup](https://github.com/NovusEdge/glowup) · [UI Themes render hooks](https://github.com/yugal1107/ui-themes/blob/main/hooks/register.tsx) · [ModMyClaude marketplace](https://github.com/modmyclaude/claude-code-mods/blob/main/.claude-plugin/marketplace.json)

## Verification

- Validated the plugin and marketplace with `claude plugin validate --strict`. The catalog advisory about a listing icon does not affect marketplace installation.
- The automated suite covers native-reference composition, preserving another renderer, passing through other surfaces, narrow or unknown widths, native text and summary handling, open and closed code fences, persisted layout, reload after `/clear`, theme lock handling, and disabling.
- Installed from the local marketplace under an isolated `CLAUDE_CONFIG_DIR` on macOS 27.0.1 arm64. Tested startup, prompt editing and submission, streamed responses from an offline fixture, a real Bash tool call, code, diffs, and resizing from 100 to 54 to 112 columns using a PTY with `TERM=xterm-256color` and `TERM_PROGRAM=Apple_Terminal`.
- Selected both palettes from `/theme` and verified indexed colors in the CLI output. Checked native Auto restoration, layout persistence through `/clear`, direct loading with `--plugin-dir`, marketplace refresh, and uninstallation.
- Compared both 0.1.1 palettes with a native dark session in a 256-color PTY. The two palettes emitted the orange welcome rule and their distinct composer and message colors. The native session showed its standard welcome and colors.
- Loaded isolated copies of the three locally installed mods. Enhance’s control, AutoModel’s status and command output, and UsageBar’s footer were visible. Their own offline suites also passed separately (Enhance 8, AutoModel 34, UsageBar 2). The native copy picker listed both fenced blocks. Enhance generation, AutoModel’s remote classification, and subscription-specific UsageBar values require live account traffic and were outside this check.
- Compared the default user settings and plugin registry before and after the tests. The recorded checksums matched. The graphical Terminal.app window and live Anthropic service were outside the PTY check.
