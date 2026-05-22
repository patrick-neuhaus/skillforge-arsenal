# Exemplos

Load quando precisar calibrar formato ou mostrar ao usuario como a skill opera.

## Exemplo De Intake

Input:

```text
Curso: Configuracao da VPS
Modulo: OPSVPS01 - Hetzner
Aula: OPSVPS0103
Titulo: Criando uma VPS na Hetzner
Descricao: criar a VPS usando recursos previamente alocados.
Transcricao: [texto colado]
Observacoes: professor usa Debian 12 e manager00; Patrick esta usando Debian 13 e quer manager01.
```

Interpretacao:

```text
Pasta proposta: 1-configuracao-vps-opsvps/02-hetzner/03-opsvps0103-criando-uma-vps-na-hetzner/
Tipo: aula normal de pagina unica
README primeiro: sim
Mapa didatico: decision-map
Por que: a aula e uma sequencia de escolhas operacionais
Interacao HTML provavel: simulador de decisao da VPS + custo base/IPv4/backup + checklist
Icones: vps, network, backup, lock, docker
Original vs atual: Debian 12 vs Debian 13; manager00 vs manager01
```

## Exemplo De README Fragmento

````markdown
## Ideia central

Criar uma VPS nao e so clicar em "comprar servidor". Cada escolha define custo, seguranca, latencia e facilidade de manter o ambiente depois.

## Aula original vs pratica atual

- Aula original: o professor usa Debian 12 e mostra a maquina como `manager00`.
- Pratica atual do Patrick: usar Debian 13 e nomear a primeira maquina como `manager01`.
- Por que mudou: Debian 13 e a versao atual disponivel no painel; `manager01` fica mais natural para numeracao humana.
- Regra para seguir hoje: usar Debian 13 quando for a imagem estavel do provedor e manter nomes consistentes no Swarm.

## Mapa didatico

Tipo: `decision-map`

```text
Criar VPS
|-- localizacao -> menor latencia para o publico
|-- imagem -> Debian atual e estavel
|-- plano -> CPU/RAM suficientes para estudar sem travar
|-- rede/IP -> IPv4 e rede privada controlados
|-- backup -> custo extra menor que perder dados
\-- nome -> manager01 facilita organizacao no Swarm
```
````

## Exemplo De HTML Fragmento

```html
<section class="section-block decision-map" aria-labelledby="mapa-vps">
  <div class="section-heading">
    <svg class="icon accent-2" aria-hidden="true">
      <use href="../../assets/icons/infra.svg#vps"></use>
    </svg>
    <div>
      <p class="eyebrow">[mapa didatico]</p>
      <h2 id="mapa-vps">Decisoes que montam a VPS</h2>
    </div>
  </div>

  <div class="decision-grid">
    <button class="decision-card is-active" type="button" data-decision="imagem">
      <span class="decision-label">Imagem</span>
      <strong>Debian 13</strong>
      <small>pratica atual do Patrick</small>
    </button>
    <button class="decision-card" type="button" data-decision="backup">
      <span class="decision-label">Backup</span>
      <strong>Ativar</strong>
      <small>custo extra menor que perder dados</small>
    </button>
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
- README explica a aula em linguagem nao tecnica e preserva decisoes de localizacao, imagem, plano, rede, IPv4, backup, SSH e nome da maquina.
- HTML usa `decision-map`, simulacao de custo e checklist persistido.

Validacoes:
- node --check site.js: passou
- dependencias externas: nenhuma
- icones SVG: todos encontrados
- mapa didatico: `decision-map`, porque a aula ensina escolhas operacionais
- aula original vs pratica atual: explicita

Riscos/pendencias:
- Falta validacao visual do Patrick antes de atualizar indice do modulo.
```
