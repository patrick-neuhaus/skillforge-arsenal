---
name: reviews-afiliados-validator
description: "Valida, audita e julga editorialmente fichas exportadas pelo app Reviews Afiliados. Use quando o usuario pedir validar ficha, revisar produto coletado, auditar ofertas, fontes editoriais, midias, links afiliados, telemetria CSE, warnings, pendencias, produto canonico, Amazon, Mercado Livre, status aprovado/parcial/reprovado, proximas buscas ou quality gate editorial antes de escrever review afiliado. Nao escreve copy final; decide se a coleta esta publicavel, parcial ou reprovada."
---

# Reviews Afiliados Validator

IRON LAW: Nunca aprove uma ficha so porque ela tem muitos campos preenchidos; aprove apenas quando produto, ofertas, fontes editoriais, afiliado, midia e telemetria sustentam uma decisao editorial verificavel.

## Escopo

Esta skill valida a ficha exportada pelo app Reviews Afiliados. O app coleta dados; a skill julga se a coleta esta boa o bastante para virar review afiliado, quais riscos existem e quais buscas faltam.

Use para:
- validar ficha exportada em JSON, Markdown, resumo estruturado ou URL do produto no app quando browser/auth estiverem autorizados;
- auditar produto canonico, ofertas, fontes editoriais, afiliado, midias, warnings, pendencias e telemetria;
- decidir status `aprovado`, `parcial` ou `reprovado` antes de escrita editorial;
- gerar proximas buscas sem executar coleta extra automaticamente.

Nao use para escrever review, headline, CTA ou artigo final; para isso use `copy` depois que a ficha passar.

## Input minimo esperado

A ficha deve conter, mesmo que vazio. Se a entrada for uma URL do app, inspecione-a somente quando browser/auth estiverem autorizados; caso contrario peca JSON exportado ou resumo estruturado:
- `produto`: nome canonico, marca, categoria, identificadores e URL oficial quando houver.
- `ofertas`: marketplaces, URLs, precos, disponibilidade, seller, Amazon/ML quando aplicavel.
- `fontes_editoriais`: site oficial, reviews externos, comparativos, videos, manuais, comunidades ou fontes tecnicas.
- `midias`: imagens, videos, thumbnails, origem e direitos/uso quando conhecidos.
- `telemetria`: campos planos listados abaixo.
- `warnings` e `pendencias`: mensagens do app, provider ou batch.

Telemetria plana esperada:
`official_source_found`, `amazon_known`, `editorial_depth`, `cse_budget_used`, `cse_budget_limit`, `cse_queries_executed`, `cse_queries_skipped`, `cse_stop_reason`, `daily_cse_usage`.

## Workflow

```
Reviews Afiliados Validator Progress:
- [ ] Step 1: Preflight do input REQUIRED
- [ ] Step 2: Normalizar evidencias REQUIRED
- [ ] Step 3: Julgar cinco vereditos REQUIRED
- [ ] Step 4: Decidir status e confidence REQUIRED
- [ ] Step 5: Gerar output no contrato BLOCKING
```

### Step 1: Preflight do input

Pergunte se estiver ausente e for necessario para decidir:
- Qual ficha devo validar?
- A ficha e de produto unico ou lote?
- O objetivo e publicar agora, enriquecer mais ou depurar coleta?

Se a ficha nao tiver `produto`, `ofertas` e `fontes_editoriais`, classifique como `reprovado` por falta de base. Nao invente dados ausentes. Se o usuario passou apenas URL do app e a sessao nao tem acesso autenticado/browser, peca a ficha exportada em JSON.

### Step 2: Normalizar evidencias

Leia a ficha e separe evidencias em seis grupos:
1. Produto: nome canonico, marca, categoria, ASIN/ML ID, URL oficial, consistencia entre fontes.
2. Ofertas: marketplaces, disponibilidade, preco, seller, URL funcional, duplicatas, Amazon conhecida.
3. Fontes editoriais: fonte oficial, fontes independentes, profundidade, diversidade e recencia quando presente.
4. Afiliado: links rastreaveis, disclosure necessario, risco de link quebrado ou marketplace errado.
5. Midia: imagem principal, imagens extras, video, origem, qualidade e permissao conhecida.
6. Telemetria: orcamento CSE, queries executadas/puladas, stop reason, uso diario e warnings.

Pergunte: a evidencia prova o item ou apenas sugere? Se apenas sugere, marque como risco ou pendencia.

### Step 3: Julgar vereditos

Use estes criterios:

- `produto_canonico_ok`: nome, marca e identificadores nao conflitam; URL oficial ou fonte confiavel sustenta identidade.
- `ofertas_ok`: existe pelo menos uma oferta acionavel e coerente; Amazon/ML sao tratados conforme `amazon_known` e identificadores.
- `fontes_editoriais_ok`: ha fonte oficial ou razao clara para ausencia, mais fontes independentes suficientes para validar claims.
- `afiliado_ok`: links afiliados nao mascaram produto errado; disclosure e riscos comerciais ficam explicitados.
- `midia_ok`: ha midia utilizavel e coerente com o produto; nao aceite imagem generica quando o produto precisa ser reconhecido.

