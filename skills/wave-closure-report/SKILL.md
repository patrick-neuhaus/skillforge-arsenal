---
name: wave-closure-report
description: "Gera plano fim-de-wave (wave closure report) a partir de tasks ClickUp + git log do período. Estrutura output em A Apagar / A Alterar / A Criar, com descrição didática (linguagem comercial pro Willy, não técnica), comentários pro chat ClickUp e time entries (apenas início→fim, regra paid notes). Detecta duplicatas (janela 5min + nome similar), traduz jargão técnico, lista tasks decorrentes (subtasks operacionais + features futuras). Flag --apply aplica no ClickUp via MCP em 4 fases paralelas. Use quando: 'monta plano fim-de-wave', 'fecha a wave', 'reporte da wave', 'organiza as tasks que mexi', 'gera plano pro Willy', 'wave closure', 'plano ClickUp da semana', 'closure report'. Triggers EN: wave closure report, end of sprint report. NÃO use pra: extrair tasks de transcrição (use meeting-sync), gestão geral de equipe (use tech-lead-pm), tasks avulsas (use clickup MCP direto)."
argument-hint: "--ids <list> --repo <path> --since YYYY-MM-DD --until YYYY-MM-DD --map <wave:taskid,...> [--estimate <taskid:Xh,...>] [--attach <taskid:path,...>] [--list-id <id>] [--apply] [--resume]"
allowed-tools: Read, Write, Edit, Bash, Grep, Glob, mcp__*clickup*
---

# wave-closure-report

Gera plano fim-de-wave estruturado (A Apagar / A Alterar / A Criar) cruzando tasks ClickUp + git log + mapping wave→task. Output: arquivo markdown didático pro Willy. Flag `--apply` aplica direto no ClickUp via MCP em 4 fases.

## IRON LAW

**NUNCA passar parâmetro `description` em `clickup_add_time_entry`.** Notas dentro de time entry são feature PAGA no plano ClickUp atual. Lança quantos time entries quiser por task com apenas `start` + `end_time` — gratuito. Skill rejeita proposta com notas. Patrick valida arquivo markdown antes de `--apply`. Aplicação ClickUp é irreversível.

## Options

| Flag | Required | Descrição |
|------|----------|-----------|
| `--ids <list>` | ✅ | IDs ClickUp separados por vírgula |
| `--repo <path>` | ✅ | Path do repo pra git log |
| `--since YYYY-MM-DD` | ✅ | Data início do período |
| `--until YYYY-MM-DD` | ✅ | Data fim do período |
| `--map <wave:taskid,...>` | ✅ pra pre-existentes | Mapeia wave name → task ID |
| `--list-id <id>` | optional | List ID pra tasks novas (resolve via hierarchy se ausente) |
| `--estimate <taskid:Xh,...>` | optional | Estimativa por task pra calcular diff |
| `--attach <taskid:path,...>` | optional | Anexar arquivo via gh gist + raw_url |
| `--apply` | optional | Aplica no ClickUp via MCP (sem flag = só gera arquivo) |
| `--resume` | optional | Resume aplicação interrompida (pula operações idempotentes já feitas) |

## Workflow

```
Wave Closure Progress:

- [ ] Step 1: Acquire ⚠️ REQUIRED
  - [ ] 1.1 Validar inputs (ids, repo, datas, map)
  - [ ] 1.2 Resolver list_id (--list-id direto OU clickup_get_workspace_hierarchy)
- [ ] Step 2: Fetch tasks ⚠️ REQUIRED
  - [ ] 2.1 clickup_get_task (detail_level=detailed) paralelo pra cada ID
  - [ ] 2.2 clickup_get_task_comments + clickup_get_task_time_entries por task
  - [ ] 2.3 Discover status options reais (de 1 task existente — hierarchy não retorna)
- [ ] Step 3: Git log analysis ⚠️ REQUIRED
  - [ ] 3.1 git log --since --until --pretty
  - [ ] 3.2 Agrupar commits por wave (regex "Wave [A-Z][0-9]")
  - [ ] 3.3 Detectar paralelismo (overlap timestamps + git worktree refs)
- [ ] Step 4: Map waves → tasks
  - [ ] 4.1 Aplicar --map fornecido
  - [ ] 4.2 Fallback timestamp ±2h pra tasks sem map
  - [ ] 4.3 Se ambíguo: pergunta Patrick
- [ ] Step 5: Detect duplicatas
  - [ ] 5.1 Levenshtein >70% + janela 5min + mesmo criador
  - [ ] ⛔ GATE: confronto vocal antes de classificar duplicata
- [ ] Step 6: Classify
  - [ ] 6.1 Apagar = duplicatas
  - [ ] 6.2 Alterar = tasks com map OU trabalho identificado
  - [ ] 6.3 Criar = subtasks operacionais + TODOs/FIXMEs + decisões
- [ ] Step 7: Generate descriptions (Willy language) ⚠️ REQUIRED
  - [ ] 7.1 Load references/willy-language.md
  - [ ] 7.2 Pattern: o que era / o que ficou pronto / qualidade / pendências
- [ ] Step 8: Calculate time entries
  - [ ] 8.1 Agrupar commits por gap <30min = 1 entry contínuo
  - [ ] 8.2 Formato hh:mm → hh:mm (zero notas — IRON LAW)
  - [ ] 8.3 Diff vs --estimate se fornecido
- [ ] Step 9: Generate markdown ⚠️ REQUIRED ⛔ BLOCKING
  - [ ] 9.1 Load references/output-template.md
  - [ ] 9.2 Path: ~/.claude/plans/{projeto}-clickup-tasks-{data}.md
  - [ ] ⛔ GATE: Patrick valida arquivo antes de --apply
- [ ] Step 10: Apply ClickUp (se --apply) ⛔ BLOCKING
  - [ ] 10.1 Fase 0 Discovery (sequencial)
  - [ ] 10.2 Fase 1 Apagar (paralelo cross-task)
  - [ ] 10.3 Fase 2 Alterar (paralelo cross-task)
  - [ ] 10.4 Fase 3 Criar (paralelo cross-task)
  - [ ] 10.5 Fase 4 Anexos (sequencial — gist + raw_url + attach)
  - [ ] 10.6 Verificação pós-aplicação (re-fetch summary paralelo)
```

