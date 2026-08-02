# Playbook Windows: browser autenticado e workers CLI

Carregue esta referência quando a captura ocorrer no Windows, depender de uma sessão autenticada no browser, usar UI Automation (UIA), envolver vários cursos ou trocar o backend entre Claude CLI e Codex CLI. Este playbook registra evidências do piloto 9 de 01–02/08/2026; revalide versões e flags do CLI antes de executar.

## Sumário

1. Resultado e hierarquia de provas
2. Arquitetura de aquisição
3. Estado durável e layout de staging
4. Captura autenticada com UIA no Windows
5. Vídeos e transcrições
6. Bundle neutro
7. Contrato de workers CLI
8. Lane Claude CLI
9. Lane Codex CLI
10. Transformação e QA
11. Catálogo de falhas medidas
12. Caso de regressão: páginas sem título repetido
13. Checklist de entrega

## 1. Resultado e hierarquia de provas

O resultado é um curso estudável, não um recibo de automação:

```text
NN - Título do curso/
├── 000 - Course Map.md
├── 001 - Título da aula.md
├── 002 - Título da aula.md
└── ...
```

Cada aula preserva, nesta ordem, o título, o texto/material da página, a duração quando conhecida, o bloco de vídeo/transcrição no ponto correspondente e o restante da página. Imagens são opcionais; sua ausência não bloqueia quando texto e estrutura foram preservados. Um diagrama Mermaid só entra como bônus quando for reconstrução fiel e deve ser rotulado `Reconstructed diagram`.

Use esta hierarquia de provas:

1. Arquivo físico no staging, com bytes e SHA-256.
2. JSON parseável e manifesto com contagens coerentes.
3. QA determinístico contra as fontes.
4. Auditoria semântica independente.
5. Recibo/exit code do worker.

Uma mensagem “concluído” sem artefato físico é falha. Caminho, tamanho e hash provam existência, não completude semântica.

## 2. Arquitetura de aquisição

Use `fetch-central, transform-parallel`:

- O host/Mestre mantém o browser autenticado e adquire o conteúdo.
- Workers recebem apenas bundles sanitizados; sessão, cookie, token, storage, headers e credenciais ficam fora de prompt, arquivo e processo filho.
- O host navega somente por URLs medidas e allowlisted no mapa.
- Workers organizam, transformam ou validam; não precisam enxergar o browser autenticado.
- Quiz e exercício ficam fora da lista de captura. Sem autorização explícita, não abrir, iniciar nem responder.

Não prometa “qualquer curso”. Modele adaptadores para famílias de fonte e retorne `unavailable` com motivo quando DRM, player, canvas, autenticação ou interface não forem suportados. O fallback correto é captura assistida, não completude inventada.

Arquitetura mínima:

1. Detector do catálogo e da hierarquia visível.
2. Adaptador da página autenticada.
3. Adaptador de mídia/transcrição pública.
4. Bundle neutro.
5. Formatter determinístico ou worker de transformação.
6. T0 determinístico e auditor semântico.

## 3. Estado durável e layout de staging

Persista antes de avançar:

```text
courses/NN/
├── CHECKPOINT.md
├── discovery/                 # mapa, snapshots sanitizados, URLs allowlisted
├── sources/                   # uma fonte JSON por aula + manifesto
├── transcripts/               # uma transcrição ou gap JSON por mídia
├── candidate/                 # Markdown ainda não promovido
├── validation/                # T0, pacote semântico e relatórios
└── runs/<run-id>/             # envelope de cada worker
```

Envelope mínimo por chamada:

- `request.json`: lane, modelo, effort, versão do CLI, cwd, limites e caminhos.
- `prompt.txt`: bytes exatos enviados.
- `events.jsonl` ou resposta JSON bruta.
- `stderr.txt`.
- `final.out.txt` ou `response.json`.
- `receipt.json`: exit code, duração, uso/custo, bytes, hashes e session id quando houver.

O checkpoint registra o último artefato verificado e a próxima ação exata. Depois de duas falhas do mesmo sintoma, registra um dossiê e muda a hipótese; não faz a terceira tentativa cega.

## 4. Captura autenticada com UIA no Windows

### 4.1 Regras de Windows

- Use PowerShell e `-LiteralPath` para paths com espaço.
- Leia e escreva UTF-8 explicitamente. Console CP1252 pode exibir mojibake mesmo quando o arquivo está correto; valide bytes do arquivo.
- Prefira arquivos para prompts e outputs. Argumentos longos sofrem com aspas e escaping no PowerShell 5.1.
- Escrita atômica deve testar o diretório real de saída. `tempfile.mkstemp` pode travar em um temporário sandboxado mesmo quando a análise terminou.
- Nunca sobrescreva uma fonte diferente. Grave em staging novo, compare e só então consolide.

