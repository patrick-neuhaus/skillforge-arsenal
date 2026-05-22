# Markdown De Aula

Load ao gerar ou revisar `README.md`.

## Fonte Da Verdade

O `README.md` e a fonte organizada da aula. O HTML vem depois e deve espelhar o raciocinio do Markdown. Se o Markdown estiver fraco, nao gere HTML.

## Estrutura Recomendada

````markdown
# [NNN] - [Titulo da aula]

Fonte: [link, arquivo, video ou transcricao]
Status: rascunho | estudado | testado | revisado
Modulo: [nome]
Tags: `[tag]`, `[tag]`

## Ideia central

[Uma frase que resolve a confusao principal.]

## Explicacao sem tecnicismo

[Explicacao densa, em ordem logica, com termos definidos.]

## Problema que isso evita

- [Risco real]
- [Erro operacional]
- [Sintoma pratico]

## Resumo em 60 segundos

1. [Ponto principal]
2. [Relacao importante]
3. [Regra pratica]

## Aula original vs pratica atual

Use quando a aula antiga divergir do que Patrick esta fazendo agora.

- Aula original: ...
- Pratica atual do Patrick: ...
- Por que mudou: ...
- Regra para seguir hoje: ...

## Mapa didatico principal

Tipo: `decision-map` | `mind-map` | `concept-map` | `diagram-flow`

```text
[decisao ou conceito central]
|-- [opcao/peca 1] -> [por que importa]
|-- [opcao/peca 2] -> [risco/tradeoff]
\-- [validacao] -> [como saber se esta certo]
```

## Conceitos

### [Conceito]

O que e: ...
Por que importa: ...
Exemplo simples: ...
Erro comum: ...
Como validar: ...

## Lab principal

Objetivo:
Pre-requisitos:
Resultado esperado:

Passos:

1. ...
2. ...
3. ...

Se falhar:

- [sintoma]: [primeira checagem]

## Diagrama em palavras

```text
[entrada] -> [processo] -> [saida]
              |
              v
          [risco ou validacao]
```

## Checklist pratico

- [ ] Consigo explicar [conceito] sem jargao.
- [ ] Sei diferenciar [A] de [B].
- [ ] Sei qual risco aparece quando [condicao].
- [ ] Sei como validar se [resultado] aconteceu.
- [ ] Sei o proximo lab ou teste que deriva desta aula.

## Recap

- ...

## Duvidas para pesquisar

- ...

## Labs derivados

- ...
````

## Como Transformar Transcricao

1. Remova cumprimentos, hesitacoes e repeticao que nao ensinam.
2. Preserve exemplos reais, erros, historias de producao e decisoes.
3. Reordene por logica de aprendizagem, nao pela ordem exata da fala.
4. Normalize nomes tecnicos quando o contexto for claro: n8n, Redis, Postgres, MongoDB, MySQL, Docker, Traefik, Portainer, Cloudflare.
5. Se o termo estiver incerto, nao chute. Escreva "termo incerto na transcricao" e descreva a funcao.
6. Comandos e codigos devem ficar em bloco proprio, com explicacao antes e validacao depois.
7. Toda sigla ou termo tecnico relevante recebe definicao na primeira aparicao.
8. Se a aula antiga divergir da pratica atual do Patrick, preserve a explicacao original e acrescente a decisao atual.

## Mapa Didatico

Escolha o tipo pelo objetivo de aprendizagem:

- `decision-map`: quando a aula ensina uma decisao operacional. Ex.: qual plano, regiao, versao, nome de maquina, ativar backup, usar SSH key no painel.
- `mind-map`: quando a aula so organiza conceitos em volta de um tema.
- `concept-map`: quando a aula compara conceitos ou mostra dependencia entre eles.
- `diagram-flow`: quando a aula mostra sequencia, topologia, pipeline, rede ou causa e efeito.

Nao force `mind-map` em aula operacional. Se o aluno precisa decidir, use `decision-map`.

Cada aula tem um unico mapa didatico principal. Se precisar de mais visual, crie diagramas auxiliares em secoes especificas, sem chamar todos de mapa principal.

## Aula Antiga Vs Pratica Atual

Use esta secao quando houver divergencia relevante:

- Versao do sistema: "Aula usa Debian 12; Patrick esta usando Debian 13."
- Nome de maquina: "Aula mostra `manager00`; padrao atual e `manager01`."
- Preco: "Valor do video era de 2023; preco atual deve vir do painel."
- Custo separado: "IPv4, backup, snapshot, volume e trafego podem entrar fora do valor base da maquina."
- SSH: "Aula evita chave SSH no painel; Patrick aceitou cadastrar a chave publica como tradeoff pratico. A chave privada nunca vai para o provedor."

Regra: nao trate a divergencia como erro automatico. Explique o contexto e deixe claro o que seguir hoje.

## Densidade Esperada

README denso nao e texto longo sem estrutura. Ele deve preservar:

- relacao entre componentes;
- sequencia operacional;
- pre-requisitos;
- validacao;
- riscos e rollback;
- comandos, paths, portas, variaveis, versoes;
- sintomas de falha e primeira investigacao;
- decisao operacional e tradeoff quando existirem.

## Anti-Padroes Do README

- "Resumo escolar" com 5 bullets genericos.
- Explicar Docker, VPS, proxy ou banco como se o aluno ja dominasse infra.
- Apagar detalhe tecnico porque parece dificil.
- Copiar transcricao literal.
- Usar analogia e nao voltar para a operacao real.
- Chamar todo mapa visual de "mapa mental".
- Esconder diferenca entre o que a aula fez e o que Patrick esta fazendo agora.
- Fechar sem checklist ou criterio de validacao.
