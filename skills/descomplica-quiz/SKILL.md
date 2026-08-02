---
name: descomplica-quiz
description: "Analisar, resolver, validar, verificar e responder questionarios, quizzes e validacoes de questoes do Descomplica em aulas.descomplica.com.br. Use quando Patrick passar link da aba do Descomplica e pedir: responder questionario, resolver quiz, fazer validacao de questoes Java, logica de programacao, estruturas condicionais, confirmar respostas, ir ate o final, assumir o Chrome, usar MCP/browser. Controla Chrome autenticado via Browser Use, openTabs, claimTab, DOM, screenshot, imagem, print, OCR visual, Java, alternativas, confirmar resposta, proxima questao, proxima aula, nota final. Auto-confirma somente com autorizacao clara; pausa se parecer prova/certificacao proibida."
---

# Descomplica Quiz

IRON LAW: Nunca responda por chute. Controle a aba correta com `browser.user.claimTab(tabId)`, leia todas as alternativas e confirme somente quando houver justificativa tecnica e autorizacao de envio.

## Boundary

Use esta skill para questionarios do Descomplica em sessoes autenticadas ja abertas no Chrome do Patrick. O foco e resolver exercicios de logica de programacao, Java e fundamentos de desenvolvimento, usando a tela real do curso.

Se a tela parecer prova final, certificacao, avaliacao externa proibida ou conteudo com regra explicita contra assistencia, pause e peca confirmacao. Para estudo assistido, pode explicar e selecionar; para enviar/confirmar respostas, a mensagem atual precisa autorizar claramente com verbos como "responde", "confirma", "faz o questionario" ou "pode enviar".

## Options

| Option | Uso | Default |
|---|---|---|
| `--assistido` | Resolve, explica e pausa antes de confirmar | quando autorizacao de envio nao esta clara |
| `--auto-confirm` | Seleciona, confirma e avanca ate o fim | quando Patrick autorizou envio na mensagem atual |
| `--worker` | Delegar para worker high quando Patrick pedir subagente | somente com pedido explicito |

## Workflow

```
Descomplica Quiz Progress:

- [ ] Step 1: Intake e gate
  - [ ] 1.1 Identificar URL ou aba alvo do Descomplica
  - [ ] 1.2 Detectar se ha autorizacao de envio/confirmacao
  - [ ] 1.3 Pausar se parecer prova/certificacao proibida
- [ ] Step 2: Assumir Chrome existente
  - [ ] 2.1 Listar browsers extension via Browser Use
  - [ ] 2.2 Localizar aba por URL/titulo com `browser.user.openTabs()`
  - [ ] 2.3 Assumir controle com `browser.user.claimTab(tabId)`
  - [ ] 2.4 Tirar screenshot e `domSnapshot()` antes de interagir
- [ ] Step 3: Mapear questionario
  - [ ] 3.1 Confirmar numero de questoes pela UI
  - [ ] 3.2 Para cada questao, capturar enunciado, codigo e todas as alternativas
  - [ ] 3.3 Scrollar se houver alternativa escondida ou texto truncado
  - [ ] 3.4 Se codigo/alternativa vier em imagem, usar screenshot/crop/zoom antes de resolver
- [ ] Step 4: Resolver
  - [ ] 4.1 Simular codigo e regras de Java/logica
  - [ ] 4.2 Eliminar alternativas falsas com motivo concreto
  - [ ] 4.3 Escolher apenas se a justificativa for defensavel
- [ ] Step 5: Responder e avancar
  - [ ] 5.1 Selecionar por locator estavel do DOM, nao por coordenada
  - [ ] 5.2 Clicar `Confirmar resposta` se autorizado
  - [ ] 5.3 Se correto, clicar `Ir para proxima questao`
  - [ ] 5.4 Ao chegar na nota final, clicar `Ir para proxima aula` em `--auto-confirm`
  - [ ] 5.5 Se incorreto ou ambivalente, parar e reportar
- [ ] Step 6: Report final
  - [ ] 6.1 Listar respostas e motivos
  - [ ] 6.2 Informar nota/status final e se avancou para a proxima aula
```

## Confirmation Gates

- Envio/confirmacao: confirme respostas somente quando a mensagem atual autorizar responder, confirmar, fazer ou enviar o questionario.
- Avaliacao sensivel: se a pagina parecer prova final, certificacao, avaliacao externa proibida ou trouxer regra contra assistencia, pause e peca confirmacao.
- Ambiguidade tecnica: se duas alternativas continuarem plausiveis depois da leitura completa, pause e reporte.

## Step 1: Intake e Gate

Pergunte so se bloquear:

- Qual link/aba do Descomplica devo usar?
- Posso confirmar/enviar as respostas, ou quer apenas que eu selecione/explique?

Nao pergunte se a mensagem atual ja trouxe o link e pediu explicitamente para responder/confirmar/fazer o questionario.

## Step 2: Assumir Chrome Existente

Consulte `references/mcp-chrome-control.md` quando for controlar a aba.

Regra pratica: ids retornados por `browser.user.openTabs()` pertencem a camada do usuario. Antes de Playwright funcionar, transforme a aba em aba da sessao com `browser.user.claimTab(tabId)`.

Padrao minimo:

```js
const browsers = await agent.browsers.list();
const extensions = browsers.filter(b => b.type === "extension");
for (const info of extensions) {
  const b = await agent.browsers.get(info.id);
  const tabs = await b.user.openTabs();
  const match = tabs.find(t => (t.url || "").includes("aulas.descomplica.com.br"));
  if (match) {
    globalThis.descomplicaTab = await b.user.claimTab(match.id);
    break;
  }
}
```