### 4.2 Janela e navegação

No host, carregue `UIAutomationClient` e `UIAutomationTypes`, remeça o handle da janela e obtenha a raiz com `AutomationElement.FromHandle`. Handle é efêmero; não o reutilize entre sessões sem conferir.

Mapeie primeiro as URLs exatas. Para navegar:

1. Localize o hyperlink da aula por `ValuePattern` igual à URL allowlisted.
2. Exija classe/posição compatível com item de aula.
3. Acione `InvokePattern`.
4. Aguarde um `Document` cujo `ValuePattern` seja a URL esperada.

Não digite URLs completas com `System.Windows.Forms.SendKeys`. Layout de teclado e caracteres especiais podem transformar `https://` em texto corrompido e abrir uma busca. Se isso ocorrer, use o controle UIA `Voltar`, confira a URL e retome por `InvokePattern`.

### 4.3 Texto da página

A superfície mais estável medida foi um `Group` cuja classe contém `course-text-content`, lido por `TextPattern.RangeFromChild(...).GetText(-1)`. Normalize CRLF para LF e remova apenas whitespace externo.

Não exija que o título da aula reapareça dentro do texto do grupo. Algumas páginas começam por caractere invisível seguido de `Estimated time`; o título existe na árvore de acessibilidade, mas não no `TextPattern` do conteúdo. Trate `body_nodes`/`accessibility_text` como evidência auxiliar e `contentText` como fonte principal quando completo.

Se `contentText` não surgir até o timeout:

- preserve manifesto FAIL com posição, título e erro;
- inspecione a página isoladamente;
- verifique se a classe do grupo mudou, se o texto foi movido para outro document/iframe ou se a navegação ainda aponta à aula anterior;
- só ajuste o adaptador depois de uma causa reproduzível.

`aria-hidden=true` sozinho não prova invisibilidade. Conteúdo CSS-visível pode estar dentro de contêiner responsivo marcado assim. Compare `innerText`/TextPattern com a estrutura sanitizada e exija cobertura ordenada do texto visível.

### 4.4 Texto e mídia em fases diferentes

Texto da página e iframe de vídeo têm timings distintos. O texto pode estabilizar enquanto o iframe ainda mostra a aula anterior. Capture texto primeiro. Aceite mídia somente quando `video_id`, URL pública e metadata/título concordarem com a aula atual.

Sanitize URLs antes de persistir:

- aceite somente HTTPS;
- reduza YouTube a `https://www.youtube.com/watch?v=<id>`;
- aceite URL de aula apenas sob o prefixo do curso;
- rejeite perfil, logout, auth, query sensível e domínio externo não previsto.

## 5. Vídeos e transcrições

Ordem de aquisição:

1. Metadata/JSON3 pública.
2. VTT/WebVTT ou endpoint equivalente.
3. API pública de transcript.
4. Painel visual `Show transcript`, expandido e scrollado até o fim.
5. Gap explícito.

Para YouTube, prefira metadata sem mídia: `yt-dlp --skip-download` ou biblioteca de transcript, sem cookie. Preserve os cues e timestamps da fonte. Uma UI pode agrupar 189 cues em 53 blocos; não force o agrupamento visual como se fosse a fonte. Compare o texto canônico por hash quando usar duas rotas.

Se captions estiverem indisponíveis, consulte metadata separadamente. “Sem transcript” não significa “sem título ou duração”. Grave um `transcript-gap.json` com motivo, fonte consultada, título/duração conhecidos e `transcript_invented=false`.

O texto da página continua obrigatório mesmo quando a transcrição foi obtida externamente.

## 6. Bundle neutro

Um bundle por curso deve conter:

- curso, módulos, aulas e políticas de captura;
- uma fonte por aula com `page.text`, origem, hash e URL allowlisted;
- slots de mídia ordenados;
- transcrição segmentada ou gap por mídia;
- contagens esperadas/capturadas;
- exclusões explícitas, como quiz/certificado;
- segurança: `auth_material_included=false` e `quiz_opened=false`;
- lacunas e divergências, sem placeholders.

Separe aquisição de formatação. Isso permite trocar Claude CLI por Codex CLI sem tocar na autenticação ou recapturar páginas.

## 7. Contrato de workers CLI

Antes da primeira chamada real, faça um preflight barato de versão, autenticação, ferramentas, escrita e formato de saída. Um worker recebe:

