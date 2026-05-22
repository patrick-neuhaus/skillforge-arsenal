# Pedagogia Para Aulas De Infra

Load quando a aula tiver conceito dificil, transcricao confusa ou risco de simplificacao rasa.

## Principios

1. **Adulto aprende por utilidade imediata.** Comece pelo problema operacional: o que quebra, atrasa, custa dinheiro ou confunde decisao.
2. **Concreto antes do abstrato.** Mostre VPS, container, porta, proxy, DNS, banco, log ou fila antes de definir o conceito formal.
3. **Densidade sem jargao solto.** Manter termos tecnicos e obrigatorio; o que muda e explicar o termo na primeira aparicao.
4. **Carga cognitiva controlada.** Uma tela ou secao deve ensinar uma relacao por vez: causa -> efeito, entrada -> processo -> saida, erro -> diagnostico.
5. **Dupla codificacao.** Combine texto curto com diagrama, tabela, timeline ou simulacao. O visual precisa representar a mesma ideia do texto.
6. **Worked example primeiro.** Antes de pedir que o aluno generalize, mostre um exemplo resolvido com sintoma, investigacao e decisao.
7. **Predicao, observacao, explicacao.** Em labs, peca mentalmente: "o que espero ver?", depois "o que vi?", depois "por que isso aconteceu?".
8. **Pratica de recuperacao.** Checklist nao e decoracao; ele forca o aluno a lembrar se consegue explicar, diferenciar, validar e decidir.

## Mapa Visual Correto

O mapa visual precisa combinar com a tarefa mental:

- Se o aluno precisa escolher, use `decision-map`.
- Se o aluno precisa entender relacoes simples, use `mind-map`.
- Se o aluno precisa comparar conceitos ou dependencias, use `concept-map`.
- Se o aluno precisa seguir uma sequencia ou topologia, use `diagram-flow`.

Um mapa ruim aumenta carga cognitiva. Um bom mapa reduz a pergunta mental do aluno para uma frase: "qual opcao eu escolho?", "quem depende de quem?", "qual passo vem agora?".

## Traducao Tecnica Sem Perder Conteudo

Use este padrao para cada termo importante:

```text
Termo: Docker Swarm
O que e: modo do Docker para coordenar containers em mais de uma maquina.
Por que importa: permite rodar servicos com replica, rede e atualizacao controlada.
Erro comum: achar que Swarm e so "subir varios containers".
Como validar: conferir nodes, services, tasks e logs.
```

## Sequencia Didatica Recomendada

1. Situacao real: "o que acontece hoje sem isso?"
2. Conceito central: "qual nome tecnico resolve essa confusao?"
3. Pecas envolvidas: "quem conversa com quem?"
4. Caminho feliz: "como deveria funcionar?"
5. Erro comum: "onde iniciantes quebram?"
6. Validacao: "que sinal prova que funcionou?"
7. Decisao pratica: "quando usar, esperar, refazer ou nao mexer?"

## Linguagem

Prefira:

- "porta e o numero por onde um servico escuta conexoes";
- "proxy reverso recebe a visita primeiro e decide para qual aplicacao mandar";
- "volume e onde o container guarda dado que precisa sobreviver";
- "DNS e a agenda que aponta um nome para um endereco".

Evite:

- "infra resiliente e escalavel" sem dizer qual falha ela aguenta;
- "orquestracao" sem mostrar manager, worker, service ou task;
- "observabilidade" sem citar log, metrica, alerta ou healthcheck;
- analogia longa que substitui o conceito tecnico.

## Criterio De Qualidade

Uma explicacao passa quando o aluno consegue:

- repetir o conceito sem decorar frase;
- apontar qual peca entra e qual peca sai;
- reconhecer um erro comum no log, tela ou comando;
- executar ou simular um teste pequeno;
- decidir o proximo passo operacional.
