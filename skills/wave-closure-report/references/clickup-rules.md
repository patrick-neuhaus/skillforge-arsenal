# ClickUp Rules — wave-closure-report

Conhecimento operacional ClickUp descoberto em sessão pai 14-15/05/2026 aplicando plano `artemis-clickup-tasks-14-05.md`. Workspace Patrick.

## IDs estruturais workspace Patrick

| Recurso | ID | Notas |
|---------|-----|-------|
| Workspace | `9017152887` | Studio Artemis |
| Space Desenvolvimento | `90174691251` | Onde vivem todos clientes dev |
| Folder Artemis | `90177428248` | Clientes internos Artemis |
| List Comercial Artemis | `901709906235` | Tasks Kommo/Meta/integrações vivem aqui |
| User Patrick | `89323079` | email `patrick.studioartemis@gmail.com` |

### Outras lists do folder Artemis

| List | ID |
|------|-----|
| Comercial | `901709906235` |
| Marketing | `901711947051` |
| SEO | `901707211029` |
| Operação | `901712872740` |
| MktOps | `901713605599` |
| Infraestrutura e Monitoramento | `901713759482` |

### Outros folders no space Desenvolvimento

| Cliente | Folder ID |
|---------|-----------|
| Athié \| Wohnrath (AWControl, SupplyMep) | `90177428228` |
| Barry Callebaut | `90177885542` |
| Do Telematics | `90177428277` |
| Dr. Bryan | `90177428416` |
| GaláxIA | `90177428258` |
| Gascat | `90177428401` |
| Jorge | `90177430374` |
| JRG Corp | `90177428292` |
| Marine Telematics | `90177428342` |
| PropSpeed | `90177428354` |
| Plus IoT | `90177428366` |

Resolver via `--project-name "Artemis"` + lookup hierarchy, OU passar `--list-id` direto.

## Status options (case-sensitive — gotcha crítico)

Não há endpoint formal pra listar status options. Descobertos via tentativa em sessão pai:

| Status | Funciona | Falha |
|--------|----------|-------|
| `"a fazer"` | ✅ (PT, default em tasks novas) | — |
| `"revisão"` | ✅ (PT, COM acento agudo no `ã`) | `"revisao"` (sem acento), `"review"` (EN) |
| `"complete"` | ✅ (EN) | `"concluida"`, `"concluído"` (PT) |
| outros | provável existem (`"em progresso"`, etc) | tentar primeiro, se falha pergunta Patrick |

**Workflow Step 2 descoberta:**
1. `clickup_get_workspace_hierarchy` — NÃO retorna status options (limitação)
2. Fallback: `clickup_get_task` numa task qualquer da list alvo → ler `status.status` string + cores
3. Falha graciosa: se status alvo não match nenhum conhecido, REPORTA opções descobertas + PERGUNTA Patrick

## MCP tools confirmadas funcionais

| Tool | Parâmetros principais | Notas |
|------|----------------------|-------|
| `clickup_get_task` | `task_id`, `detail_level="detailed"` | Retorna criador, assignees, status, datas, list, folder, space |
| `clickup_get_workspace_hierarchy` | `max_depth=2`, `space_ids` filter opcional | NÃO retorna status options |
| `clickup_get_task_comments` | `task_id` | Histórico chat (markdown) |
| `clickup_get_task_time_entries` | `task_id` | Pra idempotência `--resume` |
| `clickup_update_task` | `task_id`, `markdown_description`, `status`, `time_estimate` (minutos) | Alterar task |
| `clickup_create_task_comment` | `task_id`, `comment_text` | Markdown suportado |
| `clickup_add_time_entry` | `task_id`, `start` (`"YYYY-MM-DD HH:MM"`), `end_time` idem, **SEM `description`** | Lança N entries gratis. Description = PAID — IRON LAW |
| `clickup_create_task` | `list_id`, `name`, `markdown_description`, `parent` opcional, `status` opcional, `time_estimate` minutos | Subtask via `parent` |
| `clickup_attach_task_file` | `task_id`, `file_url` OU `file_data` (base64) + `file_name` | URL preferido pra arquivos > 30KB |

## Workflow APPLY — 4 fases

Descoberto aplicando plano artemis 14/05 (28 MCP calls em ~5min com paralelismo).

### Fase 0 — Discovery (sequencial)

1. `clickup_get_workspace_hierarchy` (max_depth=2, space_ids filter) → mapeia list_id do projeto alvo
2. `clickup_get_task` numa task existente → descobre status options reais
3. Se status alvo não match: REPORTA opções + PERGUNTA Patrick

