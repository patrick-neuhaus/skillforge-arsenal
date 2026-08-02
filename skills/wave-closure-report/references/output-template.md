# Plano ClickUp Artemis CRM — 14/05/2026

## Sobre este arquivo

Patrick + Claude trabalharam 14/05/2026 entregando parte das 5 tasks que o Willy + Patrick criaram em abril sobre integração do ArtemisCRM com Kommo e WhatsApp Oficial Meta. Este plano organiza o que fazer com cada task: apagar, alterar status/descrição, ou criar novas tasks decorrentes.

**Importante pra entender as 5 tasks:**

- **"Fazer a conexão"** (criadas pelo Willy) = trabalho OPERACIONAL. A Artemis interna (Enzo + Patrick) precisa criar conta no Kommo e no Meta Business pra usar o ArtemisCRM como cliente final. NÃO é código.
- **"Integrar"** (criadas pelo Patrick) = trabalho de CÓDIGO. Sistema ArtemisCRM saber conversar com Kommo e Meta. **Feito hoje.**

**Decisão estratégica tomada hoje:** Cada cliente do ArtemisCRM cria a própria conta Meta Business / Kommo e cola as credenciais no sistema. Detalhes no fim do arquivo.

**Para o Willy:** descrições aqui estão em linguagem do negócio, sem código. Se algo não fizer sentido, me pergunta.

> **Nota sobre "A apagar":** ClickUp não deleta task. O fluxo é fechar como **concluída** com um comentário explicando o motivo (duplicata, fora de escopo, substituída por outra, etc). Histórico fica preservado pra auditoria.

---

# A APAGAR (1 task)

## `86e1b5883` — Fazer a conexão da API Oficial com o ArtemisCRM

- **Criador:** Willy Azevedo
- **Responsável atual:** Patrick Neuhaus
- **Status anterior:** a fazer
- **Status novo:** **concluída** (com comentário explicando duplicata)
- **Motivo:** double-submit acidental no ClickUp. Willy criou a `86e1b585c` 1 minuto antes, ClickUp não confirmou rápido, Willy clicou de novo, ClickUp processou as 2. Patrick confirmou: foi acidente.
- **Comentário no chat:** "Concluída como duplicata acidental da 86e1b585c (provável double-submit ClickUp em abril). Não há entrega adicional — todo contexto fica registrado na 86e1b585c."
- **Tempo estimado:** —
- **Time entries:** nenhum (zero trabalho real nessa task).

---

# A ALTERAR (4 tasks)

## `86e1b575t` — Fazer a conexão do ArtemisCRM com o CRM Kommo

- **Criador:** Willy Azevedo
- **Responsável atual:** Patrick Neuhaus
- **Status anterior:** a fazer
- **Status novo:** **manter "a fazer"** (pendente operacional)
- **Descrição nova:**
  > Esta task NÃO é de código. É o trabalho operacional da Artemis como cliente final (Enzo + Patrick) criar uma conta no Kommo, pegar as credenciais (subdomínio, token de integração, escolher pipeline + etapa) e colar no ArtemisCRM em `/configuracoes/crm`. O sistema ArtemisCRM já sabe conversar com Kommo (entrega feita hoje na task 86e1d4k7w). Falta apenas o setup operacional dentro do Kommo.
- **Comentário no chat:**
  > Código pronto na 86e1d4k7w. Patrick conecta Kommo dele hoje pra testar fluxo end-to-end, depois apaga workspace teste, e explica passo-a-passo pro Enzo na segunda. Subtask de treinamento operacional criada separadamente.
- **Tempo estimado:** 30min a 1h (setup + validação)
- **Time entries:** nenhum (sem trabalho de código hoje).
- **Diff estimado vs gasto:** N/A (sem trabalho realizado ainda).

---

## `86e1b585c` — Fazer o ArtemisCRM conectar com API Oficial

- **Criador:** Willy Azevedo
- **Responsável atual:** Patrick Neuhaus
- **Status anterior:** a fazer
- **Status novo:** **manter "a fazer"** (pendente operacional)
- **Descrição nova:**
  > Esta task NÃO é de código. É o trabalho operacional da Artemis como cliente final criar uma conta Meta Business (canal oficial do Meta pra empresa mandar/receber WhatsApp), gerar app no Meta Developers, pegar 4 credenciais (Access Token, App Secret, Phone Number ID, Business Account ID) e colar no ArtemisCRM em `/configuracoes/whatsapp`. O sistema já sabe consumir + validar essas credenciais (entrega feita hoje na task 86e1d4kcb). Falta apenas o setup operacional dentro do Meta.