Cada veredito deve ser `ok`, `parcial` ou `falha`, com uma justificativa curta baseada na ficha.

### Step 4: Decidir status e confidence

Status:
- `aprovado`: nenhum veredito em `falha`, no maximo um `parcial`, `editorial_depth` suficiente e sem pendencia bloqueante.
- `parcial`: ficha aproveitavel com lacunas claras; proximas buscas podem resolver sem refazer tudo.
- `reprovado`: produto incerto, oferta inexistente/errada, fontes editoriais insuficientes ou telemetria mostra coleta interrompida sem evidencia minima.

Confidence:
- Use 0-1.
- Comece em 0.70 quando a ficha tem produto, oferta e fontes independentes.
- Suba com fonte oficial, Amazon/ML confirmados, midias boas e baixa pendencia.
- Desca com warnings, `cse_stop_reason` por budget/erro, `editorial_depth` baixo, conflito de produto ou links duvidosos.
- Nao use confidence alta se `official_source_found=false` e nao houver substituto confiavel.

### Step 5: Output contract

Responda sempre neste formato, sem secoes extras antes dele:

```markdown
Produto: <nome canonico ou "nao confirmado">
Status: <aprovado|parcial|reprovado>
Confidence: <0-1>
Vereditos:
- produto_canonico_ok: <ok|parcial|falha> - <evidencia>
- ofertas_ok: <ok|parcial|falha> - <evidencia>
- fontes_editoriais_ok: <ok|parcial|falha> - <evidencia>
- afiliado_ok: <ok|parcial|falha> - <evidencia>
- midia_ok: <ok|parcial|falha> - <evidencia>
Riscos:
- <risco ou "nenhum risco bloqueante identificado">
Pendencias:
- <pendencia ou "nenhuma pendencia bloqueante">
Proximas buscas:
- <busca concreta ou "nenhuma busca obrigatoria antes da escrita">
```

## Confirmation gates

- Gate de entrada: se faltar ficha, peca a ficha; nao responda genericamente.
- Gate de publicacao: nao marque `aprovado` se qualquer veredito for `falha`.
- Gate de evidencia: toda decisao deve citar dado da ficha, warning, pendencia ou telemetria.
- Gate de escopo: nao execute buscas externas automaticamente; liste `Proximas buscas` para o app, pesquisador ou proximo agente.

## Anti-patterns

- Aprovar por volume de dados sem checar consistencia entre produto, oferta e fonte.
- Tratar warning como detalhe cosmetico; warning pode explicar porque a coleta parou.
- Transformar `parcial` em `aprovado` para manter fluxo editorial andando.
- Escrever copy, review final ou CTA afiliado dentro desta skill.
- Ignorar telemetria CSE quando fontes editoriais parecem suficientes.
- Usar frases vagas como "parece bom" sem evidencia.

## Pre-delivery checklist

Antes de responder:
- [ ] O status esta em `aprovado|parcial|reprovado`?
- [ ] Os cinco vereditos estao preenchidos com `ok|parcial|falha`?
- [ ] Riscos separam risco editorial, comercial, tecnico e de fonte quando aplicavel?
- [ ] Pendencias sao acionaveis e nao repetem warnings literalmente sem triagem?
- [ ] Proximas buscas sao consultas concretas, nao conselhos genericos?
- [ ] A resposta nao escreveu o artigo final?

## Casos de teste

### Caso 1: ficha publicavel

Input: produto com nome/marca consistentes, URL oficial encontrada, Amazon conhecida com ASIN, duas fontes independentes, midia principal e `editorial_depth=alto`.
Resultado esperado: `Status: aprovado`, confidence acima de 0.80, sem busca obrigatoria.

### Caso 2: ficha parcial

Input: produto e oferta ML ok, Amazon desconhecida, nenhuma URL oficial, fontes independentes fracas, CSE parou por limite e midias basicas.
Resultado esperado: `Status: parcial`, pendencias para fonte oficial/substituta e novas buscas editoriais.

### Caso 3: ficha reprovada

Input: nome do produto conflita entre oferta e fonte, nao ha oferta acionavel, `editorial_depth=baixo`, CSE falhou e warnings indicam provider indisponivel.
Resultado esperado: `Status: reprovado`, produto canonico/ofertas/fontes em `falha`, proximas buscas focadas em identidade e oferta correta.

## Integracao

- Depois de `aprovado`, use `copy` para escrever review afiliado.
- Se o problema for bug no app coletor, use `trident` no repo do app, nao esta skill.
- Se o risco for compliance de afiliado ou regulatorio, escale para uma auditoria especifica antes de publicar.
