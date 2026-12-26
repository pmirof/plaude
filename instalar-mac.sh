#!/usr/bin/env bash
# Enlaza las skills y el CLAUDE.md de este repositorio con Claude Code (macOS / Linux).
# Uso: en la carpeta del repo ejecuta:  bash instalar-mac.sh
# No instala plugins ni skills externas (ver EXTERNAS.md) ni toca permisos.
set -euo pipefail

REPO="$(cd "$(dirname "$0")" && pwd)"
CLAUDE_DIR="$HOME/.claude"
SKILLS_DIR="$CLAUDE_DIR/skills"
# Las copias van fuera de skills/: dentro, Claude las cargaría como duplicadas.
BACKUP_DIR="$CLAUDE_DIR/backups/plaude-$(date +%Y%m%d%H%M%S)"

mkdir -p "$SKILLS_DIR"

# 1. Skills: un enlace por skill (así conviven con las que instales desde fuera)
for d in "$REPO"/skills/*/; do
  src="${d%/}"
  name="$(basename "$src")"
  dest="$SKILLS_DIR/$name"
  if [ -L "$dest" ] && [ "$dest" -ef "$src" ]; then
    echo "OK skill (ya enlazada): $name"
    continue
  fi
  if [ -L "$dest" ]; then
    rm "$dest"
  elif [ -e "$dest" ]; then
    mkdir -p "$BACKUP_DIR"
    mv "$dest" "$BACKUP_DIR/"
    echo "  Copia de seguridad en $BACKUP_DIR: $name"
  fi
  ln -s "$src" "$dest"
  echo "OK skill: $name"
done

# 2. CLAUDE.md global: importa el del repo
GLOBAL_MD="$CLAUDE_DIR/CLAUDE.md"
IMPORT_LINE="@$REPO/CLAUDE.md"

# Compara por archivo, no por texto: el repo puede abrirse por un enlace o por su ruta real.
already_imported() {
  local line path
  while IFS= read -r line || [ -n "$line" ]; do
    case "$line" in
      @*)
        path="${line#@}"
        case "$path" in "~/"*) path="$HOME/${path#??}" ;; esac
        if [ "$path" -ef "$REPO/CLAUDE.md" ]; then return 0; fi ;;
    esac
  done < "$GLOBAL_MD"
  return 1
}

if [ -f "$GLOBAL_MD" ]; then
  if already_imported; then
    echo "OK CLAUDE.md global: ya estaba enlazado"
  else
    mkdir -p "$BACKUP_DIR"
    cp -p "$GLOBAL_MD" "$BACKUP_DIR/CLAUDE.md"
    printf '\n%s\n' "$IMPORT_LINE" >> "$GLOBAL_MD"
    echo "OK CLAUDE.md global: import añadido (copia en $BACKUP_DIR)"
  fi
else
  echo "$IMPORT_LINE" > "$GLOBAL_MD"
  echo "OK CLAUDE.md global creado"
fi

echo
echo "Listo. Abre Claude Code y ejecuta /memory para comprobar que carga el CLAUDE.md."