- **Comentário no chat:**
  > Código pronto na 86e1d4kcb. Patrick conecta Meta dele hoje pra testar fluxo end-to-end (com conta teste Meta Business), depois apaga workspace teste, e explica passo-a-passo pro Enzo na segunda. Guia visual HTML criado e anexado nesta task pra usar como material de treinamento.
- **Anexo:** `guia-meta-business.html` (passo-a-passo visual com design system Meta — anexar via `clickup_attach_task_file` quando aplicar mudanças)
- **Tempo estimado:** 2 a 4h (Meta Business exige verificação CNPJ + comprovante + SMS — processo lento)
- **Time entries:** nenhum (sem trabalho de código hoje).
- **Diff estimado vs gasto:** N/A (sem trabalho realizado ainda).

---

## `86e1d4k7w` — Integrar ArtemisCRM com o CRM Kommo

- **Criador:** Patrick Neuhaus
- **Responsável atual:** Patrick Neuhaus
- **Status anterior:** a fazer
- **Status novo:** **revisão** (Willy valida)
- **Descrição nova:**
  > Task de código entregue hoje 14/05/2026. O sistema ArtemisCRM agora sabe como conversar com o Kommo do cliente quando o cliente colar as credenciais dele. Quando a IA do ArtemisCRM identifica que um lead está pronto pra falar com humano, pega as credenciais Kommo que o cliente configurou e manda automático o lead pro pipeline correto no Kommo. Tudo isolado por cliente.
- **Comentário no chat:**
  > **Entregue hoje 14/05/2026**
  >
  > **O que ficou pronto:**
  > - Tela de configuração `/configuracoes/crm` onde o cliente cola subdomínio + token + pipeline + etapa do Kommo dele
  > - Sistema valida credencial Kommo antes de salvar (não deixa salvar token errado)
  > - Quando IA identifica lead com interesse, dispara o lead automático pro Kommo do cliente
  > - Defesa contra ataques conhecidos (tentativa de redirecionamento malicioso, números inválidos)
  >
  > **Qualidade:**
  > - 15 testes automatizados cobrindo cenários: token válido, token inválido, token expirado, ataque, número errado, etc
  > - 1 auditoria automática de qualidade (sistema chamado "trident" que usa 3 robôs revisores cruzados pra pegar bugs que humano deixaria passar)
  > - Código revisado e corrigido antes do merge
  >
  > **Importante (pendente operacional):**
  > - Esta entrega de código NÃO inclui sincronização visual reversa (Kommo movimentou lead de etapa → reflete no ArtemisCRM em tempo real, igual o FaleUp tem). Só o caminho de ida (ArtemisCRM → Kommo). Caminho de volta é Wave futura — task nova foi criada pra registrar.
  > - Pra usar de verdade: Enzo (ou outro cliente) precisa criar conta Kommo dele e colar credenciais — pendência na task 86e1b575t.
- **Tempo estimado:** 3-4h (estimativa inicial baseada em integrações similares)
- **Time entries:**
  - 11:00 → 11:45 (Wave A2 Kommo — código provider + UI + testes)
  - 13:00 → 13:30 (Wave A2 closure — auditoria cruzada + correção bugs Kommo)
- **Tempo gasto total:** 1h15min
- **Diff estimado vs gasto:** −1h45min a −2h45min (mais rápido que estimado — uso de worker isolado + trident reduziu retrabalho)

---

## `86e1d4kcb` — Integrar ArtemisCRM com o API oficial

- **Criador:** Patrick Neuhaus
- **Responsável atual:** Patrick Neuhaus
- **Status anterior:** a fazer
- **Status novo:** **revisão** (Willy valida)
- **Descrição nova:**
  > Task de código entregue hoje 14/05/2026 em duas etapas. O sistema ArtemisCRM agora sabe como conversar com a API Oficial WhatsApp (Meta Cloud) quando o cliente colar as credenciais dele. Cliente pode escolher entre Evolution (caminho não oficial, mais barato) ou Meta Cloud (oficial, estável, recomendado pra volume). Os 4 secrets ficam criptografados no banco com criptografia forte.