## Step 1: Acquire

Validar:
- `--ids`: não-vazio, alphanumeric
- `--repo`: existe + tem `.git/`
- `--since`/`--until`: ISO date, `since < until`
- `--map`: formato `"WaveName:taskid,WaveName:taskid"`

Resolver `list_id` se ausente: `clickup_get_workspace_hierarchy` (max_depth=2, space_ids=[90174691251]) → match folder/list por `--project-name`. Detalhes em `references/clickup-rules.md` (IDs Patrick conhecidos).

## Step 2: Fetch tasks ClickUp

Pra cada ID em paralelo:
1. `clickup_get_task` com `detail_level="detailed"` — criador, assignees, status, datas
2. `clickup_get_task_comments` — histórico chat
3. `clickup_get_task_time_entries` — entries existentes (pra idempotência em `--resume`)

**Discover status options** (hierarchy NÃO retorna): pega `status.status` string da primeira task. Status alvos esperados (PT-BR/EN mistos): `"a fazer"`, `"revisão"` (acento), `"complete"` (EN). Detalhes em `references/clickup-rules.md`.

Se status alvo não existe: REPORTA opções conhecidas e PERGUNTA Patrick. Não assume.

## Step 3: Git log analysis

```bash
git -C <repo> log --since=<since> --until=<until> --pretty=format:"%h %cd %s" --date=format:"%H:%M"
```

Regex agrupamento: `Wave\s+([A-Z][0-9]+(\.[0-9]+)?[a-z]*)` — captura "Wave A2.0.1", "Wave A3", "Wave G", etc.

Detectar paralelismo:
- Overlap timestamps (commit X wave A 21:00, commit Y wave B 21:05 = paralelo)
- Refs a `git worktree` no commit message ou body

## Step 4: Map waves → tasks

Aplica `--map "Wave A2 Kommo:86e1d4k7w,Wave A3:86e1d4kcb"`.

Pra tasks SEM map: fallback timestamp — task com `date_created` ±2h do primeiro commit da wave.

Se 2+ tasks candidatas: pergunta Patrick qual correta.

## Step 5: Detect duplicatas

Heurística simultânea:
- Levenshtein distance entre nomes > 70%
- Janela criação < 5min
- Mesmo `creator.id`

= suspeita double-submit.

⛔ **GATE:** confronto vocal antes de marcar duplicata. Exemplo:
> "Tasks 86e1b585c + 86e1b5883 criadas 1min de diff pelo Willy, 92% similar. Confirma duplicata?"

## Step 6: Classify

- **A Apagar:** duplicatas confirmadas. Status: `"complete"` (EN funciona, PT "concluida" falha — ver clickup-rules.md). Comentário explica + referencia task canonical.
- **A Alterar:** tasks com mapping OU trabalho via timestamp. Status muda. Descrição reescreve. Comentário chat com entrega.
- **A Criar:** novas decorrentes:
  - Subtasks operacionais (treinamento, setup, config cliente)
  - Features futuras de TODOs/FIXMEs (`grep -rE "TODO|FIXME"` no diff do período)
  - Follow-ups trident (comentários "trident" no log + diff)
  - Decisões estratégicas documentadas

## Step 7: Generate descriptions (Willy language)

Load `references/willy-language.md`.

Pattern por task A Alterar:
1. **O que era:** contexto curto original
2. **O que ficou pronto:** funcionalidades entregues (sem stack)
3. **Qualidade:** testes + auditorias (trident = "3 robôs revisores cruzados")
4. **Pendências operacionais:** config cliente, treinamento

Tom: direto, fatos, sem jargão. Stack only inevitável (ex: "AES-GCM" pode ficar "criptografia forte").

