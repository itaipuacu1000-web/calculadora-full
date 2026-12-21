# Calculadora de equações

Calculadora para celular e computador, em **um único arquivo** (`index.html`), sem instalar nada e sem internet depois de aberta. Resolve equações de 1º, 2º e 3º grau (e outras), confere a resolução que você fez no caderno e cria exercícios para treinar.

**Experimente:** https://claude.ai/artifact/EwdUdda9xggRY8CcutCAQV

| Resolver | Conferir minha conta | Criador de contas |
|---|---|---|
| ![Modo Resolver](docs/img/resolver.png) | ![Modo Conferir minha conta](docs/img/conferir.png) | ![Modo Criador de contas](docs/img/criador.png) |

## O que ela faz

- **Resolver:** digite a equação como no caderno (`x² - 5x + 6 = 0`, `3(x - 1) = x/2 + 7`, `√(x) + 1 = 2`, `2^x = 32`...). As de 1º e 2º grau saem com passo a passo (Δ e Bhaskara).
- **Conferir minha conta:** escreva sua resolução, um passo por linha. Cada linha recebe ✓, ✗ ou ?, e o primeiro erro vem explicado (sinal trocado, conta do Δ errada, esqueceu de dividir por 2a...).
- **Criador de contas:** gera exercícios por grau (1 a 3), dificuldade (fácil, médio e difícil), tipo de resposta (número exato ou com vírgula) e jeito de escrever (`2x` ou `2 × x`). Há dezenas de formatos de conta, não só números diferentes.

## Como usar

1. Abra o `index.html` no navegador (duplo clique no computador, ou pelo link acima).
2. No celular, use as teclas da tela. O botão **abc** abre o teclado do aparelho.
3. No computador, digite direto e aperte **Enter**.

Para publicar como site, ative o GitHub Pages: **Settings → Pages → Branch `main`, pasta `/ (root)`**. O endereço será `https://itaipuacu1000-web.github.io/calculadora-full/`.

## Documentação

A explicação completa está em [`docs/DOCUMENTACAO.md`](docs/DOCUMENTACAO.md): sintaxe aceita, como cada modo funciona, como o código está organizado, limites conhecidos e como rodar os testes.

## Testes

```bash
npm install
npx playwright install chromium
npm test
```

O teste gera milhares de contas em todos os graus e dificuldades e confirma que cada uma tem as soluções esperadas e que o passo a passo sai certo.

## Estrutura

```
index.html              a calculadora inteira (HTML, CSS e JavaScript)
docs/DOCUMENTACAO.md    documentação detalhada
docs/img/               imagens usadas neste README
tests/                  testes dos geradores de conta
```