- objetivo fechado e um curso/bundle;
- caminhos permitidos e proibidos;
- formato final e exemplo aprovado;
- política de quiz e segredo;
- QA e schema de resposta;
- limite de custo/tempo;
- instrução `Não rode memo, não commite e não abra PR`.

Modelo e effort são explícitos. Meça custo total até o primeiro artefato aprovado, não tokens de uma tentativa isolada. Prompt amplo e raiz inteira custaram muito mais sem aumentar a prova; pacotes mínimos reduziram tokens novos em cerca de 74% no validador e 71% numa corrective de construtor no piloto medido.

Unidade preferida: um worker por curso, não um por aula. Dentro de um curso, aquisição/transcript podem paralelizar deterministicamente. Abra uma fila de até três cursos somente depois que um curso completo passar T0, auditoria semântica e inspeção do dono.

Correção pequena não regenera arquivo grande. Use operação declarativa com SHA da fonte, âncora antiga, substituição e cardinalidade; o host materializa e rejeita qualquer diff adicional.

## 8. Lane Claude CLI

Em 02/08/2026 foi medido Claude Code CLI `2.1.218`. Reexecute `--version` e `--help` antes de confiar nas flags.

No Windows npm, `claude` pode não aparecer no `PATH` apesar de existir. Procure primeiro:

```text
%APPDATA%\npm\node_modules\@anthropic-ai\claude-code\bin\claude.exe
```

O shim `.cmd` pode quebrar recitação de paths com espaço. Prefira o `claude.exe` real ou o launcher Sasori `harness/spawn_worker.py`, que resolve o executável atrás do shim.

Perfis iniciais:

- transformação mecânica: `haiku`, effort `low`;
- executor sob especificação não trivial: `sonnet`, effort `medium`;
- validador semântico: `sonnet`, effort `high`;
- Fable/Opus não descem para trabalho mecânico.

O launcher medido monta:

```powershell
python <harness>\spawn_worker.py `
  --papel executor `
  --prompt-file <run>\prompt.txt `
  --cwd <worktree-dedicado> `
  --model haiku --effort low `
  --max-usd 2 --task-tipo texto --card course-NN `
  --add-dir <bundle-sanitizado>
```

Para validar, use `--papel validador --model sonnet --effort high` e congele o alvo com `--sha` quando estiver num repo. O validador não recebe `Edit`/`Write`.

Flags importantes do CLI atual: `-p`, `--output-format json`, `--json-schema`, `--model`, `--effort`, `--tools`, `--add-dir`, `--permission-mode`, `--max-budget-usd`, `--session-id`, `--resume` e `--fork-session`. Preserve o `session_id` no recibo. Não use `--no-session-persistence` se pretende retomar.

`--bare` foi medido como `Not logged in` nesta máquina porque não lê OAuth/keychain. Não use `--dangerously-skip-permissions`. `--safe-mode` existe no CLI atual e preserva auth, mas deve passar preflight antes de virar padrão do launcher.

O wrapper atual salva resposta JSON e ledger; se o requisito exigir envelope completo, redirecione também stdout/stderr para o diretório da run e grave `request.json` antes do spawn. Recibo `is_error=false` continua abaixo de diff, bytes, hash e QA na hierarquia de provas.

## 9. Lane Codex CLI

Conhecimento preservado para fallback e comparação:

- Em Windows gerenciado, `-s workspace-write` declarado em `codex exec` aninhado não garantiu escrita pelas ferramentas do worker.
- O canal confiável foi `--output-last-message <arquivo>`; o worker virou output-only e o host materializou deterministicamente.
- A aprovação é flag global: `codex -a never exec`; `codex exec -a never` falha no parser.
- Prompt entra por arquivo/stdin para evitar quote-eating.
- Registre versão do binário. `0.144.4` encontrou cache de modelos incompatível; uma instalação isolada `0.146.0` resolveu sem alterar o runtime global.
- `stderr` é evidência. Warning nativo não deve ser convertido automaticamente em falha quando exit code e artefatos são válidos.
- `--ephemeral --ignore-user-config --ignore-rules` não eliminou todo contexto residual de skills; faça A/B antes de prometer isolamento total.

## 10. Transformação e QA

Prefira formatter determinístico quando o schema estiver estável. O modelo agrega valor em organização ambígua, corrective semântica e auditoria, não em retransmitir milhares de linhas de transcript.

Pipeline:

1. Validar mapa e contagem visível.
2. Consolidar fontes sem overwrite.
3. Capturar transcripts/gaps em paralelo por mídia.
4. Gerar manifestos com bytes e hashes.
5. Formatar `000` + uma aula Markdown por item de conteúdo.
6. Rodar T0 contra fontes e candidato.
7. Criar pacote semântico mínimo.
8. Rodar validador high.
9. Promover reversivelmente.
10. Rodar T0 novamente na pasta final e registrar commit/checkpoint.

