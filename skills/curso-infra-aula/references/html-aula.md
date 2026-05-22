# HTML De Aula

Load ao gerar `index.html`, `styles.css` e `site.js`.

## Regra Central

O HTML é uma revisão visual/interativa do README. Ele não vende a aula; ele ajuda o aluno a lembrar, testar e decidir.

## Arquivos

Aula normal:

```text
README.md
index.html
styles.css
site.js
```

Live longa ou aula excepcionalmente densa pode virar multipágina:

```text
index.html
01-mapa.html
02-tema.html
styles.css
site.js
```

Critério para multipágina: mais de um grande eixo conceitual, muitos labs independentes ou revisão acima de 12 minutos em página única.

## Ordem Da Página

1. `hero`: comando mental, título, subtítulo, módulo, resultado e risco.
2. `summary-60s`: três pontos que o aluno precisa lembrar.
3. `mind-map`: relações entre entidades.
4. `concept-list`: termos definidos sem jargão solto.
5. `lab-principal`: passos verificáveis e resultado esperado.
6. `diagram-flow`: fluxo visual, topologia ou dependência.
7. `checklist`: itens marcáveis com progresso.
8. `recap`: decisões, riscos e sinais de entendimento.
9. `source-box`: origem da aula e próximos estudos.

## Interatividade Que Paga Aluguel

Use interação quando ela ensinar uma destas coisas:

- estado: serviço parado, subindo, saudável, falhando;
- sequência: passo atual do lab;
- causa e efeito: trocar configuração altera resultado;
- comparação: teste vs homologação vs produção;
- decisão: verde, amarelo, vermelho;
- recuperação: checklist persistido.

Evite botão que só muda cor sem ensinar nada.

## JavaScript

Use JavaScript simples, sem módulos e sem dependência externa.

Padrões:

- envolver em IIFE;
- usar `querySelector`/`querySelectorAll`;
- tolerar elemento ausente;
- proteger `localStorage` com `try/catch`;
- não depender de rede;
- atualizar textos com `aria-live` quando o estado mudar;
- rodar `node --check site.js`.

## CSS

Use tokens do design system no `:root`. Preserve:

- fundo escuro terminal;
- monospace local;
- radius máximo 8px;
- foco visível;
- hit target confortável;
- layout legível em 320 px;
- `@media (prefers-reduced-motion: reduce)`.

Não usar fonte remota, CDN, framework, Tailwind runtime, React, Vite ou build step.

## Command Blocks

Quando houver comando, sempre inclua:

1. contexto antes do comando;
2. bloco de comando;
3. saída esperada ou como validar;
4. erro comum se a saída não aparecer.

Exemplo:

```html
<pre class="command-block"><code>docker service ls</code></pre>
<p>Validação: o serviço aparece com réplicas no formato <code>1/1</code>.</p>
```

## Acessibilidade Básica

- `html lang="pt-BR"`.
- `meta viewport`.
- skip link.
- botões reais para ações.
- ícones decorativos com `aria-hidden="true"`.
- labels visíveis ou texto adjacente para ícones.
- foco visível em botões, links e inputs.
- feedback textual para mudanças de estado.

## Critério De Pronto

A página está pronta quando:

- abre por `file://` e servidor HTTP simples;
- revisa o conteúdo em 8 a 12 minutos;
- tem pelo menos uma interação prática;
- nenhuma interação depende de build ou rede;
- o aluno consegue responder: "o que isso evita?", "como valido?", "qual erro comum?".
