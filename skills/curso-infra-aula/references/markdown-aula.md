# Markdown De Aula

Load ao gerar ou revisar `README.md`.

## Fonte Da Verdade

O `README.md` é a fonte organizada da aula. O HTML vem depois e deve espelhar o raciocínio do Markdown. Se o Markdown estiver fraco, não gere HTML.

## Estrutura Recomendada

```markdown
# [NNN] - [Título da aula]

Fonte: [link, arquivo, vídeo ou transcrição]
Status: rascunho | estudado | testado | revisado
Módulo: [nome]
Tags: `[tag]`, `[tag]`

## Ideia central

[Uma frase que resolve a confusão principal.]

## Explicação sem tecnicismo

[Explicação densa, em ordem lógica, com termos definidos.]

## Problema que isso evita

- [Risco real]
- [Erro operacional]
- [Sintoma prático]

## Resumo em 60 segundos

1. [Ponto principal]
2. [Relação importante]
3. [Regra prática]

## Mapa mental

```text
[conceito central]
├─ [peça 1] -> [por que importa]
├─ [peça 2] -> [risco/decisão]
└─ [peça 3] -> [validação]
```

## Conceitos

### [Conceito]

O que é: ...
Por que importa: ...
Exemplo simples: ...
Erro comum: ...
Como validar: ...

## Lab principal

Objetivo:
Pré-requisitos:
Resultado esperado:

Passos:

1. ...
2. ...
3. ...

Se falhar:

- [sintoma]: [primeira checagem]

## Diagrama em palavras

```text
[entrada] -> [processo] -> [saída]
              |
              v
          [risco ou validação]
```

## Checklist prático

- [ ] Consigo explicar [conceito] sem jargão.
- [ ] Sei diferenciar [A] de [B].
- [ ] Sei qual risco aparece quando [condição].
- [ ] Sei como validar se [resultado] aconteceu.
- [ ] Sei o próximo lab ou teste que deriva desta aula.

## Recap

- ...

## Dúvidas para pesquisar

- ...

## Labs derivados

- ...
```

## Como Transformar Transcrição

1. Remova cumprimentos, hesitações e repetição que não ensinam.
2. Preserve exemplos reais, erros, histórias de produção e decisões.
3. Reordene por lógica de aprendizagem, não pela ordem exata da fala.
4. Normalize nomes técnicos quando o contexto for claro: n8n, Redis, Postgres, MongoDB, MySQL, Docker, Traefik, Portainer, Cloudflare.
5. Se o termo estiver incerto, não chute. Escreva "termo incerto na transcrição" e descreva a função.
6. Comandos e códigos devem ficar em bloco próprio, com explicação antes e validação depois.
7. Toda sigla ou termo técnico relevante recebe definição na primeira aparição.

## Densidade Esperada

README denso não é texto longo sem estrutura. Ele deve preservar:

- relação entre componentes;
- sequência operacional;
- pré-requisitos;
- validação;
- riscos e rollback;
- comandos, paths, portas, variáveis, versões;
- sintomas de falha e primeira investigação.

## Anti-Padrões Do README

- "Resumo escolar" com 5 bullets genéricos.
- Explicar Docker, VPS, proxy ou banco como se o aluno já dominasse infra.
- Apagar detalhe técnico porque parece difícil.
- Copiar transcrição literal.
- Usar analogia e não voltar para a operação real.
- Fechar sem checklist ou critério de validação.
