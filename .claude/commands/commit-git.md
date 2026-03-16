# commit-git.md

## Objetivo
Comandos para sincronizar con `development`, fusionarla según el flujo y luego `git add` y `git commit`.

---

### 1) Flujo: actualizar `development` y fusionar `development` en la rama actual (recomendado para incorporar cambios remotos)
Bash:
```bash
# desde la rama de trabajo
`git fetch origin
git checkout development
git pull origin development        # actualiza development con cambios remotos
git checkout -             # vuelve a la rama de trabajo anterior
git merge --no-ff development     # fusiona development en la rama actual (resolver conflictos si aparecen)
git add $ARGUMENT          # e.g. $ARGUMENT="." o "ruta/archivo"
git commit -m "aqui un resumen de los cambios realizados en espanol por favor"
```

PowerShell:
```powershell
git fetch origin
git checkout development
git pull origin development
git checkout -
git merge --no-ff development
git add $env:ARGUMENT
git commit -m "aqui un resumen de los cambios realizados"
```

Notas:
- Si hay conflictos, resolverlos, luego `git add` los archivos resueltos y `git commit`.
- Reemplaza `$ARGUMENT` por el path o patrón que quieras añadir (p.e. `.`).

---

### 2) Flujo alternativo: fusionar la rama actual en `development` (preparar release)
Bash:
```bash
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
git fetch origin
git checkout development
git pull origin development
git merge --no-ff "$CURRENT_BRANCH"   # fusiona la rama actual en development
git add $ARGUMENT
git commit -m "aqui un resumen de los cambios realizados"
# opcional: git push origin development
```

---

Adaptar según tu política (rebase vs merge, push automático, protección de development). 
