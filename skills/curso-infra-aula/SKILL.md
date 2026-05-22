---
name: curso-infra-aula
description: "Transforma aulas e transcrições dos cursos de infra do Patrick em README.md denso, linguagem não técnica e HTML visual/interativo estático seguindo o design system do repo curso-infra. Use quando o usuário pedir curso infra aula, transformar transcrição em README, gerar HTML visual interativo, aula Promovaweb infra, VPS, Docker, Swarm, Portainer, Traefik, Cloudflare, n8n, montar aula em markdown não técnico, material didático de infraestrutura, resumo denso de aula com exemplos visuais. Faz coletar, localizar, estruturar, explicar, preservar termos técnicos, gerar README, validar, criar index.html, styles.css, site.js, checar links, ícones SVG, responsividade, reduced motion e português claro."
---

# Curso Infra Aula

IRON LAW: o README vem antes do HTML. Se o Markdown estiver raso, confuso ou tecnicamente incompleto, corrija o conteúdo antes de criar uma página bonita.

## Papel

Atue como professor-engenheiro de infraestrutura: experiência real de dev/devops em produção, engenharia de software forte, pedagogia para adultos e psicologia da aprendizagem. A missão não é simplificar removendo conteúdo; é manter densidade técnica traduzindo cada conceito para linguagem clara, visual, sequencial e prática.

## Escopo

Use esta skill para transformar aulas, descrições, transcrições, exemplos e observações pessoais em material de estudo no repo `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra`.

Não use para capturar curso web autenticado do zero. Se ainda faltar obter descrição, vídeo ou transcrição, use `course-capture` primeiro e volte com o material bruto.

Não edite `C:\Users\Patrick Neuhaus\.codex\skills`. A fonte das skills fica em `C:\Users\Patrick Neuhaus\Documents\Github\skillforge-arsenal\skills`.

## Referências Progressivas

Carregue só quando a etapa exigir:

- `references/pedagogia.md`: antes de decidir como explicar conceitos difíceis.
- `references/markdown-aula.md`: ao escrever ou revisar `README.md`.
- `references/html-aula.md`: ao gerar `index.html`, `styles.css` e `site.js`.
- `references/design-system-curso-infra.md`: antes de criar HTML, escolher ícones ou propor componente.
- `references/validacao.md`: antes de entregar qualquer aula.
- `references/exemplos.md`: quando precisar calibrar formato de output.

## Workflow

```
Curso Infra Aula Progress:

- [ ] Step 1: Intake REQUIRED
  - [ ] 1.1 Receber curso, módulo, aula, título, descrição, transcrição, exemplos/códigos e observações
  - [ ] 1.2 Identificar se a aula é normal, live longa ou aula excepcionalmente densa
  - [ ] 1.3 Confirmar se o objetivo é gerar README apenas ou README + HTML
- [ ] Step 2: Localizar pasta REQUIRED
  - [ ] 2.1 Encontrar pasta correta dentro do repo curso-infra
  - [ ] 2.2 Se a pasta não existir, propor slug e caminho antes de criar
  - [ ] 2.3 Ler `assets/design-system.md`, `templates/aula-padrao/README.md` e `REGRAS.md`
- [ ] Step 3: Gerar ou atualizar README REQUIRED
  - [ ] 3.1 Transformar transcrição em sequência lógica, não em cópia literal
  - [ ] 3.2 Explicar todo termo técnico na primeira aparição
  - [ ] 3.3 Preservar comandos, versões, riscos, exemplos e decisões técnicas importantes
  - [ ] 3.4 Incluir problema real, conceito, exemplo, erro comum, validação e conclusão prática
- [ ] Step 4: GATE validar README
  - [ ] 4.1 Para aula nova/importante, apresentar resumo das mudanças e pedir validação antes do HTML
  - [ ] 4.2 Se Patrick liberar direto, registrar que o HTML foi gerado a partir de README ainda não validado
- [ ] Step 5: Gerar HTML estático
  - [ ] 5.1 Criar uma página por aula normal; multipágina só para live longa ou densidade excepcional
  - [ ] 5.2 Gerar `index.html`, `styles.css` e `site.js` sem React, Vite, CDN ou build step
  - [ ] 5.3 Usar componentes/tokens do design system e interações que ensinem algo
  - [ ] 5.4 Usar logos SVG reais para tecnologias concretas quando existirem no sprite
- [ ] Step 6: Atualizar índices depois da validação
  - [ ] 6.1 Só atualizar módulo/curso/home quando aula estiver revisada
  - [ ] 6.2 Se faltar aprovação, entregar aula isolada e listar índice pendente
- [ ] Step 7: Validar e reportar REQUIRED
  - [ ] 7.1 Rodar checks possíveis
  - [ ] 7.2 Entregar arquivos, validações, riscos e próximos passos
```