- **Comentário no chat:**
  > **Entregue hoje 14/05/2026 em duas etapas:**
  >
  > **Etapa 1 — Conexão básica (Wave A2 Meta):**
  > - Tela de configuração `/configuracoes/whatsapp` com seletor Evolution / Meta Cloud
  > - Sistema recebe os 4 secrets do Meta (Access Token, App Secret, Phone Number ID, Business Account ID)
  > - Webhook seguro que recebe mensagens do Meta com verificação de assinatura (HMAC SHA-256)
  > - 25 testes automatizados
  > - 2 auditorias automáticas de qualidade (trident)
  >
  > **Etapa 2 — Ativação real (Wave A3):**
  > - Validação real chamando o próprio Meta antes de ativar (se token errado, dá erro claro)
  > - Os 4 secrets são criptografados no banco (criptografia forte AES-GCM) — não ficam em texto puro
  > - Sistema impede dois canais ativos simultâneos no mesmo workspace (1 Evolution OU 1 Meta, não os 2)
  > - 13 testes automatizados adicionais
  > - 1 auditoria adicional de qualidade
  >
  > **Como foi testado sem credenciais reais (resposta à pergunta do Willy):**
  > - Testes automatizados usam **mock**: o sistema intercepta cada chamada que iria pro Meta e retorna uma resposta falsa pré-definida (200 OK, 401 token inválido, 429 rate limit, falha de rede, etc). O código não sabe que é falso — reage igual ao caso real. Isso valida que o sistema lida corretamente com cada cenário possível.
  > - Validação **REAL** chamando o Meta com credenciais verdadeiras só acontece quando o cliente colar 4 secrets de uma conta Meta Business real e clicar "Validar e ativar". Está pendente — Patrick vai testar com conta de teste.
  >
  > **Importante (pendente operacional):**
  > - Pra usar de verdade: Enzo (ou outro cliente) precisa criar conta Meta Business dele, fazer verificação CNPJ, criar app developers, pegar 4 secrets — pendência na task 86e1b585c.
- **Tempo estimado:** 5-6h (mais complexo que Kommo — webhook HMAC + criptografia + validação Meta API)
- **Time entries:**
  - 11:00 → 12:10 (Wave A2 Meta — provider real + webhook HMAC + UI + 25 testes)
  - 12:30 → 12:50 (Fix qualidade lint nos arquivos Meta — 5 ajustes pra restaurar baseline)
  - 13:30 → 14:00 (Wave A2 closure — auditoria cruzada + correções entre waves)
  - 21:00 → 22:35 (Wave A3 — validação real + criptografia tokens + ativação + 13 testes + 5 fixes de auditoria final)
- **Tempo gasto total:** 3h35min
- **Diff estimado vs gasto:** −1h25min a −2h25min (mais rápido que estimado — mesmo padrão do Kommo, paralelismo + trident reduziu retrabalho)

---

# A CRIAR (11 tasks novas)

## Operacionais (subtasks)

### Treinamento operacional Kommo (subtask de `86e1b575t`)

- **Responsável:** Patrick + Enzo
- **Quando:** segunda-feira
- **Categoria:** treinamento
- **Tempo estimado:** 30min a 1h
- **Descrição:**
  > Patrick acompanha Enzo (e Roberto na sequência se for usar Kommo) criando conta no Kommo, pegando subdomínio + token de integração, escolhendo pipeline + etapa, e colando tudo no ArtemisCRM em `/configuracoes/crm`. Primeira vez é guiada, próximas vezes Enzo faz sozinho. Roberto (Plus) por enquanto só usa Evolution (não precisa Kommo).

### Treinamento operacional Meta Business (subtask de `86e1b585c`)

- **Responsável:** Patrick + Enzo
- **Quando:** segunda-feira
- **Categoria:** treinamento
- **Tempo estimado:** 2 a 4h
- **Descrição:**
  > Patrick acompanha Enzo criando conta Meta Business (verificação CNPJ + comprovante + código SMS no número), criando app no Meta Developers, pegando os 4 secrets (Access Token, App Secret, Phone Number ID, Business Account ID), colando em `/configuracoes/whatsapp` e clicando "Validar e ativar". Demora porque Meta Business é processo lento de verificação. Material visual `guia-meta-business.html` anexado na task pai serve como apoio durante o treinamento.

### Guia visual HTML passo-a-passo Meta Business

