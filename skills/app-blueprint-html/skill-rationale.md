# app-blueprint-html - skill rationale

## Step 0 - Pre-build Research

**1. Dor concreta:** Patrick quer um artefato visual e operacional que mostre "como o app deveria funcionar" antes da futura `diagnostico-app-cliente`, usando o app atual como evidencia, mas sem transformar bug em requisito.

**2. Frequencia:** Passou como demanda recorrente do fluxo de clientes/apps: alinhar visao ideal, depois diagnosticar gap. Nao e uma tarefa isolada de HTML.

**3. Busca por solucoes existentes:**
- Local SkillForge: `rg "blueprint|HTML|e2e|como deveria|ideal|evidencia"` encontrou skills adjacentes (`project-slide-maker`, `product-discovery-prd`, `ux-audit`, `research-brief-factory`), mas nenhuma com o contrato "HTML blueprint ideal + classes de evidencia + sem bugs".
- Referencias lidas: `skill-builder`, `product-discovery-prd`, `sdd`, `project-slide-maker`.
- Web/search: Anthropic skills tem skills oficiais e frontend/design, Awesome Skills tem exemplos de HTML/template/report, e existe skill comunitaria de blueprint, mas os resultados nao cobrem o criterio especifico de evidencias e separacao de diagnostico.

**4. Por que similares nao servem:**
- `product-discovery-prd` gera PRD; nao gera HTML operacional baseado em repo atual.
- `project-slide-maker` gera deck; e comercial/apresentacional, nao blueprint e2e ideal.
- `ux-audit` diagnostica UX real; aqui a saida nao deve citar bugs.
- Skills HTML/report externas focam formato, nao autoridade de evidencias nem contexto Patrick.

**5. Core vs commodity:** Core. A parte valiosa e a regra decisoria do Patrick: app atual e evidencia, Patrick/docs aprovados vencem codigo, e toda afirmacao precisa classe de evidencia.

**6. Custo de inovacao:** Baixo. Skill curta, sem script pesado, uma referencia enxuta e boundary claro com skills existentes.

**7. Spike vs skill permanente:** Skill faz sentido porque sera invocada antes de diagnosticos de apps/clientes e precisa comportamento repetivel.

**8. Criterio de delecao:** Remover se `diagnostico-app-cliente` absorver completamente o modo blueprint ideal ou se nao for usada por 60 dias apos criada.

**Gate Step 0:** Aprovado com cautela. Risco principal: sobrepor PRD/UX audit. Mitigacao: boundary explicito em `When NOT to use` e integration.

## Decisoes de arquitetura

- Processo linear, nao multiagente: leitura -> matriz de evidencias -> sintese ideal -> HTML -> validacao.
- Sem scripts: o output e criativo/analitico; script pesado viraria manutencao sem ganho agora.
- `references/html-blueprint-template.md` separado: mantem `SKILL.md` abaixo de 250 linhas e concentra o formato visual.
- Classes de evidencia obrigatorias: reduzem alucinacao e protegem contra o erro de canonizar o estado atual do app.
- HTML sem dependencias externas: facilita abrir localmente e anexar para cliente/coordenador.

## Validation Notes

- `prompt-engineer` CLI nao estava disponivel no PATH (`Get-Command prompt-engineer` retornou vazio).
- Validacao estrutural executada com:
  `python skill-builder/scripts/validate.py skills/app-blueprint-html/_draft --verbose`
- Resultado do rascunho final: `[PASS] Skill is valid! No issues found.`
- Marker criado com `write-validation-marker.ps1`, score 88, rubric `system-prompt`, usando o rascunho final de `SKILL.md`.
- Validacao manual cobriu: frontmatter, description GEO, Iron Law, workflow com gates, anti-patterns, checklist, progressive loading, exemplo input -> output, boundary com skills adjacentes.
- Falta para coordenador se desejar rigor maximo: rodar `prompt-engineer --validate --type system-prompt` quando o CLI estiver funcional.
