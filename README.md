# GPS-2026 — Práctica de Integración Continua

Repositorio de práctica para aprender e implementar **Integración Continua (CI)** con GitHub Actions.

## ¿Qué hay implementado?

| Herramienta | Propósito |
|---|---|
| **GitHub Actions** | Ejecuta la pipeline de CI automáticamente |
| **Jest** | Tests unitarios |
| **ESLint** | Verificación de estilo de código |

## Pipeline de CI

Cada vez que alguien hace `git push` o abre un Pull Request, GitHub ejecuta automáticamente:

1. 🔍 **Lint** — Verifica que el código siga las reglas de estilo
2. 🧪 **Tests** — Ejecuta todos los tests en Node 18, 20 y 22
3. ✅ **Estado** — Informa si todo pasó correctamente

## Cómo correr localmente

```bash
npm install
npm test       # Ejecuta los tests
npm run lint   # Verifica el estilo de código
```

## Estructura del proyecto

```
GPS-2026/
├── .github/
│   └── workflows/
│       └── ci.yml        ← Pipeline de CI
├── src/
│   ├── utils.js          ← Código de ejemplo
│   └── utils.test.js     ← Tests unitarios
├── .eslintrc.json        ← Reglas de ESLint
├── package.json
└── README.md
```
