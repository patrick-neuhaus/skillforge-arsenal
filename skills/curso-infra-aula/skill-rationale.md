# Rationale: curso-infra-aula

## Step 0 Pre-Build Research

### 1. Dor concreta

Patrick já estruturou o repo `curso-infra` com regra explícita: cada aula importante precisa virar `README.md` denso em linguagem não técnica e `index.html` visual/interativo. A live 0 já foi processada como referência, e os módulos restantes precisam repetir o mesmo padrão sem degradar conteúdo técnico.

### 2. Frequência nos últimos 30 dias

Evidência pragmática: o repo tem quatro cursos/módulos futuros além da live 0, `templates/aula-padrao/` e `REGRAS.md` pedindo uma skill futura de aula. Não é uma automação para um único arquivo; é workflow recorrente do projeto.

Risco registrado: só há uma aula-modelo completa conhecida no momento. A skill deve ser revisada após 3 usos reais.

### 3. Busca de soluções existentes

| Fonte | Evidência | Resultado |
|---|---|---|
| Skills locais | `rg` em `skillforge-arsenal/skills` encontrou `course-capture`, `ui-design-system`, `app-blueprint-html` e skills de infra/n8n | Nenhuma cobre o recorte `curso-infra` + README denso + HTML estático no design system aprovado |
| Anthropic skills | `anthropics/skills` tem skill creator e exemplos gerais | Útil como padrão de skill, não como solução de aula de infra |
| MCP registries | buscas por transcript/YouTube em mcp.so/glama/smithery | Servem para obter transcrição, não para transformar aula em material didático local |
| GitHub topics | `claude-skill`, `claude-code-skill`, buscas por course/transcript/html | Achou skills genéricas como `codebase-to-course` e `paper-to-course` |
| Awesome lists | listas de Claude skills e resultados de busca | Apontam geradores genéricos de HTML/curso, sem vínculo com o repo ou design system local |

Web scout útil:

- Anthropic Skills repo: https://github.com/anthropics/skills
- GitHub topic `claude-skill`: https://github.com/topics/claude-skill
- `codebase-to-course`: https://github.com/zarazhangrui/codebase-to-course
- `paper-to-course`: https://github.com/KaguraTart/paper-to-course
- YouTube transcript MCP example: https://chat.mcp.so/server/youtube-transcript-mcp/hancengiz

### 4. Por que similares não servem

`course-capture` captura hierarquia, página e transcrição, mas não transforma conteúdo em README pedagógico nem HTML visual do `curso-infra`.

Skills públicas como `codebase-to-course` e `paper-to-course` geram cursos HTML genéricos a partir de codebase/paper. Elas não sabem a estrutura aprovada do `curso-infra`, não respeitam o sprite local, não forçam README antes do HTML e não cobrem a linguagem não técnica densa que Patrick quer.

### 5. Core ou commodity

Core. A skill codifica um jeito específico de Patrick estudar infraestrutura: preservar densidade técnica, traduzir para linguagem brasileira não técnica, gerar revisão visual estática e respeitar um design system local.

### 6. Custo de inovação

Baixo a moderado:

- sem scripts novos;
- `SKILL.md` curto;
- referências progressivas;
- dependência principal é manter o design system sincronizado com o repo `curso-infra`.

O custo vale porque evita repetir instruções longas a cada aula.

### 7. Spike de 2 horas serviria?

Um prompt avulso serviria para uma aula isolada, mas não para um curso com múltiplos módulos, regras de ícone, gate README -> HTML, validação e design system. A skill permanente é justificada.

### 8. Critério de deleção

Excluir ou fundir se:

- não for usada em 60 dias;
- depois de 3 aulas reais, o fluxo for melhor absorvido por `course-capture` ou outra skill existente;
- o repo `curso-infra` mudar para ferramenta própria determinística que gere Markdown/HTML com menos intervenção.

## Decisão

Prosseguir com `skill-builder --full`.

Falhas/risco: Q2 depende de backlog e estrutura aprovada, não de três aulas já processadas. Mitigação: revisar a skill após 3 usos reais e remover se não melhorar consistência.

## Arquitetura escolhida

Padrão linear:

1. Intake.
2. Localização da aula.
3. README denso.
4. Gate de validação.
5. HTML/CSS/JS.
6. Índices.
7. QA.

Não há ganho determinístico claro em scripts novos agora. Os checks relevantes já usam Node, busca textual, revisão de links/ícones e validação visual.