T0 deve reconstruir e comparar o conteúdo, não apenas procurar regex. Verifique:

- conjunto exato de arquivos e contagens;
- cobertura ordenada de 100% do texto visível antes do rodapé excluído;
- ordem física das mídias;
- timestamps monotônicos e compatíveis com duração;
- transcript/gap usado exatamente uma vez;
- zero HTML, UI residual, mojibake, segredo ou arquivo extra;
- quiz excluído do output e nunca aberto;
- UTF-8, bytes e SHA-256 de cada entrada manifestada.

Teste o próprio T0 com casos negativos. Um script que retorna PASS mas não falha diante dos defeitos prometidos não é prova.

Promoção sobre pasta existente: monte diretório novo, valide, mova a pasta anterior inteira para backup, encaixe a nova e valide novamente. Não apague nem sobrescreva para “atualizar”.

## 11. Catálogo de falhas medidas

| Sintoma | Interpretação/ação |
|---|---|
| Worker não vê login do host | Esperado: auth não viaja. Host captura; worker recebe bundle sanitizado. |
| Worker relata sucesso sem arquivo | Falha. Verifique output físico/diff antes de consumir recibo. |
| URL digitada vira busca/corrompe `https://` | Pare de usar SendKeys; navegue por InvokePattern allowlisted e recupere com Voltar. |
| `lesson_body_start_not_found` | O título pode não repetir no grupo de conteúdo; use TextPattern completo e deixe body nodes auxiliares. |
| `lesson_text_not_ready_before_timeout` repetido | Preserve manifesto, isole a página e diagnostique superfície/timing antes de novo retry. |
| Texto certo, vídeo da aula anterior | Separe fases; valide video id e metadata contra a aula. |
| Texto CSS-visível sumiu por `aria-hidden` | Não use ARIA isoladamente como filtro; compare texto e estrutura. |
| Painel visual de transcript aparece vazio após reload | Tente metadata/JSON3/VTT; falhe sem inventar. |
| `mkstemp` trava ao gravar relatório | Teste o diretório real e capture stack; não aumente timeout cegamente. |
| Mojibake no console/patch | Leia arquivo UTF-8, confira bytes e rejeite Unicode inesperado em operação literal. |
| Validador lê raiz inteira e gasta demais | Gere pacote autocontido mínimo e proíba refazer hashes/AST já provados pelo host. |
| Patch pequeno altera frase não relacionada | Use SHA + âncora + cardinalidade; host materializa e compara diff. |
| CLI falha antes do modelo por cache/versão | Fixe executável e versão no recibo; use instalação isolada, sem mexer no global. |

## 12. Caso de regressão: páginas sem título repetido

No curso de regressão do piloto 9 havia 14 aulas de conteúdo e 1 quiz. A coleta inicial capturou 01–08; correctives separadas capturaram 11 e 14. As posições 09, 10, 12 e 13 permaneceram com `lesson_text_not_ready_before_timeout`.

A aula 14 provou que o título não precisava reaparecer no `course-text-content`: o TextPattern começava por caractere invisível e `Estimated time: 5 minutes`, mas continha 1.066 caracteres úteis. Remover o gate de título resolveu essa aula. Não resolveu as outras quatro, portanto a causa delas segue aberta; classificá-las como “mesmo bug” seria uma inferência não provada.

Use este corpus como regressão:

- titleless com TextPattern completo deve passar;
- quatro páginas ainda sem `contentText` exigem inspeção individual;
- manifesto FAIL e saídas parciais permanecem preservados;
- nenhuma corrective sobrescreve fonte anterior;
- quiz continua ignorado.

## 13. Checklist de entrega

- [ ] Catálogo e currículo recontados na UI atual.
- [ ] Curso Map e uma fonte JSON por aula de conteúdo.
- [ ] Quiz/certificado tratado pela política aprovada.
- [ ] Página e mídia capturadas em fases independentes.
- [ ] Transcript ou gap explícito para cada mídia.
- [ ] Nenhum segredo em prompt, bundle, log ou recibo.
- [ ] Worker com modelo, effort, ferramentas, custo e versão explícitos.
- [ ] Envelope durável completo antes de consumir resposta.
- [ ] T0 positivo e contraprovas negativas.
- [ ] Auditor semântico high sem P0/P1 bloqueante.
- [ ] Promoção reversível e T0 pós-promoção.
- [ ] Checkpoint com próxima ação e aprendizado do curso.
