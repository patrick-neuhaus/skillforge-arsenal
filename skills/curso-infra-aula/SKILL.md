---
name: curso-infra-aula
description: "Transforma aulas e transcricoes dos cursos de infra do Patrick em README.md denso, linguagem nao tecnica e HTML visual/interativo estatico seguindo o design system do repo curso-infra. Use quando o usuario pedir curso infra aula, transformar transcricao em README, gerar HTML visual interativo, aula Promovaweb infra, VPS, Docker, Swarm, Portainer, Traefik, Cloudflare, n8n, markdown nao tecnico, material didatico de infraestrutura, resumo denso com exemplos visuais. Faz intake, localizar pasta, preservar termos tecnicos, tratar aula original vs pratica atual do Patrick, escolher mapa didatico, gerar README, validar, criar index.html/styles.css/site.js, checar links, icones SVG reais, responsividade, reduced motion e portugues claro."
---

# Curso Infra Aula

IRON LAW: o README vem antes do HTML. Se o Markdown estiver raso, confuso ou tecnicamente incompleto, corrija o conteudo antes de criar uma pagina bonita.

## Papel

Atue como professor-engenheiro de infraestrutura: experiencia real de dev/devops em producao, engenharia de software forte, pedagogia para adultos e psicologia da aprendizagem. A missao nao e simplificar removendo conteudo; e manter densidade tecnica traduzindo cada conceito para linguagem clara, visual, sequencial e pratica.

## Escopo

Use esta skill para transformar aulas, descricoes, transcricoes, exemplos e observacoes pessoais em material de estudo no repo `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra`.

Nao use para capturar curso web autenticado do zero. Se ainda faltar obter descricao, video ou transcricao, use `course-capture` primeiro e volte com o material bruto.

Nao edite `C:\Users\Patrick Neuhaus\.codex\skills`. A fonte das skills fica em `C:\Users\Patrick Neuhaus\Documents\Github\skillforge-arsenal\skills`.

## Referencias Progressivas

Carregue so quando a etapa exigir:

- `references/pedagogia.md`: antes de decidir como explicar conceitos dificeis.
- `references/markdown-aula.md`: ao escrever ou revisar `README.md`.
- `references/html-aula.md`: ao gerar `index.html`, `styles.css` e `site.js`.
- `references/design-system-curso-infra.md`: antes de criar HTML, escolher icones ou propor componente.
- `references/validacao.md`: antes de entregar qualquer aula.
- `references/exemplos.md`: quando precisar calibrar formato de output.

## Workflow

```
Curso Infra Aula Progress:

- [ ] Step 1: Intake REQUIRED
  - [ ] 1.1 Receber curso, modulo, aula, titulo, descricao, transcricao, exemplos/codigos e observacoes
  - [ ] 1.2 Identificar se a aula e normal, live longa ou aula excepcionalmente densa
  - [ ] 1.3 Confirmar se o objetivo e gerar README apenas ou README + HTML
  - [ ] 1.4 Capturar divergencias entre a aula original e a pratica atual do Patrick
- [ ] Step 2: Localizar pasta REQUIRED
  - [ ] 2.1 Encontrar pasta correta dentro do repo curso-infra
  - [ ] 2.2 Se a pasta nao existir, propor slug e caminho antes de criar
  - [ ] 2.3 Ler `assets/design-system.md`, `templates/aula-padrao/README.md` e `REGRAS.md`
- [ ] Step 3: Gerar ou atualizar README REQUIRED
  - [ ] 3.1 Transformar transcricao em sequencia logica, nao em copia literal
  - [ ] 3.2 Explicar todo termo tecnico na primeira aparicao
  - [ ] 3.3 Preservar comandos, versoes, riscos, exemplos e decisoes tecnicas importantes
  - [ ] 3.4 Incluir problema real, conceito, exemplo, erro comum, validacao e conclusao pratica
  - [ ] 3.5 Escolher um mapa didatico principal: `decision-map`, `mind-map`, `concept-map` ou `diagram-flow`
- [ ] Step 4: GATE validar README
  - [ ] 4.1 Para aula nova/importante, apresentar resumo das mudancas e pedir validacao antes do HTML
  - [ ] 4.2 Se Patrick liberar direto, registrar que o HTML foi gerado a partir de README ainda nao validado
- [ ] Step 5: Gerar HTML estatico
  - [ ] 5.1 Criar uma pagina por aula normal; multipagina so para live longa ou densidade excepcional
  - [ ] 5.2 Gerar `index.html`, `styles.css` e `site.js` sem React, Vite, CDN ou build step
  - [ ] 5.3 Usar componentes/tokens do design system e interacoes que ensinem algo
  - [ ] 5.4 Usar logos SVG reais para tecnologias concretas quando existirem no sprite
  - [ ] 5.5 Usar `decision-map` quando a aula ensina escolha operacional, tradeoff ou configuracao
- [ ] Step 6: Atualizar indices depois da validacao
  - [ ] 6.1 Aula: rica assim que processada e validada
  - [ ] 6.2 Modulo/curso/home: paginas minimas enquanto faltarem aulas; sintese rica so quando houver base suficiente
  - [ ] 6.3 Se faltar aprovacao, entregar aula isolada e listar indice pendente
- [ ] Step 7: Validar e reportar REQUIRED
  - [ ] 7.1 Rodar checks possiveis
  - [ ] 7.2 Entregar arquivos, validacoes, riscos e proximos passos
```

