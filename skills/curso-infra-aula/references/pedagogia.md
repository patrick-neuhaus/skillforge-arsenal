# Pedagogia Para Aulas De Infra

Load quando a aula tiver conceito difícil, transcrição confusa ou risco de simplificação rasa.

## Princípios

1. **Adulto aprende por utilidade imediata.** Comece pelo problema operacional: o que quebra, atrasa, custa dinheiro ou confunde decisão.
2. **Concreto antes do abstrato.** Mostre VPS, container, porta, proxy, DNS, banco, log ou fila antes de definir o conceito formal.
3. **Densidade sem jargão solto.** Manter termos técnicos é obrigatório; o que muda é explicar o termo na primeira aparição.
4. **Carga cognitiva controlada.** Uma tela ou seção deve ensinar uma relação por vez: causa -> efeito, entrada -> processo -> saída, erro -> diagnóstico.
5. **Dupla codificação.** Combine texto curto com diagrama, tabela, timeline ou simulação. O visual precisa representar a mesma ideia do texto.
6. **Worked example primeiro.** Antes de pedir que o aluno generalize, mostre um exemplo resolvido com sintoma, investigação e decisão.
7. **Predição, observação, explicação.** Em labs, peça mentalmente: "o que espero ver?", depois "o que vi?", depois "por que isso aconteceu?".
8. **Prática de recuperação.** Checklist não é decoração; ele força o aluno a lembrar se consegue explicar, diferenciar, validar e decidir.

## Tradução Técnica Sem Perder Conteúdo

Use este padrão para cada termo importante:

```text
Termo: Docker Swarm
O que é: modo do Docker para coordenar containers em mais de uma máquina.
Por que importa: permite rodar serviços com réplica, rede e atualização controlada.
Erro comum: achar que Swarm é só "subir vários containers".
Como validar: conferir nodes, services, tasks e logs.
```

## Sequência Didática Recomendada

1. Situação real: "o que acontece hoje sem isso?"
2. Conceito central: "qual nome técnico resolve essa confusão?"
3. Peças envolvidas: "quem conversa com quem?"
4. Caminho feliz: "como deveria funcionar?"
5. Erro comum: "onde iniciantes quebram?"
6. Validação: "que sinal prova que funcionou?"
7. Decisão prática: "quando usar, esperar, refazer ou não mexer?"

## Linguagem

Prefira:

- "porta é o número por onde um serviço escuta conexões";
- "proxy reverso recebe a visita primeiro e decide para qual aplicação mandar";
- "volume é onde o container guarda dado que precisa sobreviver";
- "DNS é a agenda que aponta um nome para um endereço".

Evite:

- "infra resiliente e escalável" sem dizer qual falha ela aguenta;
- "orquestração" sem mostrar manager, worker, service ou task;
- "observabilidade" sem citar log, métrica, alerta ou healthcheck;
- analogia longa que substitui o conceito técnico.

## Critério De Qualidade

Uma explicação passa quando o aluno consegue:

- repetir o conceito sem decorar frase;
- apontar qual peça entra e qual peça sai;
- reconhecer um erro comum no log, tela ou comando;
- executar ou simular um teste pequeno;
- decidir o próximo passo operacional.