## Step 8: Calculate time entries

1. Filtrar commits da wave (Step 4 mapping)
2. Ordenar timestamp ascendente
3. Agrupar gap < 30min = 1 entry contínuo
4. Entry = primeiro commit → último commit do grupo
5. **NUNCA campo `description` no entry** — IRON LAW

Se `--estimate "taskid:Xh"`: calcula `diff = sum(entries) - estimate`. Inclui em "Tempo gasto total" + "Diff estimado vs gasto" no markdown.

## Step 9: Generate markdown ⛔ BLOCKING

Load `references/output-template.md` (cola integral do plano canonical `artemis-clickup-tasks-14-05.md`).

Estrutura obrigatória (mesma ordem):
1. **Sobre este arquivo** — contexto + decisões estratégicas + nota Willy
2. **A APAGAR (N tasks)** — uma por uma com todos campos
3. **A ALTERAR (N tasks)** — com tempo gasto total + diff
4. **A CRIAR (N tasks)** — agrupadas por categoria (Operacionais / Features / Estratégico)
5. **Sobre como o trabalho foi feito** — magnitude + funcionalidades + orquestração paralela (APENAS plano, NÃO replicar em task chat)
6. **Próximos passos imediatos**

Path: `~/.claude/plans/{projeto}-clickup-tasks-{data}.md` (data: YYYY-MM-DD).

⛔ **GATE:** Patrick valida arquivo antes de `--apply`.

## Step 10: Apply ClickUp ⛔ BLOCKING

Só com `--apply`. **Detalhes operacionais em `references/clickup-rules.md`** (Fases 0-4, edge cases, idempotência, gh gist anexo). Resumo:

- **Fase 0 (sequencial):** descobre status options reais via `clickup_get_task` (hierarchy não retorna)
- **Fases 1-3 (paralelo cross-task):** update/create + comment + time entries SEM `description`
- **Fase 4 (sequencial):** anexos via gh gist + raw_url (>30KB) ou base64 (<30KB)
- **Verificação pós:** re-fetch summary paralelo, confere status/comment/time_spent/attachments
- **Idempotência `--resume`:** skip ops já aplicadas (status alvo, time entry duplicate, task com mesmo nome, anexo)

## Anti-patterns

1. Parâmetro `description` em `add_time_entry` = PAGO. IRON LAW.
2. Status PT "concluida"/"concluído" = falha ClickUp. Usar "complete" (EN).
3. Linguagem técnica no plano = Willy não entende.
4. Estrutura diferente do canonical = inconsistência entre planos.
5. `--apply` sem Patrick validar arquivo = mudança irreversível silenciosa.
6. Wall clock total como tempo gasto = inflado por pausas. Sempre soma de entries.
7. Replicar "Sobre como o trabalho foi feito" em chat de task = ruído pro Willy.
8. Criar subtask sem `parent` = quebra hierarquia ClickUp.
9. Mapping wave→task automático sem confirmar = atribui trabalho à task errada.
10. `gh api /gists/<id>` com leading slash no Windows = falha "invalid endpoint".

## Pre-Delivery Checklist

- [ ] Arquivo markdown em `~/.claude/plans/{projeto}-clickup-tasks-{data}.md`
- [ ] Estrutura idêntica canonical (6 seções na ordem)
- [ ] Cada task tem todos campos (nome, ID, criador, responsável, status antigo/novo, descrição, comentário, time entries se aplicar, total + diff em Alterar)
- [ ] Zero jargão técnico não traduzido
- [ ] Time entries sempre só start→end (zero notas) — IRON LAW
- [ ] Duplicatas confirmadas vocal antes
- [ ] Tasks A Criar agrupadas por categoria
- [ ] Wall clock + paralelismo só em "Como foi feito"
- [ ] Patrick validou arquivo antes de `--apply`
- [ ] Status options testados contra workspace antes de `--apply`

## Quando NÃO usar / Integration

- Transcrição reunião → **meeting-sync** (chain: meeting-sync extrai tasks → executa → wave-closure-report fecha)
- Gestão geral equipe (1:1, sprints, coaching) → **tech-lead-pm** (chain: após plano, delegar A Criar com framework)
- Willy pede esclarecimento sobre plano → **comunicacao-clientes** (formatar resposta no tom)
- Task avulsa (não fim-de-wave) → MCP ClickUp direto
- Reporte diário/semanal sem wave completa → **reporte** skill
- Discovery produto → **product-discovery-prd**
- Implementar feature → **sdd**

## Roteiro de perguntas (quando context missing)

1. Quais IDs ClickUp? (espera lista vírgula-separada)
2. Qual repo + período (`--since YYYY-MM-DD --until YYYY-MM-DD`)?
3. Mapping wave→task pra pre-existentes? Sem mapping = fallback timestamp (perguntar quando ambíguo)
4. Aplicar no ClickUp via `--apply` ou só gerar arquivo markdown?
5. Anexos pra incluir? (gh gist workaround pra >30KB)