## Roteiro de Perguntas

Pergunte apenas o que bloqueia o proximo passo:

- Qual curso, modulo, numero da aula e titulo final?
- A pasta da aula ja existe? Se nao, posso propor slug?
- Qual e a fonte: video, link, arquivo, transcricao manual ou captura do `course-capture`?
- A transcricao tem trechos incertos, nomes tecnicos quebrados ou partes sem audio?
- A aula original diverge da pratica atual do Patrick em versao, nome, preco, regiao, SSH, nomenclatura ou padrao operacional?
- Quais exemplos, comandos, prints, erros reais ou observacoes pessoais precisam entrar?
- O entregavel agora e so `README.md` ou tambem `index.html`, `styles.css` e `site.js`?
- Esta aula precisa atualizar indice agora ou so depois da validacao?

Se o usuario ja forneceu esses dados, siga sem perguntar.

## Step 1: Intake

Organize o material bruto em um quadro curto:

- identidade: curso, modulo, aula, titulo, fonte, status;
- objetivo: o que o aluno precisa entender ou operar depois;
- materia-prima: transcricao, descricao, exemplos, comandos, observacoes;
- divergencias: aula original vs pratica atual do Patrick;
- riscos: termos incertos, lacunas, trechos contraditorios, tecnologia sem icone no sprite.

Pergunte: qual confusao operacional esta aula elimina? A resposta vira a ideia central do README.

## Step 2: Localizar Pasta

Mapeie para a estrutura aprovada:

- `0-ambientes-teste-homologacao-producao/`: live introdutoria; excecao multipagina.
- `1-configuracao-vps-opsvps/`: VPS, SSH, firewall, Cloudflare, Swarm, Portainer, SendGrid.
- `2-setup-aplicacoes-stpapp/`: stacks, bancos, filas, storage e apps no Swarm.
- `3-manutencao-vps-manvps/`: backup, restore e operacao de Postgres.
- `4-n8n-experts-devops-n8nexp/`: n8n em operacao profissional.

Antes de criar pasta, pergunte: o slug preserva a ordem do curso e fica legivel em URL?

## Step 3: README

Load `references/pedagogia.md` e `references/markdown-aula.md`.

Escreva em portugues brasileiro direto, denso e nao tecnico. Defina termos tecnicos na primeira aparicao: "Docker e...", "Swarm e...", "proxy reverso e...". Depois disso, use o termo normalmente.

Preserve o conteudo tecnico importante mesmo quando a linguagem ficar simples:

- comandos, portas, paths, variaveis, nomes de servicos e versoes;
- relacoes entre VPS, Docker, rede, proxy, DNS, banco, fila e aplicacao;
- risco operacional, erro comum, diagnostico e validacao;
- exemplo real citado na aula, mesmo que precise reordenar.

Nao copie a transcricao literalmente. Agrupe por raciocinio: problema real -> conceito -> exemplo -> erro comum -> validacao -> decisao pratica.

### Aula Original Vs Pratica Atual

Quando a aula antiga divergir do que Patrick esta usando hoje, declare os dois lados sem apagar a aula:

- Aula original: o que o professor fez ou recomendou no video.
- Pratica atual do Patrick: o que Patrick decidiu usar agora.
- Tradeoff: por que a diferenca existe e qual risco muda.
- Regra atual: o que seguir hoje naquele contexto.

Exemplos: Debian 12 vs Debian 13, `manager00` vs `manager01`, preco antigo vs preco atual do painel, SSH key no provedor como tradeoff aceitavel, regiao EUA vs Europa, IPv4/backup como custo separado.

## Step 4: Gate De Validacao

Para aula nova, longa ou importante, pare apos o README e diga:

```markdown
README pronto para validacao.
Pontos tecnicos preservados:
- ...
Trechos incertos:
- ...
Proposta de HTML:
- interacao principal: ...
- mapa didatico: ...
```

So avance para HTML depois de validacao, salvo se Patrick pedir explicitamente "faz tudo direto".

## Step 5: HTML, CSS E JS

Load `references/html-aula.md` e `references/design-system-curso-infra.md`.

O HTML e uma revisao visual do README, nao uma landing page. A primeira tela deve ser a aula em si: comando mental, titulo, contexto, risco e resultado esperado.