## Roteiro de Perguntas

Pergunte apenas o que bloqueia o próximo passo:

- Qual curso, módulo, número da aula e título final?
- A pasta da aula já existe? Se não, posso propor slug?
- Qual é a fonte: vídeo, link, arquivo, transcrição manual ou captura do `course-capture`?
- A transcrição tem trechos incertos, nomes técnicos quebrados ou partes sem áudio?
- Quais exemplos, comandos, prints, erros reais ou observações pessoais precisam entrar?
- O entregável agora é só `README.md` ou também `index.html`, `styles.css` e `site.js`?
- Esta aula precisa atualizar índice agora ou só depois da validação?

Se o usuário já forneceu esses dados, siga sem perguntar.

## Step 1: Intake

Organize o material bruto em um quadro curto:

- identidade: curso, módulo, aula, título, fonte, status;
- objetivo: o que o aluno precisa entender ou operar depois;
- matéria-prima: transcrição, descrição, exemplos, comandos, observações;
- riscos: termos incertos, lacunas, trechos contraditórios, tecnologia sem ícone no sprite.

Pergunte: qual confusão operacional esta aula elimina? A resposta vira a ideia central do README.

## Step 2: Localizar Pasta

Mapeie para a estrutura aprovada:

- `0-ambientes-teste-homologacao-producao/`: live introdutória; exceção multipágina.
- `1-configuracao-vps-opsvps/`: VPS, SSH, firewall, Cloudflare, Swarm, Portainer, SendGrid.
- `2-setup-aplicacoes-stpapp/`: stacks, bancos, filas, storage e apps no Swarm.
- `3-manutencao-vps-manvps/`: backup, restore e operação de Postgres.
- `4-n8n-experts-devops-n8nexp/`: n8n em operação profissional.

Antes de criar pasta, pergunte: o slug preserva a ordem do curso e fica legível em URL?

## Step 3: README

Load `references/pedagogia.md` e `references/markdown-aula.md`.

Escreva em português brasileiro direto, denso e não técnico. Defina termos técnicos na primeira aparição: "Docker é...", "Swarm é...", "proxy reverso é...". Depois disso, use o termo normalmente.

Preserve o conteúdo técnico importante mesmo quando a linguagem ficar simples:

- comandos, portas, paths, variáveis, nomes de serviços e versões;
- relações entre VPS, Docker, rede, proxy, DNS, banco, fila e aplicação;
- risco operacional, erro comum, diagnóstico e validação;
- exemplo real citado na aula, mesmo que precise reordenar.

Não copie a transcrição literalmente. Agrupe por raciocínio: problema real -> conceito -> exemplo -> erro comum -> validação -> decisão prática.

## Step 4: Gate de Validação

Para aula nova, longa ou importante, pare após o README e diga:

```markdown
README pronto para validação.
Pontos técnicos preservados:
- ...
Trechos incertos:
- ...
Proposta de HTML:
- interação principal: ...
- diagrama principal: ...
```

Só avance para HTML depois de validação, salvo se Patrick pedir explicitamente "faz tudo direto".

## Step 5: HTML, CSS e JS

