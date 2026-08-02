---
name: app-blueprint-html
description: "Gerar, criar, montar, analisar, revisar, validar e verificar HTML blueprint e2e ideal de como um app deveria funcionar a partir de repo, UI, docs e contexto do Patrick. Use quando pedir: gerar blueprint HTML, fluxo ideal do app, como deveria funcionar, pipeline e2e perfeito, mapa de jornada, especificacao visual em HTML, documentar comportamento esperado, alinhar app atual com visao ideal. Classifica evidencias e pendencias em HTML autocontido estilo pipeline-supply-mep. Diferencie de diagnostico-app-cliente: aqui nao lista bugs; descreve o funcionamento desejado."
---

# App Blueprint HTML

IRON LAW: O app atual e evidencia, nao autoridade. Nunca transforme bug, workaround ou tela quebrada em requisito ideal; classifique cada afirmacao como `confirmado pelo Patrick`, `inferido do codigo/UI/docs` ou `pendente de validacao`.

## Modes

| Mode | Quando | Output |
|---|---|---|
| `--generate` default | Repo/app atual + contexto | HTML autocontido do blueprint e2e ideal |
| `--outline` | Contexto incompleto ou discovery inicial | Estrutura e pendencias antes do HTML |
| `--review` | HTML blueprint existente | Findings sobre evidencia, lacunas e aderencia ao formato |

## Workflow

```
App Blueprint HTML Progress:

- [ ] Step 1: Intake e escopo REQUIRED
  - [ ] 1.1 Identificar repo/app, docs, contexto do Patrick e output path
  - [ ] 1.2 Definir produto, usuario principal e fluxo e2e alvo
  - [ ] 1.3 Separar anti-escopo: bugs, backlog tecnico, implementacao
  - [ ] GATE: se nao ha repo/docs/contexto suficiente, entregar outline e perguntas
- [ ] Step 2: Coleta de evidencias REQUIRED
  - [ ] 2.1 Ler README, docs, rotas, componentes principais e dados mockados/reais
  - [ ] 2.2 Se houver app rodando ou screenshots, observar UI como evidencia secundaria
  - [ ] 2.3 Extrair entidades, atores, estados, automacoes, integracoes e regras
  - [ ] 2.4 Registrar evidencias em matriz com origem e confianca
- [ ] Step 3: Sintese do app ideal BLOCKING
  - [ ] 3.1 Reconstituir o fluxo e2e perfeito do ponto de vista do usuario
  - [ ] 3.2 Resolver contradicoes priorizando Patrick > docs > UI > codigo
  - [ ] 3.3 Marcar cada afirmacao com uma classe de evidencia
  - [ ] GATE: nao gerar HTML se houver contradicao central sem pendencia explicita
- [ ] Step 4: Gerar HTML REQUIRED
  - [ ] 4.1 Consulte `references/html-blueprint-template.md` para estrutura visual
  - [ ] 4.2 Criar HTML autocontido com CSS inline e sem dependencias externas
  - [ ] 4.3 Mostrar fluxo em secoes numeradas, timeline, tabelas e badges de evidencia
  - [ ] 4.4 Incluir pendencias de validacao sem transformar em bug report
- [ ] Step 5: Validacao final BLOCKING
  - [ ] 5.1 Rodar checklist de pre-entrega
  - [ ] 5.2 Conferir que nenhum bug foi citado como bug
  - [ ] 5.3 Entregar path do HTML e resumo das principais pendencias
```

## Step 1: Intake e escopo

Pergunte no maximo 3 coisas se faltarem dados:
- Qual repo/app devo ler?
- O blueprint e para qual usuario e fluxo principal?
- Existe contexto do Patrick que vence o codigo atual?

Se o usuario passar apenas repo, infira o fluxo principal pela estrutura, mas marque como `pendente de validacao` quando nao houver evidencia forte. Se ele passar docs ou conversa, trate falas do Patrick como fonte de maior autoridade.

## Step 2: Coleta de evidencias

Monte uma matriz antes de escrever narrativa:

| Afirmacao | Classe | Fonte | Confianca |
|---|---|---|---|
| Usuario cria orcamento antes de enviar proposta | confirmado pelo Patrick | briefing de 2026-05-19 | alta |
| Dashboard mostra pedidos por status | inferido do codigo/UI/docs | `src/pages/Dashboard.tsx` | media |
| Integracao com ERP dispara apos aprovacao | pendente de validacao | nome de env var sem fluxo claro | baixa |

Classes permitidas:
- `confirmado pelo Patrick`: veio de instrucao direta, briefing, conversa ou doc explicitamente aprovado.
- `inferido do codigo/UI/docs`: apareceu no repo, UI, README, schema, seed, rota, componente ou teste.
- `pendente de validacao`: hipotese necessaria para fechar o e2e, mas sem fonte suficiente.

