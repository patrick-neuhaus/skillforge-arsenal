# Exemplos

Load quando precisar calibrar formato ou mostrar ao usuário como a skill opera.

## Exemplo De Intake

Input:

```text
Curso: Configuração da VPS
Módulo: OPSVPS
Aula: 04
Título: Docker Swarm na prática
Descrição: entender por que usar Swarm antes de instalar aplicações.
Transcrição: [texto colado]
Observações: professor fala de manager, worker, Portainer e risco de atualizar produção.
```

Interpretação:

```text
Pasta proposta: 1-configuracao-vps-opsvps/04-docker-swarm-na-pratica/
Tipo: aula normal de página única
README primeiro: sim
Interação HTML provável: diagrama manager -> service -> worker + checklist de validação
Ícones: docker, portainer, vps, network, healthcheck
```

## Exemplo De README Fragmento

```markdown
## Ideia central

Docker Swarm é o modo do Docker para coordenar containers como serviços, em vez de tratar cada container como uma peça solta.

## Problema que isso evita

- Instalar aplicação sem saber onde ela está rodando.
- Atualizar serviço sem entender réplicas, tasks e rollback.
- Confundir "container subiu" com "serviço está saudável".

## Conceitos

### Service

O que é: a definição do que deve ficar rodando no Swarm.
Por que importa: você não pede "sobe um container qualquer"; você declara o serviço e o Swarm tenta manter aquilo vivo.
Exemplo simples: "n8n com 1 réplica usando a imagem X e conectado à rede Y".
Erro comum: olhar só o container e ignorar o status do serviço.
Como validar: rodar `docker service ls` e conferir réplicas no formato `1/1`.
```

## Exemplo De HTML Fragmento

```html
<section class="section-block" aria-labelledby="fluxo-swarm">
  <div class="section-heading">
    <svg class="icon accent-2" aria-hidden="true">
      <use href="../../assets/icons/infra.svg#docker"></use>
    </svg>
    <div>
      <p class="eyebrow">[diagrama]</p>
      <h2 id="fluxo-swarm">Do serviço até o container rodando</h2>
    </div>
  </div>
  <div class="diagram-flow" role="list" aria-label="Fluxo do Swarm">
    <div class="flow-node" role="listitem">
      <strong>Service</strong>
      <span>declara o que deve existir</span>
    </div>
    <div class="flow-arrow" aria-hidden="true">-&gt;</div>
    <div class="flow-node" role="listitem">
      <strong>Task</strong>
      <span>tentativa concreta de rodar</span>
    </div>
    <div class="flow-arrow" aria-hidden="true">-&gt;</div>
    <div class="flow-node" role="listitem">
      <strong>Container</strong>
      <span>processo vivo em um node</span>
    </div>
  </div>
</section>
```

## Exemplo De Report Final

```markdown
Arquivos criados/alterados:
- `.../README.md`
- `.../index.html`
- `.../styles.css`
- `.../site.js`

Resumo:
- README explica Swarm sem jargão solto e preserva manager, worker, service, task, rede e rollback.
- HTML usa fluxo visual e checklist persistido.

Validações:
- node --check site.js: passou
- dependências externas: nenhuma
- ícones SVG: `docker`, `portainer`, `vps`, `network`, `healthcheck` encontrados

Riscos/pendências:
- Falta validação do Patrick antes de atualizar índice do módulo.
```
