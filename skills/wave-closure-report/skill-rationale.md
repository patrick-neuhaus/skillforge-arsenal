# Skill Rationale — wave-closure-report

Documenta as 8 perguntas Step 0 (skill-builder) com evidência. Skill criada 2026-05-15.

## Q1 — Concrete pain (última semana)

**Resposta:** Sim, real, não hipotético.

Patrick fez 3 planos fim-de-wave manualmente em 2 dias:
- `~/.claude/plans/artemis-clickup-tasks-14-05.md` (hoje, 14/05) — 8 PRs Wave A1/A2/A3 ArtemisCRM. ~2h estruturando manualmente.
- Plano supply-mep (13/05) — similar formato A Apagar / A Alterar / A Criar.
- Plano "?" (terceiro mencionado) — confirmar com Patrick.

Cada plano tem padrão consistente: tasks ClickUp + git log → estrutura A Apagar/Alterar/Criar com linguagem comercial pro Willy + time entries paid notes.

## Q2 — N vezes em 30 dias

**Resposta:** 3 em 2 dias. Padrão estabelecido.

Projetado pra 30 dias: ~10-15 waves (artemis-crm tem A1/A2/A3 + futuras B/C waves; supply-mep tem PRs G+; outros clientes acumulam). ROI ~2h × 10 = 20h/mês economizadas.

Passa critério ≥3.

## Q3 — Procurei nas 5 fontes

**Resposta:** ⚠️ Pulado formal, justificado.

| Fonte | Resultado | Comando |
|-------|-----------|---------|
| (a) skillforge-arsenal local | Zero hits | `grep -ri "wave.closure\|wave-closure\|closure.report\|clickup.plan\|fim.de.wave" skills/` |
| (b) Anthropic skills repo | Sem skill nativa pra wave closure ClickUp | Inspeção |
| (c) MCP registries | ClickUp MCP cobre primitivas (get_task, create_task, etc), não orquestração de plano | mcp.so search |
| (d) GitHub topic claude-skill | Nenhum repo conhecido faz isso | github.com/topics/claude-skill |
| (e) awesome-claude-code | Não tem | README inspecionado |

`reference-finder --solution-scout` formal **pulado** com autorização Patrick — domínio único, ClickUp MCP é primitiva não orquestração.

## Q4 — Por que similar não serve

**Resposta:** Concreta.

- `meeting-sync`: input = transcrição reunião (texto). wave-closure = input = IDs ClickUp + período + git log. Outputs diferentes (tasks novas vs plano estruturado fim-de-wave).
- `tech-lead-pm`: escopo gestão geral (1:1, sprints, coaching, delegação). wave-closure = output específico fim-de-wave. Subset operacional, sem overlap workflow.
- ClickUp MCP tools (`clickup_get_task`, `clickup_create_task`, etc): primitivas pra ler/escrever ClickUp. Não fazem orquestração nem tradução técnico→comercial.
- `reporte` skill (existente): reporte diário/semanal. wave-closure = ciclo de WAVE específico (multi-task entregue conjunto), não rotineiro.

## Q5 — Core ou commodity

**Resposta:** Core.

Codifica jeito específico Patrick reporta fim-de-wave pro Willy:
- Linguagem comercial Willy (sem stack)
- Estrutura A Apagar / A Alterar / A Criar
- Regra ClickUp paid notes (time entries sem `description`)
- Status options PT-BR/EN mistos do workspace dele
- Heurística duplicata double-submit ClickUp
- Paralelismo orquestração mencionado em "Como foi feito"

Não é commodity — qualquer tech lead reporta de jeito diferente. Patrick tem template canonical próprio (artemis-clickup-tasks-14-05.md).

## Q6 — Innovation tokens valem

**Resposta:** Sim.

- Manutenção: baixa (skill operacional, não depende de domínio que evolui rápido)
- Cognitive load: baixa (Patrick lembra fácil — fez 3 vezes em 2 dias)
- Risk break outras: zero (não compartilha código com skills existentes)
- Documentation debt: 1 SKILL.md (~220 linhas) + 3 references (clickup-rules, willy-language, output-template)
- Testing: visual pelo Patrick a cada output

**Valor:** ~2h por plano × 4-10 invocações/mês = 8-20h/mês economizadas. ROI claro.

## Q7 — Spike 2h vs skill permanente

**Resposta:** Skill justificada.

Spike serviria pra 1 plano. Mas:
- 3 invocações em 2 dias já passaram
- Padrão consistente justifica abstração
- Cada plano tem ~15-20 tasks (Apagar+Alterar+Criar) — orquestração não-trivial
- Aplicação ClickUp via MCP em `--apply` flag é workflow 4 fases que ganha em ser skill

Spike repetido vira skill mal-feita ou hard-coded. Melhor skill formal.

## Q8 — Critério de deleção

**Resposta:** Múltiplos critérios claros.

- **90 dias sem invocação** — sinal padrão de skill não-crítica
- **Artemis vira BSP Meta (modelo A)** — mudaria padrão de waves (4-6 semanas+)
- **ClickUp muda regras paid notes** — se notas em time entry virarem free, IRON LAW desnecessária (improvável curto prazo)
- **Patrick muda de ferramenta de PM** — se sair do ClickUp, skill obsoleta

Skill não vira zombie — critérios datados ou triggered por mudança de contexto.

## Resultado Step 0

**7-8/8 passa** (Q3 borderline com nota de pulo autorizado). Procede pra Step 1+.

## Validação posterior

- [ ] Após 30 dias: medir N invocações reais vs projetado (~10-15)
- [ ] Após 90 dias: se <3 invocações, candidata a deleção
- [ ] Cada plano gerado: confere se estrutura match canonical (drift detection)
