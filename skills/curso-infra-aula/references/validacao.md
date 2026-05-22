# Validacao De Aula

Load antes de entregar arquivos de aula.

## Checks De Conteudo

- O README explica a ideia central em uma frase.
- Todo termo tecnico importante foi definido na primeira aparicao.
- Ha problema real, conceito, exemplo, erro comum, validacao e conclusao pratica.
- A transcricao nao foi copiada literalmente.
- Comandos, portas, paths, versoes, servicos e riscos foram preservados quando existiam.
- Existe um unico mapa didatico principal e ele combina com a aula: `decision-map`, `mind-map`, `concept-map` ou `diagram-flow`.
- Se houver decisao operacional, `decision-map` aparece no README/HTML ou ha justificativa clara.
- Diagramas auxiliares, se existirem, explicam partes diferentes e nao competem com o mapa principal.
- Se a aula antiga divergir da pratica atual do Patrick, a divergencia esta explicita.
- Precos antigos aparecem como contexto historico, nao como preco atual, salvo se verificados no painel atual.
- Nao ha aviso externo ou justificativa de uso sem pedido explicito.
- Portugues esta claro e sem jargao solto.

## Checks De HTML/CSS/JS

Rode na pasta da aula:

```powershell
node --check .\site.js
```

Busque dependencia externa:

```powershell
rg -n "https?://|cdn|unpkg|jsdelivr|react|vite|tailwind" .\index.html .\styles.css .\site.js
```

Procure caracteres quebrados obvios:

```powershell
rg -n "\\?\\?|M.dulo|Configura..o|produ..o|valida..o" .\README.md .\index.html .\styles.css .\site.js
```

Procure padroes que precisam de revisao:

```powershell
rg -n "mapa mental|mind-map|manager00|Debian 12|preco|IPv4|SSH" .\README.md .\index.html .\styles.css .\site.js
```

Esse `rg` nao e falha automatica. Ele aponta termos que precisam de contexto: talvez estejam corretos, talvez estejam antigos sem explicacao.

Verifique se ha reduced motion:

```powershell
rg -n "prefers-reduced-motion" .\styles.css
```

## Icones SVG

1. Liste todos os usos:

```powershell
rg -n "infra\\.svg#([a-z0-9-]+)" .\index.html
```

2. Compare os ids com `assets/icons/infra.svg`.
3. Para tecnologia concreta, confirme se existe logo real no sprite.
4. Se faltar, registre pendencia de adicionar SVG local; nao troque por CDN.

## Links Internos

Verifique:

- `README.md` existe se o HTML aponta para ele.
- `styles.css` e `site.js` estao no mesmo diretorio do `index.html`, salvo excecao explicita.
- links de navegacao apontam para arquivos existentes.
- caminho relativo do sprite considera a profundidade real da pasta.
- aula anterior/proxima existem quando a navegacao sequencial aparece.

## Responsividade

Teste pelo menos:

- 320 px: sem scroll horizontal, texto nao estoura botao/card;
- 768 px: grids nao ficam espremidos;
- 1280 px: leitura nao estica demais;
- reduced motion: pagina mantem estado final sem animacao essencial.

Ordem fixa para validacao visual:

1. Use Codex Browser/Preview quando a sessao expuser ferramenta callable de abrir pagina/screenshot.
2. Se a ferramenta nao aparecer depois de uma busca objetiva, use Chrome local em modo headless com screenshot. Nao rode uma peregrinacao por Playwright.
3. Playwright so entra se ja estiver instalado no projeto ou no runtime Node disponivel. Nao instale dependencia so para validar aula estatica.
4. Gere pelo menos um screenshot mobile e um desktop.
5. Se o screenshot indicar possivel estouro, meca `document.documentElement.scrollWidth` contra `window.innerWidth` por Chrome DevTools Protocol ou ajuste CSS e gere novo screenshot.
6. No relatorio, declare o metodo usado: Codex Browser/Preview, Chrome headless ou validacao manual.

Comando base no Windows quando cair para Chrome headless:

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$page = "C:\caminho\da\aula\index.html"
$uri = ([Uri]$page).AbsoluteUri
& $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=390,1200 --screenshot="$env:TEMP\curso-infra-mobile.png" $uri
& $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1365,1100 --screenshot="$env:TEMP\curso-infra-desktop.png" $uri
```

## Gate De Indices

So atualizar indices quando:

- README validado;
- HTML abre sem erro obvio;
- links internos conferidos;
- status da aula nao e rascunho invisivel.

Se a aula ainda esta em revisao, entregue a pasta isolada e liste indice pendente.

Padrao:

- Home: pagina simples de navegacao geral ate existir conteudo consolidado.
- Curso: pagina simples de modulos ate o curso ter sintese.
- Modulo: pagina simples de aulas ate haver READMEs suficientes para resumir o modulo.
- Aula: pagina rica e interativa quando a aula for processada.

## Resultado De Entrega

Reporte em formato objetivo:

```markdown
Validacoes:
- node --check site.js: passou/falhou/nao aplicavel
- dependencias externas: nenhuma/encontradas
- icones SVG: todos existem/pendencias
- mapa didatico: tipo escolhido e motivo
- aula original vs pratica atual: nao aplicavel/explicita
- mojibake: nenhum/encontrado
- reduced motion: presente/ausente
- responsividade: verificada em ...
```

Nao escreva "validado" se algum check nao rodou.
