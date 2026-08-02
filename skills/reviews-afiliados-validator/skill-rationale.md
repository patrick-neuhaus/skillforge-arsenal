# Rationale: reviews-afiliados-validator

## Step 0: Pre-build Research

1. Dor concreta: o app Reviews Afiliados coleta produto, ofertas, fontes, midias e telemetria, mas ainda precisa de um julgamento editorial padronizado antes de transformar a ficha em review afiliado.
2. Frequencia: a dor aparece sempre que um produto/lote e enriquecido e precisa virar pauta publicavel; nao e caso unico.
3. Busca por solucao existente:
   - Local: `rg -n "reviews-afiliados|afiliad|ficha|fontes_editoriais|telemetria|ofertas" skillforge-arsenal/skills`.
   - Resultado local: `copy` cobre escrita de review afiliado, nao validacao da ficha exportada; `seo` cobre monetizacao/arquitetura, nao gate editorial por produto.
   - App read-only: `rg -n "fontes_editoriais|cse_budget|official_source_found|daily_cse_usage|warnings|pendencias|telemetria" reviews-afiliados`.
   - Resultado app: confirmou campos de telemetria plana e fluxo de warnings/pendencias.
   - Web: buscas em Anthropic skills/GitHub topics/MCP/awesome lists encontraram validadores genericos de skill e skills de compliance/affiliate marketing, mas nao uma skill alinhada ao schema do app Reviews Afiliados.
4. Por que similares nao servem:
   - `copy` escreve material afiliado; usar `copy` para gate editorial misturaria coleta, julgamento e escrita.
   - Skills externas de affiliate/compliance sao genericas; nao entendem `official_source_found`, `editorial_depth`, orcamento CSE, warnings e pendencias do app.
5. Core ou commodity: core. Codifica o boundary operacional do Patrick: app coleta; skill julga; copy escreve depois.
6. Custo de inovacao: baixo. Uma skill pequena, sem scripts, sem referencias extras e com contrato fixo.
7. Spike vs skill: prompt avulso resolveria uma ficha, mas o contrato de saida e os gates precisam repetir em lotes e fresh sessions.
8. Criterio de delecao: deletar se o app incorporar um validador editorial nativo com o mesmo contrato de output ou se a skill nao for usada por 60 dias apos o fluxo Reviews Afiliados estabilizar.

Gate Step 0: passou. Nenhum criterio falhou de forma bloqueante.

## Skills de referencia lidas

- `skills/skill-builder/SKILL.md`: workflow Step 0, estrutura, line limit, validation.
- `skills/trident/SKILL.md`: padrao de auditoria estruturada, gates, output contract e anti-patterns.
- `skills/security-audit/SKILL.md`: padrao scanner/verifier/julgamento com evidencia, severidade e bloqueio antes de acoes.

## Decisoes de design

- Skill de analise/auditoria, nao skill de escrita.
- Sem scripts: a tarefa e julgamento editorial, nao transformacao deterministica.
- Sem `references/`: o SKILL.md fica abaixo de 250 linhas e o dominio e estreito.
- Status limitado a `aprovado|parcial|reprovado` para manter compatibilidade com o fluxo informado.
- Output fixo para ser facil de colar em ClickUp, prompt factory ou proximo agente.

## Riscos conhecidos

- A skill nao valida URLs ao vivo; ela julga a ficha recebida.
- `editorial_depth` depende de semantica produzida pelo app; se o app mudar escala, a skill deve ser atualizada.
- Compliance afiliado detalhado fica fora de escopo; esta skill apenas sinaliza risco e pede escalonamento quando necessario.
