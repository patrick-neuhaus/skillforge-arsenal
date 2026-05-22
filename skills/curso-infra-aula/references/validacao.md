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

Use Browser/Playwright quando disponível. Se não usar, registre que a validação visual foi manual/checklist.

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
