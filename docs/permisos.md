# Permisos recomendados

**Es una recomendación: no está aplicada y el instalador no la toca.**

## Criterio
- Permitir sin preguntar solo lo que lee y no cambia nada.
- Preguntar siempre antes de borrar, publicar, desplegar, enviar mensajes o entrar en un servidor.
- Las reglas se escriben con la orden concreta, nunca con un comodín que abra todo un programa.

## Plantilla (`.claude/settings.json` de un proyecto)

```json
{
  "permissions": {
    "allow": [
      "Bash(git status:*)",
      "Bash(git diff:*)",
      "Bash(git log:*)"
    ],
    "ask": [
      "Bash(git push:*)",
      "Bash(ssh:*)",
      "Bash(scp:*)",
      "Bash(rsync:*)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

## Qué revisar de vez en cuando
- Reglas `allow` con comodines amplios, sobre todo de acceso remoto (`ssh`), que valen para cualquier servidor.
- Herramientas de conectores preaprobadas que borran o envían (correo, calendario).
- Reglas antiguas de una sola vez que se quedaron guardadas.

Con `/permissions` se ven las reglas activas.