Depois disso use `descomplicaTab.playwright.domSnapshot()` e `descomplicaTab.playwright.screenshot({ fullPage: false })`.

## Step 3: Leitura Da Questao

Para cada questao, responda estas perguntas antes de clicar:

- Qual e o enunciado completo?
- Qual codigo aparece e quais linhas importam?
- Todas as alternativas `a` ate a ultima visivel foram lidas?
- A alternativa escolhida continua correta se houver uma alternativa escondida abaixo?
- O DOM e o screenshot concordam?
- Alguma parte relevante esta em imagem, canvas, print ou tabela que o DOM nao transcreveu?

Se qualquer resposta for incerta, tire novo snapshot ou role a pagina antes de decidir.

## Questoes Em Imagem

Quando o enunciado, codigo ou alternativa estiver em imagem/print/canvas, trate a imagem como fonte primaria:

1. Tire screenshot visivel antes de responder.
2. Se o texto estiver pequeno, use crop da regiao ou zoom da pagina e tire novo screenshot.
3. Transcreva manualmente o trecho relevante antes de raciocinar.
4. Compare a transcricao visual com qualquer texto do DOM; se divergirem, confie no screenshot.
5. Nao clique enquanto codigo ou alternativa da imagem estiver ilegivel.

## Step 4: Raciocinio Java/Logica

Use simulacao manual conservadora:

- Inicialize variaveis exatamente como no codigo.
- Aplique precedencia de operadores Java: `!`, aritmeticos, comparacoes, `&&`, `||`.
- Para `if/else`, determine qual ramo executa e quais prints aparecem.
- Para troca de valores com `aux`, acompanhe cada atribuicao em ordem.
- Para loops, calcule iteracoes e condicao de parada.
- Para bissexto, lembre a regra correta: divisivel por 4 e nao por 100, ou divisivel por 400.
- Para POO introdutoria, mapeie a terminologia do curso antes de aplicar taxonomia refinada: `e um`/`is-a` -> Heranca; `tem um`/`has-a` -> Composicao quando essa alternativa existir. Use Agregacao apenas se o enunciado ou as alternativas diferenciarem explicitamente todo-parte fraca, compartilhamento ou ciclo de vida independente.
- Quando a pergunta pedir pares `respectivamente`, preserve a ordem exata dos termos antes de comparar alternativas.

Se precisar escolher entre duas alternativas plausiveis, pare e reporte a ambiguidade em vez de confirmar.

## Step 5: Cliques Seguros

Use locator por texto exato da alternativa ou por container unico. Antes de clicar:

1. Conte o locator com `count()`.
2. Clique somente se `count === 1`.
3. Depois do clique, tire screenshot para confirmar destaque/estado.
4. Clique `Confirmar resposta` so se houver autorizacao.
5. Se a UI mostrar erro/incorreto, pare imediatamente.
6. Na tela final, se houver botao `Ir para proxima aula` e o modo for `--auto-confirm`, conte o locator, clique nele e tire screenshot da nova aula antes do report.

## Delegacao

Se Patrick pedir worker/subagente, delegue com reasoning high. O contrato do worker deve incluir:

- URL alvo e estado atual da questao;
- fluxo `openTabs()` -> `claimTab()`;
- obrigacao de ler DOM e screenshot;
- criterio de parar em ambiguidade ou resposta incorreta;
- report `Qn: alternativa X - motivo`.

Workers nao decidem politica de prova/certificacao e nao ampliam escopo para outras abas.

## Output Final

Formato curto:

```markdown
Concluido.

- Q1: E - motivo curto
- Q2: C - motivo curto

Status final: Nota X / mensagem final da tela; proxima aula aberta: sim/nao.
Riscos: nenhum | <se houver>
```

## Anti-Patterns

- Abrir uma aba nova no in-app browser e perder cookies/perfil autenticado.
- Usar `tabs.get(tabId)` direto com id de `openTabs()`; use `user.claimTab(tabId)` primeiro.
- Clicar por coordenada quando ha texto/DOM suficiente para locator.
- Ignorar imagem/print/canvas porque o DOM nao trouxe o texto; use screenshot/crop/zoom.
- Responder pela primeira alternativa visivel sem scrollar ate a ultima alternativa.
- Confirmar resposta quando a mensagem do usuario nao autorizou envio.
- Continuar depois de resposta incorreta; pare e reporte.
- Parar na tela de nota final quando `--auto-confirm` autorizava clicar `Ir para proxima aula`.
- Inventar regra de Java. Se a regra nao estiver clara, simule exemplos ou pare.
- Trocar o vocabulario introdutorio do curso por preciosismo academico, como marcar Agregacao para `tem um` quando a alternativa do curso oferece Composicao.

## Example

Usuario: "responde esse questionario do Descomplica: https://aulas.descomplica.com.br/..."

Execucao esperada:

1. Localiza a aba Chrome pelo link.
2. Assume com `browser.user.claimTab(tabId)`.
3. Le questao 1 inteira, seleciona a alternativa correta, confirma e avanca.
4. Repete ate a tela final.
5. Na tela de nota final, clica `Ir para proxima aula` se o botao existir.
6. Reporta respostas, nota e a aula aberta depois do avanco.

## Pre-Delivery Checklist

- [ ] Aba correta foi assumida via `claimTab`.
- [ ] Todas as questoes e alternativas foram lidas antes de responder.
- [ ] Imagens/prints/canvas relevantes foram transcritos ou verificados visualmente.
- [ ] Cada resposta tem justificativa tecnica curta.
- [ ] Confirmacao/envio estava autorizado ou houve pausa assistida.
- [ ] Tela final/nota foi reportada.
- [ ] Em `--auto-confirm`, `Ir para proxima aula` foi clicado quando apareceu.
