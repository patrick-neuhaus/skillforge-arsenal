# HTML Blueprint Template

Carregue esta referencia somente no Step 4 da skill `app-blueprint-html`, quando for gerar o arquivo final.

## Estrutura recomendada

1. `header.hero`
   - Eyebrow: nome do produto + "blueprint e2e".
   - `h1`: `[Nome do app] - Como deveria funcionar`.
   - Subtitulo: 1 frase sobre o fluxo ideal.
   - Versao: data absoluta + fonte principal.
   - Legenda de evidencia: confirmado, inferido, pendente.

2. `section.block` numerada para cada macrofase.
   - `O que o usuario faz`
   - `Processamento do sistema`
   - `Dados e estados`
   - `Saidas e aprovacoes`
   - `Lado a lado` quando houver roles, modulos ou canais.
   - `Pendencias de validacao`

3. Timeline por macrofase.
   - Cada item tem titulo, badge de ator/tipo, badge de evidencia e corpo curto.
   - Use notas para regras importantes, nao para bugs.

4. Tabelas compactas.
   - Use para comparar roles, estados, entidades, integracoes ou antes/depois conceitual.
   - Nao use tabela para issue list.

5. Footer.
   - Nome do app, data, "blueprint ideal", fonte principal.

## Badges de evidencia

Use tres classes visuais consistentes:

```html
<span class="badge confirmed">confirmado pelo Patrick</span>
<span class="badge inferred">inferido do codigo/UI/docs</span>
<span class="badge pending">pendente de validacao</span>
```

## CSS base minimo

Use paleta escura operacional parecida com `pipeline-supply-mep.html`, mas evite copiar o arquivo inteiro. Preserve:
- largura maxima entre 1080px e 1160px;
- cards compactos com borda;
- timeline vertical;
- tabelas com header discreto;
- responsividade simples para mobile.

## Regra de linguagem

Escreva no presente ideal:
- Bom: "O sistema valida os dados e cria o historico da proposta."
- Ruim: "Hoje a validacao falha e precisa corrigir."

Quando houver incerteza:
- Bom: "A aprovacao financeira dispara onboarding automaticamente." + badge `pendente de validacao`.
- Ruim: "Talvez tenha onboarding se existir integracao."
