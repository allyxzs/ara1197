<p align="center"><img src="assets/demo.gif" alt="ARA 1197 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1197 logo" width="120"></p>

# ARA 1197 — Diario de Primeros Auxilios

**diario local de incidentes: gravedad, resolución y seguimiento.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1197/actions/workflows/ci.yml/badge.svg)

> ⚠️ ADVERTENCIA FUERTE: Esta herramienta NO sustituye a los servicios de emergencia ni la atención médica. En una emergencia, llame de inmediato al servicio de emergencia local y siga la orientación profesional.

## Qué hace

ARA 1197: diario local de incidentes: gravedad, resolución y seguimiento. Solo biblioteca estándar, cero dependencias. Interfaz trilingüe EN (predeterminado) / PT / ES con selector y preferencia guardada.

## Interfaz

![ARA 1197](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

```bash
./bin/ara1197 demo
./bin/ara1197 analyze exemplo/diario.json
./bin/ara1197 grafico assets/grafico.svg
./bin/ara1197 serve   # http://127.0.0.1:11970
make check
```

## Demo determinista

Fictional fixed data, reference date 2026-12-17, fully offline. Run `./bin/ara1197 demo`.

## Entrada de ejemplo

See [`exemplo/diario.json`](exemplo/diario.json).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1197","porta":11970}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | main analysis (JSON body like the example) |

## Pruebas

```bash
make test
make check
```

## Privacidad

127.0.0.1:11970 only, offline, no telemetry, no CDN, no cloud. Language preference in `localStorage`.

## Límites honestos

ADVERTENCIA FUERTE: Esta herramienta NO sustituye a los servicios de emergencia ni la atención médica. En una emergencia, llame de inmediato al servicio de emergencia local y siga la orientación profesional. Guidance here is general organization/education only, may be incomplete or outdated, and must be checked against current official first-aid training. Never delay calling emergency services to use this tool.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