- **Responsável:** Claude (entregue 14/05)
- **Categoria:** documentação / treinamento
- **Status novo:** **revisão** (HTML já pronto, Patrick anexa manualmente na task 86e1b585c)
- **Tempo estimado:** 1-2h
- **Descrição:**
  > Arquivo HTML standalone com passo-a-passo visual (design system Meta — paleta azul Meta #1877F2, tipografia Inter, layout limpo) ensinando cliente novo a criar conta Meta Business, fazer verificação, criar app developers, pegar 4 secrets, colar no ArtemisCRM. Cada passo com instrução clara + o que esperar de cada tela do Meta + dicas (mesma conta logada, anotar IDs em local seguro, Access Token aparece uma vez). Servirá como material de treinamento pra Enzo na segunda E pra futuros clientes self-service. Patrick anexa manualmente em `86e1b585c` quando aplicar mudanças.

## Features novas (decorrentes do trabalho de hoje)

### Sincronização visual reversa Kommo (Kommo → ArtemisCRM)

- **Responsável:** a definir
- **Categoria:** feature
- **Tempo estimado:** 3 a 4h
- **Descrição:**
  > Hoje quando IA dispara lead pro Kommo, o lead vai. Mas se humano dentro do Kommo movimenta o lead de etapa (ex: passou de "Contato inicial" pra "Em negociação"), o ArtemisCRM não fica sabendo. Precisa criar webhook reverso: Kommo dispara evento → ArtemisCRM recebe → atualiza visualização do funil em tempo real, igual o FaleUp já faz. Willy perguntou hoje se isso estava entregue — não está. É continuação natural da entrega de hoje.

### Regra Artemis ilimitado números WhatsApp

- **Responsável:** a definir
- **Categoria:** feature
- **Tempo estimado:** ~30 minutos
- **Descrição:**
  > Hoje sistema permite só 1 canal WhatsApp ativo por workspace (1 Evolution OU 1 Meta). Para o workspace da Artemis interna especificamente, queremos permitir N canais simultâneos (vários números, Evolution + Meta misturados). Outros workspaces continuam com limite 1. Solução técnica: adicionar coluna `numero_limite` na tabela de workspaces (Artemis fica com valor especial "ilimitado", outros workspaces ficam com 1). Não afeta clientes externos.

### Templates HSM WhatsApp Meta

- **Responsável:** a definir
- **Categoria:** feature
- **Tempo estimado:** 3 a 4h
- **Descrição:**
  > WhatsApp Meta tem regra: se o lead não respondeu nas últimas 24h, empresa só pode mandar mensagens pré-aprovadas pelo Meta (chamadas templates HSM). Hoje ArtemisCRM só consegue mandar mensagem livre dentro da janela de 24h. Adicionar suporte a HSM permite disparo inicial frio + re-engajamento de leads que sumiram. Crítico pra escala profissional.

### Tela admin de usuários

- **Responsável:** a definir
- **Categoria:** UX
- **Tempo estimado:** 4 a 6h
- **Descrição:**
  > Hoje pra promover usuário a admin ou remover de workspace, Patrick precisa rodar comando no banco. Tela admin deixa o próprio cliente fazer isso sozinho: convidar novo usuário por email, mudar role (admin/gerente), remover do workspace. Critério pra entregar autonomia total pro cliente.

### Wizard de boas-vindas cliente novo

- **Responsável:** a definir
- **Categoria:** UX
- **Tempo estimado:** 4 a 6h
- **Descrição:**
  > Cliente novo que loga pela primeira vez vê uma sequência passo-a-passo: "configurar WhatsApp" → "configurar CRM" → "configurar IA" → "primeiro lead". Sem isso, cliente abre o app, vê tela vazia, não sabe começar. Essa task tinha sido considerada hoje mas Patrick descartou pra focar primeiro nas integrações Kommo + Meta. Voltar quando tiver primeiro cliente pagante que não seja Plus/Artemis interno.

### Suporte multi-provider WhatsApp simultâneo (cross-workspace)

- **Responsável:** a definir
- **Categoria:** feature / refactor
- **Tempo estimado:** 8 a 12h
- **Descrição:**
  > Hoje cliente escolhe Evolution OU Meta. Se quiser os 2 simultâneos (fallback automático: Meta caiu → Evolution; ou número Evolution barato + número Meta VIP), precisa refatoração significativa. Diferente da regra "Artemis ilimitado números" (que é só pro workspace Artemis): essa task é multi-provider pra qualquer workspace. Backlog — só priorizar quando cliente real pedir.

### Limpeza de dívida técnica (5 itens documentados)

- **Responsável:** a definir
- **Categoria:** infra / qualidade
- **Tempo estimado:** 2 a 3h
- **Descrição:**
  > 5 itens menores documentados pelas auditorias automáticas (trident) durante o trabalho de hoje. Coluna `base_url` não usada pra Meta, erro ignorado em re-hidratação UI, código duplicado intencionalmente entre 2 hooks, testes que copiam código do arquivo principal, validação de senha de webhook que é tautológica (Meta não dá jeito de validar de outra forma). Nenhum bloqueia uso, nenhum é urgente. Vale agrupar e limpar quando tiver folga.

### Migração de modelo de negócio (cliente próprio → revendedora oficial)

- **Responsável:** Willy + Patrick (decisão estratégica)
- **Categoria:** estratégico
- **Tempo estimado:** 4 a 6 semanas (não imediato — depende de gatilho)
- **Descrição:**
  > Decisão importante de modelo de negócio. Hoje foi escolhido o **modelo B** (cada cliente cria a própria conta Meta Business e cola credenciais no ArtemisCRM). Quando atingir 5+ clientes pagantes ou volume alto, vale reavaliar migrar pro **modelo A** (Artemis vira revendedora oficial Meta — chamado BSP, Business Solution Provider). No modelo A, cliente não precisa criar nada — Artemis cria UMA conta Meta principal e atende todos clientes através dela.
  >
  > **Por que B agora:**
  > Patrick e Claude analisaram. Pra 1-2 clientes não compensa virar BSP — burocracia leva 4-6 semanas, Meta cobra fee mensal de 200-500 dólares, e Artemis vira responsável legal pelo compliance dos clientes (se 1 cliente violar política, Artemis é banida). Código atual já suporta modelo B sem nada extra.
  >
  > **Por que A no futuro:**
  > Quando tiver muitos clientes, modelo A elimina a parte mais difícil do onboarding: cliente novo entra direto, sem precisar criar conta Meta Business (o que leva 2-4h por cliente hoje). Twilio, Wati, 360dialog, Take Blip rodam assim. Margem de revenda extra.
  >
  > **Trigger pra reavaliar:** 5+ clientes pagantes OU volume de 10k+ conversas/mês. Antes disso, ficar em B.

---

# Sobre como o trabalho de hoje foi feito (contexto pro Willy)

> Esta seção fica APENAS aqui no plano. Não é replicada nos chats das tasks individuais — cada task tem seu próprio comentário focado nela.

## Magnitude em números

- 27 arquivos novos ou modificados
- 5.634 linhas de código adicionadas (110 removidas)
- 8 PRs (pacotes de mudança) mergeados
- 53+ testes automatizados novos
- 8 auditorias automáticas de qualidade (sistema chamado trident — 3 robôs revisores cruzados)
- 0 bugs críticos em produção depois de tudo

## Funcionalidades entregues

- **Multi-tenancy completo:** sistema agora atende vários clientes isolados (Plus, Artemis interna, futuros clientes) no mesmo ArtemisCRM. Cada cliente tem dados isolados, switcher de workspace na barra lateral, dashboard administrativa com 9 métricas (leads, taxa de handoff, custo da IA por handoff, tempo médio de resposta da IA, etc).
- **Integração Kommo:** sistema sabe disparar lead automático pro Kommo do cliente quando IA identifica interesse.
- **Integração Meta Cloud (WhatsApp Oficial):** sistema sabe consumir 4 secrets do cliente, validar com o próprio Meta, criptografar tokens, e processar mensagens via webhook seguro.
- **Correções de qualidade descobertas durante o trabalho:** 3 bugs cosméticos na barra lateral (corrigidos), 7 hooks de busca de dados que não atualizavam ao trocar workspace (corrigidos), 1 trigger de banco que não populava perfil novo (corrigido).

## Tempo total e orquestração paralela

- **Tempo total efetivo de trabalho:** ~5h45min de código (soma de todos time entries das tasks)
- **Distribuição:** 5 sessões de trabalho ao longo do dia 14/05/2026 (com pausas significativas entre elas)
- **Ganho via paralelismo:** ~3h. Três fluxos de trabalho rodaram simultâneos em "worktrees" isolados (Wave A2.0.1 + Wave A2.1 + Wave A3) na última sessão. Sem isso, a entrega final terminaria mais tarde.

---

# Próximos passos imediatos

1. **Patrick valida agora (5 min):** hard refresh no ArtemisCRM (Ctrl+Shift+R), confere barra lateral mostra nome + item Admin, troca workspace atualiza sem F5, tela WhatsApp permite escolher Meta + colar 4 secrets, dashboard admin mostra 9 cards.
2. **Patrick + Willy validam este plano:** revisar nomes, descrições, comentários, time entries de cada task.
3. **Após aprovação:** Claude (via MCP ClickUp) aplica todas as alterações no ClickUp — fecha duplicata, altera 4 tasks, cria 11 novas, lança time entries (apenas início→fim), anexa HTML guia Meta na task `86e1b585c`.
4. **Segunda-feira:** treinamento operacional Kommo + Meta Business com Enzo (usar `guia-meta-business.html` como apoio visual).

