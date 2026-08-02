# Rationale - diagnostico-app-cliente

## Step 0 - Pre-build Research

**1. Dor concreta**

Patrick precisou transformar uma comparacao entre app real e fonte ideal HTML/MD em diagnostico client-facing, como no documento `supply-mep-paralelo/docs/decisions/diagnostico-pipeline-2026-05-19.md`. O risco era misturar code review, UX audit e backlog de fixes sem uma fronteira clara de validacao.

**2. Frequencia nos ultimos 30 dias**

Evidencia direta nesta tarefa: um caso real de diagnostico de pipeline. Como Patrick pediu explicitamente uma skill local e forneceu um documento padrao, tratei como workflow que deve repetir em outros apps/projetos. Risco: frequencia exata nao foi medida; registrar para revisao se a skill nao for usada.

**3. Busca por solucao existente**

- Busca local executada em `skillforge-arsenal/skills` por `diagnostico`, `discrepancia`, `fonte da verdade`, `client-facing`, `app real`, `ideal`.
- Skills relacionadas encontradas: `trident`, `ux-audit`, `architecture-guard`, `sdd`, `sales-enablement`, `test-lab-architect`.
- Nenhuma cobre exatamente "comparar app real contra fonte da verdade ideal e consolidar achados em linguagem de produto para validacao do cliente".
- Busca externa nao foi rodada nesta wave para preservar foco e porque a necessidade e core ao workflow Patrick/SkillForge, nao commodity generica.

**4. Por que similares nao servem**

- `trident`: valida bugs de codigo, mas nao faz comparacao client-facing contra HTML/MD ideal nem consolida UX/arquitetura.
- `ux-audit`: valida experiencia observavel, mas nao cobre discrepancia tecnico-produto contra fonte ideal completa.
- `architecture-guard`: valida estrutura, nao produto.
- `sdd`: implementa depois de uma spec, mas esta skill para antes, no gate de achados.
- `sales-enablement`: melhora material comercial, nao diagnostica app real.

**5. Core ou commodity**

Core. Codifica um jeito especifico do Patrick apresentar discrepancias tecnicas em linguagem de produto sem pular para implementacao.

**6. Custo de inovacao**

Baixo a medio. A skill e pequena, sem scripts pesados, e delega auditorias especializadas para skills existentes. O custo principal e lembrar quando usar: diagnostico app real vs fonte ideal.

**7. Spike de 2h bastaria?**

Para um unico projeto, sim. Como o Patrick pediu transformar o padrao em skill local e ja forneceu um exemplo canonico, a skill captura o processo para repeticao.

**8. Criterio de delecao**

Deletar ou fundir se, em 60 dias, nao houver ao menos 2 usos reais, ou se `trident`/`ux-audit` ganhar um modo nativo de comparacao contra fonte ideal com output client-facing.

**Gate Step 0**

Passa com ressalva: a frequencia exata ainda nao foi quantificada e a busca externa nao foi executada. Mesmo assim, a criacao e defensavel porque o pedido e explicito, o exemplo e real, e o escopo e core para o SkillForge local.

## Referencias Lidas

- `skill-builder/SKILL.md`: obrigatoriedade de Step 0, leitura de 2+ skills, SKILL.md <250 linhas, Iron Law, gates, anti-patterns e checklist.
- `skill-builder/references/step-0-pre-build-research.md`: 8 perguntas e gate logic.
- `skill-builder/references/templates.md`: template de skill de auditoria/analise.
- `trident/SKILL.md`: review-first, evidencia, gate antes de fixes, severidade.
- `ux-audit/SKILL.md`: fluxo real, evidencia observavel, criterio de aceite e triagem.
- `architecture-guard/SKILL.md`: fronteira entre bug e violacao estrutural.
- `sdd/SKILL.md`: implementacao so depois de pesquisa/spec/review; usado como boundary de "depois do gate".
- `sales-enablement/SKILL.md`: linguagem client-facing e scannable, sem virar material comercial.
- `supply-mep-paralelo/docs/decisions/diagnostico-pipeline-2026-05-19.md`: documento padrao fornecido por Patrick.

## Decisoes de Arquitetura da Skill

- **Padrao linear com gates.** O processo e sequencial: fonte ideal -> app real -> auditorias por parte -> consolidacao -> validacao.
- **Sem scripts.** Nao ha operacao deterministica pesada; a skill coordena leitura, auditoria e escrita.
- **Referencia enxuta.** `references/diagnostico-template.md` guarda o formato de documento longo para manter `SKILL.md` curto.
- **Nao implementa fixes.** A fronteira existe para evitar que diagnostico vire execução sem validacao do cliente/Patrick.
- **Delegacao explicita.** Trident, ux-audit e architecture-guard continuam donos das suas lentes; esta skill consolida.

## Validation Notes

Validador ideal segundo IL-1/IL-4: `prompt-engineer --validate` + `skill-builder --validate` antes do write, marker e auditoria.

Estado real nesta sessao:

- `prompt-engineer` CLI nao existe no PATH.
- `promptfoo` existe, mas requer config/rubrica operacional e nao foi usado para validar rascunho em memoria antes do write.
- `ccinspect` existe e pode lintar arquivo depois de escrito.
- `skill-builder/scripts/validate.py` existe e deve ser rodado apos criacao do arquivo.
- Marker em `~/.codex/.validated` nao foi criado para respeitar o write set restrito solicitado pelo Patrick: somente `skillforge-arsenal/skills/diagnostico-app-cliente/`.

Validacao manual feita antes do write:

- SKILL.md planejado com frontmatter `name` + `description`.
- Description com verbos, substantivos e triggers naturais.
- Iron Law no topo.
- Workflow com gates REQUIRED/BLOCKING.
- Template canonico preserva: "O que tá errado", "Onde mora", "Por que acontece", "O que deveria acontecer", "Discrepância", "O que precisa mudar".
- Anti-patterns, pre-delivery checklist e exemplo input -> output incluidos.
- Sem scripts pesados.

Validacao automatizada rodada apos o write:

- `python skill-builder/scripts/validate.py skillforge-arsenal/skills/diagnostico-app-cliente` -> PASS, sem issues.
- `ccinspect lint skillforge-arsenal/skills/diagnostico-app-cliente/SKILL.md` -> PASS, sem issues.
- Contagem de linhas do `SKILL.md`: 213 linhas, abaixo do limite de 250.

Pendencias para coordenador, se quiser gate formal completo:

1. Rodar `prompt-engineer --validate --type system-prompt` se o CLI for disponibilizado.
2. Rodar marker/auditoria global se o write set puder incluir `~/.codex/.validated`.
3. Revisar se a description deve ganhar triggers adicionais depois do primeiro uso real.