Pergunte: "Essa afirmacao esta comprovada, apenas sugerida, ou e uma lacuna que precisa de Patrick?" Se for apenas sugerida, nao promova para confirmado.

## Step 3: Sintese do app ideal

Reconstrua o fluxo ideal como comportamento esperado, nao como diagnostico:
1. Entrada do usuario: quem faz o que, com quais dados.
2. Processamento: validacoes, automacoes, IA, integracoes e regras.
3. Persistencia: entidades, status, historico e auditoria.
4. Saida: telas, notificacoes, relatorios, aprovacoes ou proximas acoes.
5. Estados: vazio, carregando, sucesso, erro recuperavel e permissao negada.

Quando o codigo contradiz a visao ideal, escreva a versao ideal e marque a base como `pendente de validacao` ou `confirmado pelo Patrick`. Nao mencione "bug", "quebrado", "erro atual" ou "hoje nao funciona" no HTML final.

## Step 4: HTML blueprint

Consulte `references/html-blueprint-template.md` quando for gerar o arquivo. Use o HTML `supply-mep-paralelo/docs/pipelines/pipeline-supply-mep.html` como referencia de densidade: hero curto, legenda, secoes numeradas, timeline, cards compactos, tabelas comparativas e footer com data.

Regras do HTML:
- Arquivo unico `.html`, com CSS inline e sem assets externos.
- Portugues brasileiro.
- Titulo explicito: `[Nome do app] - Como deveria funcionar`.
- Badges de evidencia em cada bloco relevante.
- Secao "Pendencias de validacao" separada, sem linguagem de bug.
- Nada de stack trace, issue list, severidade, culpado ou fix tecnico.

## Anti-Patterns

- **Diagnostico disfarçado**: listar problemas atuais, bugs, severidade ou fixes. Esta skill descreve o alvo ideal; diagnostico fica para skill irma.
- **Codigo como verdade final**: assumir que a tela atual e o produto certo. O codigo pode estar incompleto, legado ou errado.
- **Afirmacao sem classe**: escrever requisito sem badge de evidencia. Isso mistura certeza com palpite.
- **HTML decorativo demais**: hero gigante, marketing copy, gradiente generico ou card soup. O artefato e operacional, denso e escaneavel.
- **Perguntas infinitas antes de produzir**: se ha evidencia suficiente, gere o blueprint e marque lacunas como pendentes.
- **Template rigido**: forcar secoes que nao combinam com o app. Preserve o formato, adapte a taxonomia.

## Pre-Delivery Checklist

- [ ] `SKILL.md` da skill foi seguido e o HTML final e autocontido.
- [ ] Cada afirmacao substantiva tem classe de evidencia.
- [ ] O app atual aparece como evidencia, nao como autoridade.
- [ ] Nenhum bug, workaround ou falha atual foi narrado como bug.
- [ ] Fluxo e2e cobre entrada, processamento, persistencia, saida e estados.
- [ ] Pendencias de validacao estao agrupadas e acionaveis.
- [ ] HTML abre localmente sem build, rede ou dependencia externa.
- [ ] Visual segue densidade operacional do exemplo `pipeline-supply-mep.html`.

## Example: input -> output

**Input:** "Use `C:/apps/crm-cliente`, o app deveria cobrir lead -> proposta -> aprovacao -> onboarding. Gera o HTML como deveria funcionar."

**Output resumido:**

```html
<section class="block">
  <div class="block-head">
    <span class="step-n">2</span>
    <h2>Proposta comercial</h2>
    <p class="desc"><span class="badge confirmed">confirmado pelo Patrick</span></p>
  </div>
  <div class="timeline">
    <div class="item">
      <div class="head">
        <h3>Consultor monta proposta a partir do lead qualificado</h3>
        <span class="badge inferred">inferido do codigo/UI/docs</span>
      </div>
      <div class="body">O sistema reaproveita dados do lead, aplica regras de precificacao e gera uma proposta revisavel antes do envio.</div>
    </div>
  </div>
</section>
```

## Integration

- `diagnostico-app-cliente`: skill irma para diagnosticar bugs e gaps atuais. Use depois do blueprint quando o objetivo for comparar ideal vs realidade.
- `product-discovery-prd`: use antes quando ainda falta problema, persona ou escopo.
- `ux-audit`: use depois quando Patrick pedir auditoria de usabilidade do fluxo real.
- `sdd`: use depois se o blueprint virar especificacao tecnica de implementacao.

## When NOT to use

| Situacao | Use em vez disso |
|---|---|
| Quer achar bugs e recomendar fixes | `diagnostico-app-cliente` quando existir, ou `trident`/`ux-audit` conforme alvo |
| Quer PRD de produto novo sem repo | `product-discovery-prd` |
| Quer implementar o fluxo | `sdd` |
| Quer deck comercial | `project-slide-maker` ou `sales-enablement` |
