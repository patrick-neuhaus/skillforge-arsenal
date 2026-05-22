# Design System Curso Infra

Load antes de criar HTML, escolher icones, desenhar interacao ou propor componente.

## Fonte Local

Leia sempre no repo alvo:

- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\assets\design-system.md`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\templates\aula-padrao\index.html`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\templates\aula-padrao\styles.css`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\templates\aula-padrao\site.js`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\REGRAS.md`

Este arquivo e resumo operacional. Se houver conflito, o design system do repo vence.

## Direcao Visual

- Neon dark dev.
- Terminal escuro, monospace local, densidade alta.
- Verde neon para acao e progresso.
- Ciano para rede, caminho, link e conexao.
- Ambar para atencao.
- Vermelho para falha, risco e bloqueio.
- Sem gradiente generico, orb, bokeh, blob, landing page ou hero de marketing.

## Tokens Essenciais

Use os tokens do template:

- `--bg`, `--surface`, `--surface-2`, `--line`;
- `--text`, `--text-soft`, `--muted`, `--muted-dim`;
- `--accent`, `--accent-2`, `--warning`, `--danger`, `--ok`, `--focus`;
- `--space-1` ate `--space-16`;
- `--page-pad`, `--panel-pad`, `--section-gap`;
- `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-teach`.

Texto longo usa `--text` ou `--text-soft`; `--muted-dim` e so metadado discreto.

## Componentes

Obrigatorios na aula normal:

- `page-shell`;
- `terminal-status`;
- `hero-prompt`;
- `summary-60s`;
- `mapa-didatico`;
- `concept-list`;
- `lab-steps`;
- `diagram-flow`;
- `checklist`;
- `recap`;
- `source-box`.

Opcionais:

- `command-block`;
- `risk-callout`;
- `compare-grid`;
- `glossary-inline`;
- `timeline`;
- `metric-strip`;
- `original-vs-current`;

## Mapa Didatico

Toda aula precisa de um mapa didatico principal, mas o tipo muda conforme o raciocinio:

- `decision-map`: decisao operacional, tradeoff, versao, preco, regiao, SSH, backup, nome, plano, habilitar/desabilitar recurso.
- `mind-map`: relacao simples de conceitos ao redor de um tema.
- `concept-map`: dependencia, contraste ou relacao nomeada.
- `diagram-flow`: sequencia, topologia, pipeline, rede ou causa e efeito.

Regra: aulas de VPS, provedor, Docker, Swarm, seguranca, backup, DNS, deploy e operacao quase sempre comecam em `decision-map`, porque o aluno precisa escolher e assumir consequencia.

Limite: uma aula tem um unico mapa principal. Diagramas auxiliares sao permitidos depois, desde que tenham funcao estreita e diferente: fluxo de rede, custo, deploy, backup, logs ou comparacao.

## Icones

Sprite unico: `assets/icons/infra.svg`.

Exemplo para aula dentro de `modulo/aula/`:

```html
<svg class="icon" aria-hidden="true">
  <use href="../../assets/icons/infra.svg#docker"></use>
</svg>
```

Calcule o caminho relativo a partir do arquivo HTML final. Aula em pasta de modulo geralmente usa `../../assets/icons/infra.svg#id`; pagina de modulo usa `../assets/icons/infra.svg#id`.

IDs uteis ja previstos: `docker`, `container`, `volume`, `network`, `vps`, `dns`, `firewall`, `proxy`, `traefik`, `portainer`, `postgres`, `redis`, `mongodb`, `mysql`, `queue`, `worker`, `webhook`, `api`, `n8n`, `logs`, `env`, `backup`, `rollback`, `healthcheck`, `monitor`, `alert`, `lock`, `unit-test`, `integration-test`, `mock`, `sandbox`, `homolog`, `production`, `gate`, `github`, `cloudflare`.

Logos reais ja verificados contra Simple Icons:

- `docker`
- `traefik`
- `portainer`
- `postgres`
- `redis`
- `mongodb`
- `mysql`
- `n8n`
- `github`
- `cloudflare`

Use icone conceitual so para ideia geral: teste, backup, firewall, fila, producao, mock, healthcheck, alerta.

Se uma tecnologia concreta nao tiver logo real no sprite, proponha adicionar SVG local antes de usar generico. Nao use CDN.

## Motion

Motion so entra para ensinar:

- progresso do checklist;
- proximo no do diagrama;
- mudanca de estado em healthcheck/alerta/bloqueio;
- comparacao entre opcoes de um `decision-map`;
- revelacao de passo atual do lab.

Todo motion precisa fallback:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
}
```

## Componente Novo

Antes de criar componente novo, registre:

- nome;
- problema pedagogico;
- onde aparece;
- estados necessarios;
- por que componente existente nao resolve.

So alterar `assets/design-system.md` com aprovacao explicita.
