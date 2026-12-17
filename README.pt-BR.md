<p align="center"><img src="assets/demo.gif" alt="ARA 1197 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1197 logo" width="120"></p>

# ARA 1197 — Diário de Primeiros Socorros

**diário local de ocorrências: gravidade, resolução e acompanhamento.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1197/actions/workflows/ci.yml/badge.svg)

> ⚠️ RESSALVA FORTE: Esta ferramenta NÃO substitui serviço de emergência nem atendimento médico. Em emergência, ligue imediatamente para o serviço de emergência local e siga orientação profissional.

## O que faz

ARA 1197: diário local de ocorrências: gravidade, resolução e acompanhamento. Só biblioteca padrão, zero dependências. Interface trilíngue EN (padrão) / PT / ES com seletor e preferência salva.

## Interface

![ARA 1197](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

```bash
./bin/ara1197 demo
./bin/ara1197 analyze exemplo/diario.json
./bin/ara1197 grafico assets/grafico.svg
./bin/ara1197 serve   # http://127.0.0.1:11970
make check
```

## Demo determinística

Fictional fixed data, reference date 2026-12-17, fully offline. Run `./bin/ara1197 demo`.

## Entrada de exemplo

See [`exemplo/diario.json`](exemplo/diario.json).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1197","porta":11970}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | main analysis (JSON body like the example) |

## Testes

```bash
make test
make check
```

## Privacidade

127.0.0.1:11970 only, offline, no telemetry, no CDN, no cloud. Language preference in `localStorage`.

## Limites honestos

RESSALVA FORTE: Esta ferramenta NÃO substitui serviço de emergência nem atendimento médico. Em emergência, ligue imediatamente para o serviço de emergência local e siga orientação profissional. Guidance here is general organization/education only, may be incomplete or outdated, and must be checked against current official first-aid training. Never delay calling emergency services to use this tool.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