### Fase 1 — A Apagar (paralelo cross-task)

Por task duplicata:
- `clickup_update_task` status=`"complete"` (EN, NÃO PT)
- `clickup_create_task_comment` motivo duplicata + ref task canonical

Total: 2 calls × N duplicatas. Paralelo.

### Fase 2 — A Alterar (paralelo cross-task, paralelo intra-task)

Por task alterada:
- `clickup_update_task` (status novo + markdown_description nova) — 1 call
- `clickup_create_task_comment` (chat comment com tempo gasto/diff inline em markdown) — 1 call
- `clickup_add_time_entry` (start + end_time, **SEM description**) — N calls (1 por entry)

Total: 2 + N calls por task. Tudo paralelo (intra-task ClickUp aceita).

### Fase 3 — A Criar (paralelo cross-task)

Por task nova:
- `clickup_create_task` (list_id, name, markdown_description, parent opcional, status opcional, time_estimate em minutos)
- Subtask: passa `parent` com ID task pai (hierarquia automatic, herda list_id)

Total: 1 call × N tasks novas. Paralelo.

### Fase 4 — Anexos (sequencial por task com anexo)

**Arquivo > 30KB** (base64 inline trunca em ~30000 chars de Bash output):
1. `gh gist create <file> --public --desc "<descricao>"` — cria gist público
2. `gh api gists/<id> --jq '.files."<filename>".raw_url'` — pega raw URL
   - ⚠️ **Windows Git Bash:** SEM leading slash (`gh api gists/<id>`, NÃO `gh api /gists/<id>`)
3. `clickup_attach_task_file` (file_url=`<raw_url>`)

**Arquivo < 30KB:**
- `base64 -w 0 <file>` inline
- `clickup_attach_task_file` (file_data + file_name)

### Verificação pós-aplicação

- Re-fetch tasks afetadas via `clickup_get_task` (detail_level=`"summary"`) em paralelo
- Confere: status mudou? comment_count subiu? time_spent != 0? attachments listados?
- Falha: report inline pra user (task ID + operação + erro específico)

## Edge cases conhecidos

1. **Status não existe:** ClickUp retorna `{"error":"Failed to update task: Status does not exist"}`. Skill captura, lista status options descobertos via Fase 0, pede Patrick escolher.
2. **gh api Windows leading slash:** quebra com `invalid API endpoint: "C:/Program Files/..."`. Bash interpreta `/gists/<id>` como path filesystem. **Sempre `gh api gists/<id>` (sem leading slash).**
3. **Anexo URL precisa ser pública:** ClickUp baixa o arquivo da URL. Gists públicos OK. Gists privados NÃO funcionam sem `auth_header` param.
4. **Time entry duplicate prevention:** ClickUp aceita N time entries idênticos sem deduplicar. Skill gera timestamps distintos.
5. **Parent task ID em create_task:** task fica subtask em hierarquia. Inherits `list_id` do parent automatic. Se passar `list_id` + `parent` diferente, parent ganha precedência.
6. **Markdown em comments/descriptions:** suporta básico (bold, italic, headers, lists, code, links). `markdown_description` em update_task tambem.

## Idempotência (relevante em `--resume`)

Skill idempotente — re-aplicar mesmo plano não cria duplicatas:

| Operação | Check antes |
|----------|-------------|
| Update status | `get_task` → se já em status alvo, skip |
| Comment chat | dedup por hash conteúdo (skill mantém registro local em `~/.claude/plans/{projeto}-{data}.applied.json`) |
| Time entry | `get_task_time_entries` → se entry com mesmo start+end existe, skip |
| Task nova | `clickup_search` por nome exato + list_id → se existe, skip |
| Anexo | `get_task` (attachments field) → se nome já existe, skip |

## Rollback

Aplicação falhou no meio:
- Skill NÃO faz rollback automático (operações mistas, complexo, risco corrupção)
- Reporta exatamente onde parou + operações aplicadas com sucesso
- User decide manual OR re-roda com `--resume` (skip operações idempotentes já feitas)

Estado persistido em `~/.claude/plans/{projeto}-clickup-tasks-{data}.applied.json` com timestamps + status por operação.

## Volume típico

Plano médio (5-10 tasks afetadas):
- ~25-30 MCP calls totais
- ~5min com paralelismo cross-task
- ~15min sequencial (sem paralelismo)

Plano grande (15-20 tasks, como artemis 14/05):
- ~28 calls (1 Apagar + 4 Alterar com 6 time entries + 11 Criar + 1 anexo)
- ~5-7min com paralelismo
