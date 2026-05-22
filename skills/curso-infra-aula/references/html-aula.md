# HTML De Aula

Load ao gerar `index.html`, `styles.css` e `site.js`.

## Regra Central

O HTML e uma revisao visual/interativa do README. Ele nao vende a aula; ele ajuda o aluno a lembrar, testar e decidir.

## Arquivos

Aula normal:

```text
README.md
index.html
styles.css
site.js
```

Live longa ou aula excepcionalmente densa pode virar multipagina:

```text
index.html
01-mapa.html
02-tema.html
styles.css
site.js
```

Criterio para multipagina: mais de um grande eixo conceitual, muitos labs independentes ou revisao acima de 12 minutos em pagina unica.

## Ordem Da Pagina

1. `hero`: comando mental, titulo, subtitulo, modulo, resultado e risco.
2. `summary-60s`: tres pontos que o aluno precisa lembrar.
3. `mapa-didatico`: um unico mapa principal da aula, conforme o raciocinio dominante.
4. `concept-list`: termos definidos sem jargao solto.
5. `lab-principal`: passos verificaveis e resultado esperado.
6. `diagram-flow`: fluxo visual, topologia ou dependencia.
7. `checklist`: itens marcaveis com progresso.
8. `recap`: decisoes, riscos e sinais de entendimento.
9. `source-box`: origem da aula e proximos estudos.

## Escolha Do Mapa Didatico

Nao existe um unico tipo de mapa padrao para todas as aulas. Mas existe uma regra fixa: **uma aula tem um mapa didatico principal**. Escolha pelo que o aluno precisa internalizar.

| Tipo | Use quando | Exemplo |
|---|---|---|
| `decision-map` | A aula ensina uma decisao operacional ou tradeoff | escolher VPS, regiao, Debian, SSH, backup, IPv4, nome da maquina |
| `mind-map` | A aula organiza conceitos em torno de um tema | o que existe dentro de uma VPS |
| `concept-map` | A aula mostra relacao nomeada ou dependencia | DNS aponta para IP, proxy recebe trafego, app usa banco |
| `diagram-flow` | A aula mostra sequencia, topologia ou causa e efeito | request -> Traefik -> app -> banco -> logs |

`decision-map` e o padrao para aulas de configuracao, compra, provisionamento, seguranca e operacao, porque o aluno precisa decidir e entender o custo da decisao.

Depois do mapa principal, a pagina pode ter diagramas auxiliares. Eles devem explicar apenas uma parte do conteudo: rede, request, custo, deploy, backup, rollback, logs ou comparacao. Se o diagrama auxiliar repetir a funcao do mapa principal, remova.

## Interatividade Que Paga Aluguel

Use interacao quando ela ensinar uma destas coisas:

- estado: servico parado, subindo, saudavel, falhando;
- sequencia: passo atual do lab;
- causa e efeito: trocar configuracao altera resultado;
- comparacao: teste vs homologacao vs producao;
- decisao: verde, amarelo, vermelho;
- custo: preco base + IPv4 + backup + extra;
- recuperacao: checklist persistido.

Evite botao que so muda cor sem ensinar nada.

## Aula Original Vs Pratica Atual No HTML

Quando houver divergencia, a pagina precisa mostrar isso visualmente:

- badge "aula original" para o que veio do video;
- badge "pratica atual" para a decisao do Patrick;
- explicacao curta do tradeoff;
- destaque do que seguir hoje.

Exemplos:

- Debian 12 no video, Debian 13 na pratica atual.
- `manager00` no video, `manager01` como padrao atual.
- Preco do video de 2023, preco atual vindo do painel.
- SSH key no painel como decisao consciente quando a chave cadastrada e publica e controlada.

## JavaScript

Use JavaScript simples, sem modulos e sem dependencia externa.

Padroes:

- envolver em IIFE;
- usar `querySelector`/`querySelectorAll`;
- tolerar elemento ausente;
- proteger `localStorage` com `try/catch`;
- nao depender de rede;
- atualizar textos com `aria-live` quando o estado mudar;
- rodar `node --check site.js`.

## CSS

Use tokens do design system no `:root`. Preserve:

- fundo escuro terminal;
- monospace local;
- radius maximo 8px;
- foco visivel;
- hit target confortavel;
- layout legivel em 320 px;
- `@media (prefers-reduced-motion: reduce)`.

Nao usar fonte remota, CDN, framework, Tailwind runtime, React, Vite ou build step.

## Command Blocks

Quando houver comando, sempre inclua:

1. contexto antes do comando;
2. bloco de comando;
3. saida esperada ou como validar;
4. erro comum se a saida nao aparecer.

Exemplo:

```html
<pre class="command-block"><code>docker service ls</code></pre>
<p>Validacao: o servico aparece com replicas no formato <code>1/1</code>.</p>
```

## Acessibilidade Basica

- `html lang="pt-BR"`.
- `meta viewport`.
- skip link.
- botoes reais para acoes.
- icones decorativos com `aria-hidden="true"`.
- labels visiveis ou texto adjacente para icones.
- foco visivel em botoes, links e inputs.
- feedback textual para mudancas de estado.

## Criterio De Pronto

A pagina esta pronta quando:

- abre por `file://` e servidor HTTP simples;
- revisa o conteudo em 8 a 12 minutos;
- tem pelo menos uma interacao pratica;
- nenhuma interacao depende de build ou rede;
- o aluno consegue responder: "o que isso evita?", "como valido?", "qual erro comum?", "qual decisao eu tomo agora?".
