# Plaude

A presentation mod for Claude Code in macOS Terminal. Graphite and Porcelain give the native interface a muted dark or light palette with an orange composer border, shaded user messages, and quieter diff backgrounds. A short orange rule separates the welcome from the transcript. Claude Code draws its own name, mascot, animations, composer, Markdown, diffs, and controls.

Requires Claude Code **2.1.337** or later. This release was verified on 2.1.337. It runs through the official plugin loader and has no separate runtime or plugin dependencies.

## Try a local checkout

```sh
cd ~/Developer/plaude
claude --plugin-dir ./plugins/plaude
```

Look for the short orange rule under the welcome. Run `/plaude` to check the layout and palette setting. Open `/theme` and choose **Graphite** for a dark Terminal profile or **Porcelain** for a light profile. Claude Code saves the palette selection.

`--plugin-dir` loads Plaude for that launch. If you start Claude Code normally before installing Plaude, the saved palette can still point to a palette the session cannot load. To end a preview, first run `/plaude off` or restore your previous palette in `/theme`, then exit the session.

## Install from a local checkout

Back up any existing Claude Code settings and plugin registry before installing into your everyday profile.

```sh
(
  set -eu
  cd ~/Developer/plaude
  claude_profile_dir="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
  backup="$(mktemp -d "${TMPDIR:-/tmp}/plaude-config.XXXXXXXX")"
  for file in settings.json plugins/installed_plugins.json plugins/known_marketplaces.json; do
    if [ -f "$claude_profile_dir/$file" ]; then
      cp -p "$claude_profile_dir/$file" "$backup/${file##*/}"
    fi
  done
  printf 'Configuration backup saved to %s\n' "$backup"
  claude plugin marketplace add "$PWD"
  claude plugin install plaude@plaude
)
```

Restart Claude Code and select a palette through `/theme`.

## Install from GitHub

Once the marketplace files are available in the repository’s default branch, run this inside Claude Code.

```text
/plugin install plaude --marketplace pmirof/plaude
```

The shell equivalent is:

```sh
claude plugin marketplace add pmirof/plaude
claude plugin install plaude@plaude
```

Use one marketplace source at a time. Both paths register the same marketplace name, `plaude`.

## Configure

| Command | Result |
| --- | --- |
| `/plaude` | Shows the active layout, palette setting, and available commands. |
| `/plaude compact` | Uses native spacing and keeps your palette. |
| `/plaude reset` | Restores the default spacing and keeps your palette. |
| `/plaude off` | Disables Plaude spacing and switches to native Auto if a Plaude palette is active. It preserves any other palette. |
| `/plaude auto` | Selects Claude Code’s native Auto palette and keeps the existing layout. |

Layout is saved in the plugin’s store. Palette selection is saved by Claude Code. The native picker is the supported way to select Graphite and Porcelain. Native Auto follows the terminal’s detected appearance and uses Claude Code’s built-in colors.

## Update or uninstall

To update, refresh the marketplace and the plugin, then restart Claude Code. For a local checkout, update its files first.

```sh
claude plugin marketplace update plaude
claude plugin update plaude@plaude
```

An in-place local installation reads the checkout directly. Start a new session or run `/reload-plugins` after updating those files.

To remove Plaude, select your preferred native or third-party palette through `/theme` and then run:

```sh
claude plugin uninstall plaude@plaude
claude plugin marketplace remove plaude
```

Restart Claude Code. Skip the marketplace removal if you still use anything else from it.

## Development

```sh
claude plugin validate --strict .
claude plugin validate --strict ./plugins/plaude
claude plugin test ./plugins/plaude
```

The plugin loads TypeScript directly. An interactive `--plugin-dir` launch generates the installed build’s declarations under `.claude-plugin/types/` in the plugin folder. Tests use Claude Code’s own mod test runner.

See [compatibility and verification](docs/compatibility.md), the [original Spanish skills guide](docs/skills.es.md), and the [MIT license](LICENSE).
