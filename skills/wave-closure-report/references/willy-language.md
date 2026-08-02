# Willy Language — wave-closure-report

Tradução técnico → comercial pro plano fim-de-wave. Audience: Willy Azevedo (mentor/chefe Patrick, comercial, não-dev).

## Princípios

1. **Direto, fatos, sem jargão.** Stack só inevitável.
2. **O que aquele código FAZ pro negócio** > como foi feito.
3. **Termo técnico OK se traduzido inline** na primeira menção.
4. **Linguagem PT-BR informal Patrick** (NÃO formal corporativo).

## Glossário técnico → comercial

| Técnico | Comercial Willy |
|---------|-----------------|
| API REST endpoint | "tela de configuração", "interface do sistema" |
| JWT validation | "validação de credencial" |
| Webhook | "canal de aviso automático" |
| HMAC SHA-256 | "verificação de assinatura segura" |
| AES-GCM encryption | "criptografia forte" |
| Token expiry check | "verificação se credencial venceu" |
| Race condition | "conflito quando duas coisas acontecem ao mesmo tempo" |
| Migration (DB) | "atualização da estrutura de banco" |
| Refactor | "limpeza de código" |
| Provider/adapter | "conexão entre sistemas" |
| Multi-tenant | "vários clientes isolados no mesmo sistema" |
| RLS policy | "regra de quem pode ver o quê" |
| Mock/stub testing | "intercepta a chamada e retorna resposta falsa pra testar sem custo real" |
| Trident audit | "sistema de 3 robôs revisores cruzados que pega bugs que humano deixa passar" |
| Worktree paralelo | "ambientes de trabalho separados fisicamente pra evitar conflito de arquivos" |
| Lint baseline | "padrão de qualidade do código" |
| Build verde | "código compila sem erro" |
| HSM template | "mensagem pré-aprovada pelo Meta" (no contexto WhatsApp) |
| BSP (Business Solution Provider) | "revendedora oficial Meta" |

## Pattern descrição por task A Alterar

Cada task tem 4 blocos no comentário do chat:

### 1. O que era

Contexto curto da task original (1-2 frases).

> "Esta task NÃO é de código. É o trabalho operacional da Artemis como cliente final criar uma conta Meta Business..."

### 2. O que ficou pronto

Lista funcionalidades entregues. Sem stack.

> - Tela de configuração `/configuracoes/whatsapp` onde cliente cola 4 credenciais
> - Sistema valida credencial Meta antes de salvar (não deixa salvar token errado)
> - Webhook seguro que recebe mensagens com verificação de assinatura

### 3. Qualidade

Testes + auditorias. trident sempre traduz:

> - 25 testes automatizados cobrindo cenários
> - 2 auditorias automáticas de qualidade (sistema chamado "trident" — 3 robôs revisores cruzados pra pegar bugs que humano deixaria passar)

### 4. Pendências operacionais

O que falta pra usar de verdade. Refer task operacional separada.

> - Pra usar de verdade: Enzo precisa criar conta Meta Business dele, pegar 4 secrets — pendência na task 86e1b585c.

## Como explicar paralelismo (seção "Sobre como o trabalho foi feito")

Wall clock real é confuso (pausas inflam). Sempre falar de tempo efetivo + sessões + ganho via paralelismo.

✅ **Correto:**
> "Tempo total efetivo: ~4h em 5 sessões. Wave A2.0.1, A2.1 e A3 rodaram paralelas em 'worktrees' isolados (ambientes de trabalho separados fisicamente pra evitar conflito de arquivos). Sem isso, terminaria 01h da manhã. Economia de ~3h em wall-clock graças à orquestração paralela."

❌ **Errado:**
> "Trabalho começou 11h e terminou 22h35 (wall clock 11h35)" — inflado por almoço, pausas, etc.

## Como explicar trident (auditoria de qualidade)

Sempre primeira menção:
> "auditoria automática de qualidade (sistema chamado 'trident' que usa 3 robôs revisores cruzados pra pegar bugs que humano deixaria passar)"

Menções posteriores no mesmo documento:
> "auditoria trident"

## Como explicar mock vs real testing

Willy perguntou "como testou sem credenciais reais" — frase padrão:

> "Testes automatizados usam **mock**: o sistema intercepta cada chamada que iria pro Meta e retorna uma resposta falsa pré-definida (200 OK, 401 token inválido, 429 rate limit, etc). O código não sabe que é falso — reage igual ao caso real. Isso valida que sistema lida corretamente com cada cenário possível."

> "Validação REAL chamando o Meta com credenciais verdadeiras só acontece quando cliente colar 4 secrets reais e clicar 'Validar e ativar'."

## Convenções Patrick voice

Esperar do Patrick (NÃO escrever assim no plano — plano é pro Willy formal-ish):

- **TUDO MAIÚSCULAS** = aprovação enfática (NÃO confronto)
- **Typos sem correção** = velocidade > precisão ortográfica
- **Gírias:** "vc", "ne", "pq", "tbm", "fdp", "fodase"
- **Caveman mode opcional** quando técnico denso
- **Linguagem informal direta** PT-BR — esperar dele, não imitar no plano final

Plano fim-de-wave é PT-BR informal mas COERENTE — sem typos, sem gírias pesadas. Tom Patrick mas registrado.

## Como estruturar comentário pro chat

Markdown ClickUp suporta. Pattern:

```markdown
**Entregue [data]**

**O que ficou pronto:**
- bullet 1
- bullet 2

**Qualidade:**
- N testes automatizados
- N auditorias trident

**Importante (pendente operacional):**
- pendência 1 (ref task X)
- pendência 2
```

## Anti-padrões linguagem

1. "Implementamos um middleware JWT" → "Sistema valida credencial antes de aceitar"
2. "Refatoramos o provider pattern" → "Limpamos o código de conexão entre sistemas"
3. "Race condition resolvida via mutex" → "Conflito quando duas coisas aconteciam ao mesmo tempo resolvido"
4. "RLS policies aplicadas" → "Regras de quem vê o quê configuradas"
5. "AES-GCM encryption no token" → "Token criptografado forte no banco — não fica em texto puro"
6. Inglês desnecessário → tudo que tem PT-BR claro, usar PT-BR
