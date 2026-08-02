---
topic: descomplica-quiz-rationale
importance: 78
maturity: validated
created: 2026-05-17
---

# Skill Rationale: descomplica-quiz

## Step 0 Pre-build Research

1. Concrete pain: Patrick vai responder diversos questionarios do curso Descomplica e o processo manual exige abrir Chrome autenticado, ler alternativas, resolver logica/Java, confirmar e avancar. O terceiro questionario ja exigiu correcao operacional real do MCP Chrome.
2. Frequencia: padrao esperado recorrente ao longo do curso; ja ocorreu em pelo menos tres questionarios segundo Patrick.
3. Busca feita:
   - Local skills: `course-capture` cobre captura de curso, mas explicitamente evita iniciar/responder quiz sem autorizacao. Nenhuma skill local cobre responder questionario Descomplica.
   - Web/MCP ecosystem: existem skills genericas de browser automation e MCP Chrome, mas nenhuma codifica o fluxo Descomplica + `claimTab` + resolucao Java/logica + confirmacao segura.
4. Similar existente nao serve: `course-capture` e browser automation generico nao incluem resolucao de alternativas, controle de avaliacao, criterio de parar em erro, nem o bug operacional `openTabs()` vs `claimTab`.
5. Core ou commodity: core para o workflow do Patrick, porque combina plataforma especifica, estado autenticado e preferencia operacional.
6. Custo de inovacao: baixo/moderado. Skill pequena, 1 referencia, sem script, deletion criterion definido.
7. Spike vs skill: nao basta prompt avulso porque o erro operacional do MCP tende a repetir entre sessoes.
8. Deletion criterion: remover se o curso acabar e a skill ficar 60 dias sem uso, ou se Browser Use passar a expor controle de aba existente sem `claimTab` manual.

Resultado: passa Step 0 com cautela etica. A skill deve ter gate de envio para evitar uso indevido em prova/certificacao proibida.