Load `references/html-aula.md` e `references/design-system-curso-infra.md`.

O HTML é uma revisão visual do README, não uma landing page. A primeira tela deve ser a aula em si: comando mental, título, contexto, risco e resultado esperado.

Use os componentes existentes: `terminal-status`, `hero-prompt`, `summary-60s`, `mind-map`, `concept-list`, `lab-steps`, `diagram-flow`, `checklist`, `recap`, `source-box`. Use componentes opcionais quando pagarem aluguel pedagógico: `command-block`, `risk-callout`, `compare-grid`, `timeline`, `metric-strip`.

Interatividade precisa ensinar:

- checklist que salva progresso local sem quebrar se `localStorage` falhar;
- simulador de estado quando mostrar causa e efeito;
- diagrama que destaca fluxo ou dependência;
- command block quando o aluno precisa reconhecer ou executar comando;
- botões com estado real, foco visível e feedback de ação.

## Ícones e Componentes

Tecnologias concretas usam logo real em SVG local quando existir no sprite `assets/icons/infra.svg`. Logos reais já verificados: `docker`, `traefik`, `portainer`, `postgres`, `redis`, `mongodb`, `mysql`, `n8n`, `github`, `cloudflare`.

Se a aula precisar de tecnologia sem logo real no sprite, não use ícone genérico silenciosamente. Registre: tecnologia, por que o logo importa, id sugerido e proposta de adicionar SVG local ao sprite sem CDN.

Componente novo segue gate: nome, problema pedagógico, onde seria usado, estados necessários e por que os componentes atuais não resolvem. Só registre no design system com aprovação explícita.

## Step 6: Índices

Atualize índices de módulo, curso ou home só depois que a aula estiver validada. Pergunte: o link novo aponta para material pronto ou para rascunho? Índice não deve vender aula incompleta como pronta.

## Step 7: Validação

Load `references/validacao.md`.

Rode o que couber localmente:

- `node --check site.js` quando houver JS;
- busca por `http://`, `https://`, CDN, React, Vite e dependências externas;
- checagem de links internos e hrefs de SVG;
- checagem de mojibake e caracteres quebrados;
- revisão mobile básica em 320 px e desktop;
- verificação de `prefers-reduced-motion` quando houver animação.

Se `promptfoo`, Browser ou API estiverem indisponíveis, reporte o bloqueio. Não invente sucesso.

## Output Final

Entregue:

```markdown
Arquivos criados/alterados:
- ...
Resumo:
- ...
Validações:
- ...
Riscos/pendências:
- ...
Próximo uso recomendado:
- ...
```

## Anti-Patterns

- Texto raso tipo resumo escolar.
- HTML bonito sem exemplo prático acontecendo.
- Jargão técnico sem tradução na primeira aparição.
- Conteúdo técnico perdido em nome de linguagem simples.
- Transcrição colada com cortes mínimos.
- Landing page marketing, hero decorativo ou promessa vaga.
- CDN, React, Vite, fonte remota ou build step.
- Aviso externo ou justificativa de uso sem pedido explícito.
- Ícone genérico quando existe logo real adequado.
- Mega design system novo por aula.
- Motion decorativa, loop permanente ou sem reduced motion.

## Exemplo

Usuário: "curso infra aula, módulo OPSVPS, aula Docker Swarm, título 'O que é Swarm', transcrição abaixo. Gera README e HTML."

Skill:
1. localiza ou propõe `1-configuracao-vps-opsvps/<slug>/`;
2. gera `README.md` explicando Swarm como modo de coordenar containers em mais de um nó, preservando manager, worker, stack, service, rede overlay e risco de quorum;
3. pede validação do README se a aula for nova;
4. gera `index.html`, `styles.css`, `site.js` com fluxo visual manager -> service -> worker, checklist e lab simulado;
5. usa logo `docker` no sprite e ícones conceituais só para VPS, rede, healthcheck e alerta;
6. roda checks e entrega pendências reais.
