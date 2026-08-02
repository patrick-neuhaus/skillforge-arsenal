# MCP Chrome Control Para Descomplica

Load quando precisar controlar uma aba Chrome ja aberta e autenticada.

## Padrao Correto

1. Inicialize Browser Use no Node REPL.
2. Liste browsers com `agent.browsers.list()`.
3. Filtre `type === "extension"`.
4. Em cada browser, use `browser.user.openTabs()` para listar abas do usuario.
5. Encontre a aba por URL/titulo.
6. Assuma controle com `browser.user.claimTab(tabId)`.
7. Use o handle retornado para Playwright.

## Snippet

```js
if (!globalThis.agent) {
  const { setupAtlasRuntime } = await import("C:/Users/Patrick Neuhaus/.codex/plugins/cache/openai-bundled/browser-use/0.1.0-alpha2/scripts/browser-client.mjs");
  await setupAtlasRuntime({ globals: globalThis });
}

const matches = [];
for (const info of (await agent.browsers.list()).filter(b => b.type === "extension")) {
  const b = await agent.browsers.get(info.id);
  const tabs = await b.user.openTabs();
  for (const t of tabs) {
    if ((t.url || "").includes("aulas.descomplica.com.br") || (t.title || "").toLowerCase().includes("descomplica")) {
      matches.push({ browser: b, tab: t });
    }
  }
}

if (matches.length !== 1) {
  throw new Error(`Esperava 1 aba Descomplica, encontrei ${matches.length}`);
}

globalThis.descomplicaTab = await matches[0].browser.user.claimTab(matches[0].tab.id);
await descomplicaTab.playwright.domSnapshot();
await display(await descomplicaTab.playwright.screenshot({ fullPage: false }));
```

## Sintomas De Rota Errada

- `tabs.list()` retorna vazio, mas `user.openTabs()` lista a aba.
- `tabs.get(tabId)` diz que nao encontrou o id retornado por `openTabs()`.
- `selected()` diz `No active tab found`.

Esses sinais significam: a aba existe, mas ainda nao foi claimada pela sessao de automacao.
