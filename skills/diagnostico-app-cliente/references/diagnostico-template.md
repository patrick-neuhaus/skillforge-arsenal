# Template Canonico - Diagnostico App Cliente

Use este arquivo quando o diagnostico tiver mais de 3 problemas ou precisar virar documento para Patrick/cliente.

## Estrutura Recomendada

```markdown
# Diagnostico: [app/fluxo] vs [fonte da verdade]

**Data:** [data absoluta]
**Fonte da verdade:** [arquivo/link]
**App real observado:** [URL/run/screenshots/logs/codigo]
**Escopo:** [o que entrou]
**Fora de escopo:** [o que nao foi auditado]
**Status:** Achados aguardando validacao humana. Nenhum fix implementado.

## 1. Por que este diagnostico existe

[Explique o gap em linguagem de produto: tempo, custo, UX, risco, confianca, entrega.]

## 2. Como deveria funcionar

[Resumo do fluxo ideal segundo a fonte da verdade.]

## 3. Como funciona hoje

[Resumo do comportamento real observado.]

## 4. Problemas encontrados

### Problema N - [titulo]

**O que tá errado:** [linguagem normal]

**Onde mora:** [tela, arquivo, tabela, prompt, job, run, componente ou "a confirmar"]

**Por que acontece:** [causa confirmada ou hipotese marcada]

**O que deveria acontecer:** [comportamento ideal + referencia]

**Discrepância:** [medida do gap]

**O que precisa mudar:** [direcao por camada: codigo, prompt, banco, UI, processo]

## 5. O que esta funcionando bem

- [Acerto 1]
- [Acerto 2]
- [Acerto 3]

## 6. Resumo das discrepancias

| Aspecto | Fonte ideal | App real | Diferenca | Severidade |
|---|---|---|---|---|
| [item] | [ideal] | [real] | [gap] | [P0-P3] |

## 7. Escopo de mudancas por camada

### Codigo
- [mudanca]

### Banco/dados
- [mudanca]

### UI/UX
- [mudanca]

### Prompts/IA
- [mudanca]

### Operacao/config
- [mudanca]

## 8. Ordem sugerida

| # | Mudanca | Camada | Esforco | Impacto | Depende de |
|---|---|---|---|---|---|
| 1 | [mudanca] | [camada] | [tempo] | [impacto] | [dependencia] |

## 9. Gate de validacao

Antes de virar backlog de implementacao, Patrick/cliente precisa validar:

- [ ] A fonte da verdade usada ainda e correta.
- [ ] Os achados refletem o comportamento real.
- [ ] As severidades fazem sentido para o negocio.
- [ ] A ordem sugerida e aceitavel.
```

## Regras de Escrita

- Cada problema deve ter os seis campos canonicos.
- Se nao existe evidencia, nao entra como problema; entra como "hipotese a confirmar".
- Se a diferenca for configuracao intencional, classifique como decisao operacional.
- Se o publico for cliente nao tecnico, deixe arquivos e tabelas como referencia curta no fim do paragrafo.
- Se o publico for equipe dev, mantenha local tecnico mais explicito, mas preserve linguagem de produto.

