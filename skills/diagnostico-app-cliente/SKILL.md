---
name: diagnostico-app-cliente
description: "Gera diagnostico client-facing de discrepancias e bugs comparando app real contra uma fonte da verdade ideal em HTML/MD. Use quando Patrick pedir: diagnostico do app, comparar app atual com HTML ideal, encontrar discrepancias, mapear bugs para cliente, validar app contra fonte da verdade, relatorio de problemas, estado atual vs ideal, produto vs implementacao, auditoria client-facing, consolidar achados para Patrick validar. Aciona Trident para bug/codigo, ux-audit para fluxo/experiencia, architecture-guard para arquitetura. Nao implementa fixes; para em gate de validacao dos achados."
---

# Diagnostico App Cliente

**Iron Law:** Nunca transforme discrepancia em fix sem evidência dupla: fonte da verdade ideal + comportamento real observado. Esta skill diagnostica e consolida; nao implementa.

## Papel

Gerar um diagnostico em linguagem de produto para Patrick ou cliente entender onde o app real diverge da fonte ideal. A saida deve ser validavel por humano, com referencias tecnicas curtas apenas quando ajudam a localizar o problema.

## Entradas Necessarias

- **Fonte da verdade ideal:** HTML, MD, PRD, spec ou documento aprovado que define o comportamento correto.
- **App real:** URL local/prod, screenshots, videos, logs, banco, codigo ou descricao verificavel do comportamento atual.
- **Escopo:** fluxo, tela, pipeline, modulo ou intervalo de funcionalidades.
- **Publico:** Patrick interno, cliente tecnico, cliente nao tecnico ou equipe dev.

Se faltar fonte da verdade ou acesso ao app real, pergunte antes de auditar. Sem os dois lados, o resultado vira opiniao.

## Workflow

```
Diagnostico App Cliente Progress:

- [ ] Fase 1: Preflight e escopo ⚠️ REQUIRED
  - [ ] 1.1 Confirmar fonte da verdade ideal
  - [ ] 1.2 Confirmar app real e forma de observacao
  - [ ] 1.3 Delimitar o que entra e o que fica fora
  - [ ] ⛔ GATE: Sem fonte ideal + evidencia real, pare
- [ ] Fase 2: Mapear o ideal ⚠️ REQUIRED
  - [ ] 2.1 Extrair comportamentos esperados, estados, regras e metricas
  - [ ] 2.2 Separar decisao operacional de bug real
  - [ ] 2.3 Criar checklist de verificacao por fluxo/camada
- [ ] Fase 3: Observar o real ⚠️ REQUIRED
  - [ ] 3.1 Percorrer app, logs, banco ou codigo conforme escopo
  - [ ] 3.2 Registrar evidencia observavel para cada divergencia
  - [ ] 3.3 Marcar incertezas como hipotese, nao fato
- [ ] Fase 4: Acionar auditorias por partes
  - [ ] 4.1 Bug funcional/codigo: usar `trident`
  - [ ] 4.2 Fluxo, friccao ou experiencia: usar `ux-audit`
  - [ ] 4.3 Violacao estrutural/camadas: usar `architecture-guard`
  - [ ] 4.4 Se 2+ skills precisarem rodar juntas, passar por `maestro`
- [ ] Fase 5: Consolidar em linguagem de produto ⚠️ REQUIRED
  - [ ] 5.1 Deduplicar achados por causa raiz
  - [ ] 5.2 Escrever cada problema no template canonico
  - [ ] 5.3 Separar "o que esta funcionando" de "o que diverge"
- [ ] Fase 6: Gate de validacao ⛔ BLOCKING
  - [ ] 6.1 Apresentar achados para Patrick/cliente validar
  - [ ] 6.2 Pedir confirmacao de prioridade, escopo e verdade ideal
  - [ ] 6.3 Nao implementar fixes nesta skill
```

## Fase 1: Preflight

Pergunte, no maximo duas de cada vez:

1. Qual arquivo/link e a fonte da verdade ideal?
2. Qual app real devo comparar contra ela?
3. O diagnostico e para Patrick decidir, para cliente aprovar, ou para dev implementar depois?
4. O foco e bug funcional, UX, arquitetura, performance percebida, dados/banco ou tudo isso?

Se a fonte ideal contradiz o app mas parece desatualizada, marque como **decisao pendente**, nao como bug.

## Roteiro de Perguntas

Use este roteiro quando o contexto vier incompleto. Nao aplique tudo de uma vez; escolha as 1-2 perguntas que desbloqueiam a proxima fase.

**Fonte ideal:**
- Qual arquivo/link define o comportamento correto?
- Essa fonte ainda esta aprovada ou pode estar desatualizada?

**App real:**
- Onde observo o comportamento atual: URL, screenshots, logs, banco, codigo ou run?
- Qual usuario/fluxo devo simular?

**Entrega:**
- O diagnostico vai para Patrick decidir, cliente aprovar ou dev transformar em backlog?
- Quer linguagem executiva, tecnica ou mista?

## Fase 2: Mapa da Fonte Ideal

Leia a fonte e extraia:

- Fluxos esperados: passos, estados, entradas, saidas e mensagens.
- Regras de negocio: calculos, limites, permissões, gatilhos, ordem de execucao.
- Metricas esperadas: tempo, custo, volume, concorrencia, quantidade de chamadas, sucesso/erro.
- Experiencia esperada: feedback, progresso, labels, visibilidade, recuperacao.
- Arquitetura esperada: fonte de dados, camadas, persistencia, prompts, filas, jobs.

Crie uma tabela mental: **Ideal diz X / App faz Y / Evidencia / Tipo de problema**.

## Fase 3: Observacao do App Real