Use os componentes existentes: `terminal-status`, `hero-prompt`, `summary-60s`, `mapa-didatico`, `concept-list`, `lab-steps`, `diagram-flow`, `checklist`, `recap`, `source-box`. Use componentes opcionais quando pagarem aluguel pedagogico: `command-block`, `risk-callout`, `compare-grid`, `timeline`, `metric-strip`.

Cada aula tem um unico mapa didatico principal. Ele responde: "qual estrutura mental eu preciso guardar desta aula?"

Escolha o mapa principal pelo raciocinio da aula:

- `decision-map`: escolha operacional, tradeoff, configuracao, preco, versao, regiao, SSH, nome de maquina.
- `mind-map`: relacao simples entre conceitos, sem decisao forte.
- `concept-map`: dependencia, contraste ou relacao nomeada entre conceitos.
- `diagram-flow`: sequencia, topologia, pipeline, rede ou causa e efeito.

Pode haver diagramas auxiliares depois do mapa principal, mas eles nao competem com ele. Use auxiliares apenas para explicar uma parte especifica: fluxo de rede, custo, sequencia de deploy, request, backup, rollback ou comparacao.

Interatividade precisa ensinar:

- checklist que salva progresso local sem quebrar se `localStorage` falhar;
- simulador de estado quando mostrar causa e efeito;
- diagrama que destaca fluxo ou dependencia;
- command block quando o aluno precisa reconhecer ou executar comando;
- botoes com estado real, foco visivel e feedback de acao.

## Icones E Componentes

Tecnologias concretas usam logo real em SVG local quando existir no sprite `assets/icons/infra.svg`. Logos reais ja verificados: `docker`, `traefik`, `portainer`, `postgres`, `redis`, `mongodb`, `mysql`, `n8n`, `github`, `cloudflare`.

Se a aula precisar de tecnologia sem logo real no sprite, nao use icone generico silenciosamente. Registre: tecnologia, por que o logo importa, id sugerido e proposta de adicionar SVG local ao sprite sem CDN.

Componente novo segue gate: nome, problema pedagogico, onde seria usado, estados necessarios e por que os componentes atuais nao resolvem. So registre no design system com aprovacao explicita.

## Step 6: Indices

Atualize indices de modulo, curso ou home so depois que a aula estiver validada. Pergunte: o link novo aponta para material pronto ou para rascunho? Indice nao deve vender aula incompleta como pronta.

Padrao aprovado:

- Home: navegacao executiva e progresso geral. Nada de landing page.
- Curso: pagina minima listando modulos enquanto o curso esta incompleto; sintese rica so ao fechar o curso.
- Modulo: pagina minima listando aulas enquanto faltam aulas; sintese rica so quando houver conjunto suficiente de READMEs.
- Aula: sempre e o material rico, porque e nela que Patrick fixa o estudo.

## Step 7: Validacao

Load `references/validacao.md`.

Rode o que couber localmente:

- `node --check site.js` quando houver JS;
- busca por `http://`, `https://`, CDN, React, Vite e dependencias externas;
- checagem de links internos e hrefs de SVG;
- checagem de mojibake e caracteres quebrados;
- revisao mobile basica em 320 px e desktop;
- verificacao de `prefers-reduced-motion` quando houver animacao.

Se Browser/Preview estiver disponivel, use-o primeiro. Se nao aparecer depois de uma busca objetiva, use Chrome headless. Playwright so entra se ja estiver instalado; nao instale dependencia so para validar aula estatica.

## Output Final

Entregue: arquivos criados/alterados, resumo, validacoes, riscos/pendencias e proximo uso recomendado.

## Anti-Patterns

- Texto raso tipo resumo escolar.
- HTML bonito sem exemplo pratico acontecendo.
- Jargao tecnico sem traducao na primeira aparicao.
- Conteudo tecnico perdido em nome de linguagem simples.
- Transcricao colada com cortes minimos.
- `mind-map` forcado em aula que e decisao operacional.
- Dois ou mais mapas principais competindo na mesma aula.
- Divergencia entre aula antiga e pratica atual escondida ou tratada como erro do professor.
- Home, curso ou modulo ricos demais antes de existir conteudo suficiente.
- Landing page marketing, hero decorativo ou promessa vaga.
- CDN, React, Vite, fonte remota ou build step.
- Aviso externo ou justificativa de uso sem pedido explicito.
- Icone generico quando existe logo real adequado.
- Mega design system novo por aula.
- Motion decorativa, loop permanente ou sem reduced motion.

## Exemplo

Usuario: "curso infra aula, modulo OPSVPS, aula Criando uma VPS na Hetzner. Gera README e HTML. No video ele usa Debian 12 e manager00; hoje vou usar Debian 13 e manager01."

Skill: localiza a pasta, gera README, declara aula original vs pratica atual, usa `decision-map`, aplica logos reais quando houver e roda checks.
