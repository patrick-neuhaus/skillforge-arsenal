# Design System Curso Infra

Load antes de criar HTML, escolher ícones, desenhar interação ou propor componente.

## Fonte Local

Leia sempre no repo alvo:

- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\assets\design-system.md`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\templates\aula-padrao\index.html`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\templates\aula-padrao\styles.css`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\templates\aula-padrao\site.js`
- `C:\Users\Patrick Neuhaus\Documents\Github\curso-infra\REGRAS.md`

Este arquivo é resumo operacional. Se houver conflito, o design system do repo vence.

## Direção Visual

- Neon dark dev.
- Terminal escuro, monospace local, densidade alta.
- Verde neon para ação e progresso.
- Ciano para rede, caminho, link e conexão.
- Âmbar para atenção.
- Vermelho para falha, risco e bloqueio.
- Sem gradiente genérico, orb, bokeh, blob, landing page ou hero de marketing.

## Tokens Essenciais

Use os tokens do template:

- `--bg`, `--surface`, `--surface-2`, `--line`;
- `--text`, `--text-soft`, `--muted`, `--muted-dim`;
- `--accent`, `--accent-2`, `--warning`, `--danger`, `--ok`, `--focus`;
- `--space-1` até `--space-16`;
- `--page-pad`, `--panel-pad`, `--section-gap`;
- `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-teach`.

Texto longo usa `--text` ou `--text-soft`; `--muted-dim` é só metadado discreto.

## Componentes

Obrigatórios na aula normal:

- `page-shell`;
- `terminal-status`;
- `hero-prompt`;
- `summary-60s`;
- `mind-map`;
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
- `metric-strip`.

## Ícones

Sprite único: `assets/icons/infra.svg`.

Exemplo para aula dentro de `modulo/aula/`:

```html
<svg class="icon" aria-hidden="true">
  <use href="../../assets/icons/infra.svg#docker"></use>
</svg>
```

Calcule o caminho relativo a partir do arquivo HTML final. Aula em pasta de módulo geralmente usa `../../assets/icons/infra.svg#id`; página de módulo usa `../assets/icons/infra.svg#id`.

IDs úteis já previstos: `docker`, `container`, `volume`, `network`, `vps`, `dns`, `firewall`, `proxy`, `traefik`, `portainer`, `postgres`, `redis`, `mongodb`, `mysql`, `queue`, `worker`, `webhook`, `api`, `n8n`, `logs`, `env`, `backup`, `rollback`, `healthcheck`, `monitor`, `alert`, `lock`, `unit-test`, `integration-test`, `mock`, `sandbox`, `homolog`, `production`, `gate`, `github`, `cloudflare`.

Logos reais já verificados contra Simple Icons:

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

Use ícone conceitual só para ideia geral: teste, backup, firewall, fila, produção, mock, healthcheck, alerta.

Se uma tecnologia concreta não tiver logo real no sprite, proponha adicionar SVG local antes de usar genérico. Não use CDN.

## Motion

Motion só entra para ensinar:

- progresso do checklist;
- próximo nó do diagrama;
- mudança de estado em healthcheck/alerta/bloqueio;
- revelação de passo atual do lab.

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
- problema pedagógico;
- onde aparece;
- estados necessários;
- por que componente existente não resolve.

Só alterar `assets/design-system.md` com aprovação explícita.
