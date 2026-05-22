# Validação De Aula

Load antes de entregar arquivos de aula.

## Checks De Conteúdo

- O README explica a ideia central em uma frase.
- Todo termo técnico importante foi definido na primeira aparição.
- Há problema real, conceito, exemplo, erro comum, validação e conclusão prática.
- A transcrição não foi copiada literalmente.
- Comandos, portas, paths, versões, serviços e riscos foram preservados quando existiam.
- Não há aviso externo ou justificativa de uso sem pedido explícito.
- Português está claro e sem jargão solto.

## Checks De HTML/CSS/JS

Rode na pasta da aula:

```powershell
node --check .\site.js
```

Busque dependência externa:

```powershell
rg -n "https?://|cdn|unpkg|jsdelivr|react|vite|tailwind" .\index.html .\styles.css .\site.js
```

Procure mojibake:

```powershell
rg -n "Ã|Â|�|\\?\\?" .\README.md .\index.html .\styles.css .\site.js
```

Verifique se há reduced motion:

```powershell
rg -n "prefers-reduced-motion" .\styles.css
```

## Ícones SVG

1. Liste todos os usos:

```powershell
rg -n "infra\\.svg#([a-z0-9-]+)" .\index.html
```

2. Compare os ids com `assets/icons/infra.svg`.
3. Para tecnologia concreta, confirme se existe logo real no sprite.
4. Se faltar, registre pendência de adicionar SVG local; não troque por CDN.

## Links Internos

Verifique:

- `README.md` existe se o HTML aponta para ele.
- `styles.css` e `site.js` estão no mesmo diretório do `index.html`, salvo exceção explícita.
- links de navegação apontam para arquivos existentes.
- caminho relativo do sprite considera a profundidade real da pasta.

## Responsividade

Teste pelo menos:

- 320 px: sem scroll horizontal, texto não estoura botão/card;
- 768 px: grids não ficam espremidos;
- 1280 px: leitura não estica demais;
- reduced motion: página mantém estado final sem animação essencial.

Ordem fixa para validação visual:

1. Use Codex Browser/Preview quando a sessão expuser ferramenta callable de abrir página/screenshot.
2. Se a ferramenta não aparecer depois de uma busca objetiva, use Chrome local em modo headless com screenshot. Não rode uma peregrinação por Playwright.
3. Playwright só entra se já estiver instalado no projeto ou no runtime Node disponível. Não instale dependência só para validar aula estática.
4. Gere pelo menos um screenshot mobile e um desktop.
5. Se o screenshot indicar possível estouro, meça `document.documentElement.scrollWidth` contra `window.innerWidth` por Chrome DevTools Protocol ou ajuste CSS e gere novo screenshot.
6. No relatório, declare o método usado: Codex Browser/Preview, Chrome headless ou validação manual.

Comando base no Windows quando cair para Chrome headless:

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$page = "C:\caminho\da\aula\index.html"
$uri = ([Uri]$page).AbsoluteUri
& $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=390,1200 --screenshot="$env:TEMP\curso-infra-mobile.png" $uri
& $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1365,1100 --screenshot="$env:TEMP\curso-infra-desktop.png" $uri
```

## Gate De Índices

Só atualizar índices quando:

- README validado;
- HTML abre sem erro óbvio;
- links internos conferidos;
- status da aula não é rascunho invisível.

Se a aula ainda está em revisão, entregue a pasta isolada e liste índice pendente.

## Resultado De Entrega

Reporte em formato objetivo:

```markdown
Validações:
- node --check site.js: passou/falhou/não aplicável
- dependências externas: nenhuma/encontradas
- ícones SVG: todos existem/pendências
- mojibake: nenhum/encontrado
- reduced motion: presente/ausente
- responsividade: verificada em ...
```

Não escreva "validado" se algum check não rodou.
