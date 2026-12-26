# plaude

Mi forma de trabajar con Claude y Claude Code, en un solo sitio: reglas, skills, lo que instalo de terceros y lo que recomiendo en permisos. El nombre viene de Carlos, un compañero, que me empezó a llamar así por tener siempre Claude abierto.

## Qué hay

| Dónde | Qué es |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Reglas globales: idioma, forma de trabajar, proyectos web, código y diseño |
| [skills/](skills/) | Skills propias |
| [EXTERNAS.md](EXTERNAS.md) | Skills y plugins de terceros, con su estado |
| [docs/permisos.md](docs/permisos.md) | Permisos recomendados (no se aplican solos) |
| [plugins/plaude](plugins/plaude) | Tema visual para Claude Code ([guía](docs/plugin-plaude.md)) |
| [instalar-mac.sh](instalar-mac.sh), [instalar-windows.ps1](instalar-windows.ps1) | Enlazan reglas y skills |

## Skills

Regla: una necesidad, una skill.

| Para qué | Skill | Origen |
|---|---|---|
| Preguntar antes de planificar | [`grill-me`](skills/grill-me/SKILL.md) | propia |
| No complicar las cosas | `karpathy-guidelines` | externa |
| Diseñar, revisar y pulir interfaces | `impeccable` | externa |
| Animaciones y detalles | `emil-design-eng` | externa |
| Buscar referencias visuales | [`no-ai-look`](skills/no-ai-look/SKILL.md) | propia |
| Web al día y compatibilidad | `modern-web-guidance` | plugin |
| Limpiar código de IA | [`deslop-safe`](skills/deslop-safe/SKILL.md) | propia |
| Seguridad PHP y WordPress | [`wordpress-hardening`](skills/wordpress-hardening/SKILL.md) | propia |
| Pruebas de WordPress | [`wordpress-testing`](skills/wordpress-testing/SKILL.md) | propia |
| Desarrollo WordPress | `wp-*` | externas (se usan en el trabajo y el blog) |
| Probar en navegador | `webapp-testing` | externa |
| Escaneos de seguridad | `static-analysis` | plugin |
| Antes de subir web o servidor | [`preflight-check`](skills/preflight-check/SKILL.md) | propia |
| Antes de publicar en App Store o Google Play | [`app-release-check`](skills/app-release-check/SKILL.md) | propia |
| Textos en catalán y castellano | [`copywriter-ca-es`](skills/copywriter-ca-es/SKILL.md) | propia |

## Conectores

Se activan en la cuenta de Claude, no desde este repo.

- Correo (Gmail y un conector propio de buzones) y calendario.
- Figma.
- Claude Docs.
- Un conector propio de memoria compartida.
- Generación de imagen y vídeo.
- Xcode, solo en el proyecto iOS que lo usa.

## Tareas programadas

No hay ninguna local. El briefing diario (lunes a viernes) está por definir como rutina en la nube: solo creará el briefing; crear eventos y demás será otra tarea.

## Instalar en un Mac

```bash
git clone https://github.com/pmirof/plaude.git
cd plaude
bash instalar-mac.sh
```

Enlaza cada skill propia en `~/.claude/skills/` e importa `CLAUDE.md` en el global. Lo que ya existiera se guarda en `~/.claude/backups/`. Como son enlaces, lo que hay en la carpeta es lo que Claude usa: cambiar de rama cambia las reglas activas.

Después:
- Skills y plugins externos: [EXTERNAS.md](EXTERNAS.md).
- Permisos: [docs/permisos.md](docs/permisos.md).
- Tema visual, si lo quieres: [docs/plugin-plaude.md](docs/plugin-plaude.md).

En Windows, `.\instalar-windows.ps1`. En la app de Claude, sube cada carpeta de `skills/` en ZIP desde el apartado de skills, y vuelve a subirla cuando cambie.

## Créditos y licencia

[MIT](LICENSE). Las skills externas tienen la licencia de sus autores. `grill-me` parte de una idea de [Matt Pocock](https://github.com/mattpocock/skills).