Use a forma de observacao disponivel:

- Browser ou screenshots para fluxo e experiencia.
- Logs, banco e telemetria para estado real e custo.
- Codigo para causa tecnica provavel.
- Historico de runs para tempos, quantidades e falhas.

Regra de evidencia: um achado so entra no relatorio se tiver pelo menos um fato observavel. Se so houver suspeita, escreva "Hipotese" e diga o que falta checar.

## Fase 4: Auditorias por Partes

Encaminhe para a skill certa quando o achado precisar de validacao especializada:

| Sintoma | Use | Resultado esperado |
|---|---|---|
| Funcao errada, dado perdido, API falhando, logica incorreta | `trident` | Bug validado com arquivo/linha e severidade |
| Usuario se perde, label mente, fluxo caixa-preta, feedback ruim | `ux-audit` | Finding com evidencia, impacto e criterio de aceite |
| Logica no client, camada errada, branch morto estrutural | `architecture-guard` | Violacao arquitetural com regra e local |
| Duas ou mais auditorias no mesmo escopo | `maestro` | Ordem de execucao e composicao declarada |

Nao absorva tudo como "diagnostico geral". A credibilidade vem de usar a lente certa para cada parte.

## Fase 5: Template Canonico do Problema

Para cada problema, preserve estes campos e nesta ordem:

```markdown
### Problema N - [titulo]

**O que tá errado:** [explicacao em linguagem normal]

**Onde mora:** [arquivo, tela, tabela, prompt, rota, run, componente ou "a confirmar"]

**Por que acontece:** [causa confirmada ou hipotese marcada]

**O que deveria acontecer:** [fonte da verdade ideal, com referencia curta]

**Discrepância:** [distancia entre real e ideal: tempo, chamadas, UX, risco, dado, regra]

**O que precisa mudar:** [direcao de mudanca por camada, sem implementar]
```

Se precisar de uma estrutura maior de relatorio, carregue `references/diagnostico-template.md`.

## Linguagem

- Escreva para produto primeiro, codigo depois.
- Use termos que o cliente entende: "o app mostra", "o usuario ve", "o custo fica invisivel".
- Caminhos tecnicos entram como localizador, nao como protagonista.
- Diferencie bug de decisao operacional. Nem toda diferenca e erro.
- Inclua o que esta funcionando bem para nao criar relatorio artificialmente negativo.

## Severidade

- **P0 - Bloqueia validacao:** dado incorreto, perda de progresso, seguranca, custo invisivel critico.
- **P1 - Corrigir antes de vender/entregar:** fluxo central lento, label enganoso, regra de negocio divergente.
- **P2 - Corrigir em backlog curto:** UX ruim, telemetria incompleta, codigo morto que confunde.
- **P3 - Higiene:** nomenclatura, cleanup, inconsistencias sem impacto direto.

## Anti-Patterns

- Implementar fix durante o diagnostico.
- Chamar tudo de bug sem comparar contra a fonte ideal.
- Fazer relatorio tecnico demais para cliente validar.
- Omitir incerteza e vender hipotese como fato.
- Transformar decisao operacional configuravel em bug de codigo.
- Rodar Trident para problema de UX ou ux-audit para bug funcional.
- Listar 30 sintomas sem deduplicar por causa raiz.
- Entregar sem gate de validacao humana.

## Pre-Delivery Checklist

- [ ] A fonte da verdade ideal esta citada.
- [ ] O app real foi observado por URL, screenshot, log, banco, codigo ou run.
- [ ] Todo problema usa os 6 campos canonicos.
- [ ] Cada achado tem evidencia real e discrepancia contra o ideal.
- [ ] Hipoteses estao marcadas como hipoteses.
- [ ] Bug/codigo, UX e arquitetura foram roteados para a skill certa quando aplicavel.
- [ ] Ha uma secao "o que funciona bem".
- [ ] A linguagem esta client-facing, sem esconder local tecnico quando necessario.
- [ ] O output termina em gate: validar achados, priorizar, so depois abrir fixes.

## Exemplo Input -> Output

**Usuario:** "Compara `docs/pipeline.html` com o app local. A run levou 2h, mas o HTML diz 20min. Quero diagnostico pro cliente validar."

**Skill:**

```markdown
## Diagnostico: pipeline atual vs HTML ideal

Fonte ideal: `docs/pipeline.html`
App real observado: run local de 19/05/2026

### Problema 1 - Continuidade roda por item, nao por pedaco

**O que tá errado:** O app abre uma chamada de IA para cada item detectado na etapa final. Na pratica, uma planta com 200 itens vira 200 chamadas extras.

**Onde mora:** Servico de extracao, fase de continuidade. Local tecnico exato a confirmar com Trident.

**Por que acontece:** A arquitetura atual usa um crop centrado em um item por vez.

**O que deveria acontecer:** O HTML define continuidade nos mesmos pedacos do processamento anterior: um pedaco entra, varias continuidades saem.

**Discrepância:** O app faz cerca de 3x mais chamadas que o desenho ideal desta fase.

**O que precisa mudar:** Refatorar a fase para iterar por pedaco, ajustar prompt e resposta para multiplas extensoes. Nao implementar agora; validar achado primeiro.
```

⛔ Gate: "Valida que esse e o comportamento ideal antes de eu transformar em backlog de fixes?"

## Quando Nao Usar

- O usuario quer implementar os fixes agora: use `sdd` depois que os achados forem validados.
- O usuario quer apenas code review: use `trident`.
- O usuario quer apenas UX audit sem fonte ideal: use `ux-audit`.
- O usuario quer material comercial sem diagnostico tecnico: use `sales-enablement` ou `comunicacao-clientes`.
