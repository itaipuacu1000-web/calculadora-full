# Documentação da Calculadora de equações

Este documento descreve o que a calculadora faz, como usar cada modo, como o código funciona por dentro e quais são os limites conhecidos.

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Como escrever uma equação](#2-como-escrever-uma-equação)
3. [Modo Resolver](#3-modo-resolver)
4. [Modo Conferir minha conta](#4-modo-conferir-minha-conta)
5. [Modo Criador de contas](#5-modo-criador-de-contas)
6. [Como o código está organizado](#6-como-o-código-está-organizado)
7. [Dados salvos no navegador](#7-dados-salvos-no-navegador)
8. [Testes](#8-testes)
9. [Limites conhecidos](#9-limites-conhecidos)
10. [Como publicar](#10-como-publicar)

---

## 1. Visão geral

A calculadora é uma página única (`index.html`) com HTML, CSS e JavaScript no mesmo arquivo. Não usa bibliotecas externas nem faz pedidos à internet. Funciona em celular e computador: no celular as teclas da tela evitam abrir o teclado do aparelho, e no computador dá para digitar direto.

Ela tem três modos, escolhidos pelos botões do topo:

| Modo | Para que serve |
|---|---|
| **Resolver** | Resolver uma equação e mostrar o passo a passo quando possível |
| **Conferir minha conta** | Verificar linha por linha uma resolução feita pela pessoa |
| **Criador de contas** | Gerar exercícios para treinar, com correção na hora |

## 2. Como escrever uma equação

A equação é escrita como no caderno. O sinal `=` é obrigatório para resolver (sem ele, a calculadora só faz a conta).

| Para escrever | Digite | Observações |
|---|---|---|
| Incógnita | `x` | Só existe uma incógnita: `x` |
| Potência | `x²`, `x³` ou `x^4` | Expoentes de 0 a 10 no cálculo exato |
| Multiplicação | `2x`, `3(x - 1)`, `2 × 3` ou `2*3` | A multiplicação colada (`2x`) é entendida |
| Divisão e fração | `x/2`, `÷` ou o botão **a/b Fração** | A equação é desenhada com a fração em pé |
| Raiz quadrada | `√(x + 5)` ou `√x` | Tecla **√** |
| Raiz cúbica | `∛x` | Em **Mais funções** |
| Decimais | `2,5` ou `2.5` | A vírgula é aceita |
| Seno, cosseno, tangente | `sen(x)`, `cos(x)`, `tg(x)` | Ângulos em **graus** |
| Logaritmos | `log(x)` (base 10), `ln(x)` | Em **Mais funções** |
| Módulo | `abs(x - 2)` | Em **Mais funções** |
| Constantes | `π`, `e` | Em **Mais funções** |

No modo **Conferir minha conta** também valem `Δ`, `±` e a palavra `ou`.

## 3. Modo Resolver

Digite a equação e toque em **Resolver** (ou aperte Enter no computador).

### 3.1 Passo a passo (1º e 2º grau)

- **1º grau:** leva tudo para um lado, isola o termo com x e divide.
- **2º grau:** mostra os coeficientes a, b e c, o Δ (`b² - 4ac`), a fórmula de Bhaskara, as raízes e o vértice da parábola. Se Δ < 0, mostra as raízes complexas.
- **x no denominador:** mostra a condição de existência (por exemplo `x - 1 ≠ 0`) e descarta a resposta que zera um denominador.
- **x dentro de raiz:** isola a raiz, eleva os dois lados ao quadrado e **testa cada resposta na equação original**, porque elevar ao quadrado pode criar uma solução falsa.

### 3.2 Outras equações (cálculo numérico)

Quando a equação não cabe no passo a passo (grau 3 ou maior, `2^x = 32`, `log(x) = 2`, `sen(x) = 0,5`, `abs(x - 2) = 3`, duas raízes diferentes etc.), a calculadora procura as soluções reais por aproximação:

1. Testa valores de x de -200 a 200 em passos de 0,01 e alguns valores muito maiores.
2. Onde a diferença entre os dois lados muda de sinal, refina a solução por bissecção.
3. Para polinômios de grau 3 ou maior, também calcula as raízes complexas (método de Durand-Kerner).
4. Em trigonometria, mostra só as soluções de -360° a 360°.

O resultado é **aproximado** e a lista mostra no máximo 60 soluções. Nesse caminho o resumo é curto, sem ensinar o método.

### 3.3 Resultados especiais

| Situação | O que aparece |
|---|---|
| Os dois lados ficam iguais (`x + 1 = x + 1`) | Infinitas soluções |
| O x some e a igualdade é falsa (`x + 1 = x`) | Sem solução |
| Δ < 0 | Raízes complexas |
| Conta sem x e sem `=` (`2 + 3 × 4`) | O resultado da conta |

## 4. Modo Conferir minha conta

Escreva a equação no primeiro campo e sua resolução no segundo, **um passo por linha**, e toque em **Conferir**.

```
x² - 5x + 6 = 0
a = 1, b = -5, c = 6
Δ = (-5)² - 4 × 1 × 6 = 1
x = (5 ± 1) / 2
x1 = 3
x2 = 2
```

Cada linha recebe uma marca:

| Marca | Significado |
|---|---|
| ✓ | A linha está certa |
| ✗ | A linha está errada. O primeiro erro vem explicado e as linhas seguintes pedem para corrigir ele primeiro |
| ? | A calculadora não conseguiu ler a linha. Ela não diz que está certa |

### O que é conferido

- **Passos equivalentes:** uma linha como `2x = 11 - 3` é aceita se tiver as mesmas soluções da equação original. Para 1º e 2º grau, a calculadora compara os polinômios (que precisam ser proporcionais).
- **Coeficientes:** `a = 1, b = -5, c = 6` é comparado com a equação levada para a forma `... = 0`.
- **Delta:** `Δ = ...` pode ter vários `=` na mesma linha; cada parte é calculada.
- **Raízes:** `x = 3`, `x₁ = 3`, `x' = 3`, `x = 2 ou x = 3` e `S = {2, 3}` são aceitos. Também vale `x = (5 ± 1)/2`.
- **Sem solução:** `não tem raiz real`, `sem solução` e `∅` são aceitos quando é verdade.
- **Raízes faltando:** se os passos estão certos, mas falta uma raiz, a calculadora avisa.

### Dicas de erro

Nos casos comuns a explicação aponta a causa provável: sinal trocado ao passar um termo de lado, divisão invertida, esquecer de dividir por 2a, sinal de `-4ac`, `b²` sem parênteses quando b é negativo, e valor que zera um denominador.

### Frações

Se a equação tem coeficientes com frações (como `1/3`), a calculadora confere os passos já multiplicados por um número que deixa os coeficientes limpos (por exemplo, por 3).

## 5. Modo Criador de contas

Escolha as opções e toque em **Nova conta**.

| Opção | Valores |
|---|---|
| Grau | 1º, 2º ou 3º grau |
| Dificuldade | Fácil, médio ou difícil |
| Resposta | **Número exato** (respostas inteiras) ou **Com vírgula** (pelo menos uma resposta decimal) |
| Escrita | **Junto** (`2x`) ou **Separado** (`2 × x`) |

Cada conta tem campos para as respostas (um por raiz, em qualquer ordem). Os botões são:

| Botão | O que faz |
|---|---|
| **Verificar** | Marca cada campo de verde ou vermelho e diz quantas raízes você acertou |
| **Mostrar resposta** | Mostra as respostas (não conta ponto) |
| **Ver passo a passo** | Abre o **Conferir minha conta** com a equação e uma resolução completa já escrita, toda marcada com ✓ |
| **Conferir minha conta** | Abre o **Conferir minha conta** com a equação, para você escrever a sua resolução |
| **🗑 Apagar conta** | Tira a conta da tela. A contagem de acertos continua |

O contador **Contas acertadas** sobe uma vez por conta, e só se você acertar sem ter pedido a resposta ou o passo a passo antes.

### Formatos de conta

Os números são sorteados, e o **corpo da conta** também: cada dificuldade tem vários formatos, e o sorteio evita repetir o mesmo formato em seguida.

| Grau | Fácil | Médio | Difícil |
|---|---|---|---|
| 1º grau | 16 formatos | 15 formatos | 15 formatos |
| 2º grau | 12 formatos | 11 formatos | 11 formatos |
| 3º grau | 1 formato | 1 formato | 1 formato |

Exemplos:

- **1º grau fácil:** `4x + 3 = 35`, `x/4 - 8 = -7`, `20 - 3x = 2`
- **1º grau médio:** `6(x + 3) = -42`, `x/2 + x/3 = 10`, `5 - 2x = 9 - 3x`
- **1º grau difícil:** `(4x + 8)/4 = (3x + 5)/2`, `2(x + 9) = 4(x - 3) + 68`
- **2º grau fácil:** `x² - 7x = -6`, `(x - 7)(x - 2) = 0`, `2x² = 18`, `x² - 9x = 0`
- **2º grau médio:** `x(x - 16) + 5 = -58`, `(x - 4)² = 4`, `2(x² - 21x) = -216`
- **2º grau difícil:** `(3x + 78)(x + 9) = -198`, `3(x - 8)² = 147`, `(x² - 27x)/5 = -32,4`
- **3º grau:** polinômio completo; no fácil com resposta exata, uma das raízes é zero

Toda conta gerada tem uma solução (1º grau), duas soluções reais diferentes (2º grau) ou três (3º grau). As respostas estão certas por construção, porque a conta é montada a partir das raízes sorteadas.

## 6. Como o código está organizado

Tudo está em `index.html`. As partes principais (nomes das funções em JavaScript):

| Parte | Função | O que faz |
|---|---|---|
| Leitura da equação | `parse` | Lê o texto e transforma cada lado em uma fração de polinômios. Cuida de frações, parênteses, potências e uma raiz quadrada com x |
| Solução exata | `solve` | 1º e 2º grau com passo a passo, condições de existência e teste de soluções falsas |
| Solução numérica | `monta`, `reais`, `complexas`, `geral` | Equações gerais por busca de raízes (seção 3.2) |
| Escolha do caminho | `resolver` | Tenta `solve`; se não servir, usa `geral` |
| Conferência | `confere`, `confereGeral`, `conferir` | Verificam a resolução da pessoa (1º/2º grau e o caso geral) |
| Desenho das frações | `bonito`, `fracao` | Mostra `a/b` com numerador em cima e denominador embaixo |
| Gerador de contas | `criaConta`, `eq1`, `eq2` | Sorteiam raízes e montam a conta; `eq1` e `eq2` guardam os formatos do 1º e 2º grau |
| Resolução pronta | `resolucao` | Escreve a resolução completa usada por **Ver passo a passo** |

### Como uma conta é gerada

1. Sorteia as raízes (inteiras ou com vírgula, conforme a opção).
2. Monta o polinômio a partir delas.
3. Escolhe um **formato** da dificuldade pedida e escreve a equação nesse formato, de modo que as raízes continuem as mesmas.
4. Descarta formatos que dariam números feios (por exemplo, vírgula dentro de parênteses quando a resposta é exata) e sorteia outro.

Cada formato é uma função pequena. Para acrescentar um novo, basta incluir mais uma linha na lista da dificuldade em `eq1` ou `eq2`, devolvendo o texto da equação (ou `null` se aquelas raízes não servirem para o formato). Nos formatos que fixam as próprias raízes (como `x² = 49`), a função devolve também a lista `rs`.

## 7. Dados salvos no navegador

A página guarda no `localStorage` do próprio navegador (nada é enviado para fora):

| Chave | Conteúdo |
|---|---|
| `eq` | A última equação digitada |
| `minha` | A última resolução escrita no modo Conferir |
| `modo` | O modo aberto por último |
| `criador` | A conta atual, as opções escolhidas e a contagem de acertos |

Esses dados ficam só naquele navegador e naquele aparelho. Se o navegador bloquear o armazenamento, a calculadora funciona normalmente, só não lembra do que estava feito.

## 8. Testes

Os testes ficam em `tests/validar-geradores.js` e usam o Playwright para abrir a página e chamar as funções dela.

```bash
npm install
npx playwright install chromium
npm test
```

O teste percorre todos os graus, dificuldades e tipos de resposta, gerando milhares de contas, e confere que:

- a equação tem o grau esperado e as raízes da conta são as raízes reais da equação;
- no modo exato as raízes são inteiras, e no modo com vírgula pelo menos uma é decimal;
- a calculadora (`resolver`) chega às mesmas raízes;
- a resolução do **Ver passo a passo** é aceita pelo **Conferir minha conta** com ✓ em todas as linhas.

Se algo falhar, o teste imprime as primeiras contas com problema.

## 9. Limites conhecidos

- Só existe uma incógnita (`x`). Sistemas com x e y não são resolvidos.
- Inequações (`>` e `<`), derivadas e integrais não são suportadas.
- No passo a passo exato, só entra **um tipo de raiz com x** por equação e não há raiz dentro de raiz. Esses casos vão para o cálculo numérico quando possível.
- O cálculo numérico é aproximado e pode não achar soluções muito grandes ou muito próximas umas das outras. Em trigonometria mostra só de -360° a 360°.
- No **Conferir minha conta**, escreva só a matemática, sem frases no meio das linhas. Linhas que ela não entende ficam com `?`.
- O 3º grau do **Criador de contas** tem um formato só por dificuldade.
- O ícone da página no claude.ai é o Σ, porque o sistema só aceita nomes de uma lista fixa que não tem calculadora. Dentro do `index.html` há um ícone de calculadora próprio para a aba do navegador.

## 10. Como publicar

- **Abrir direto:** baixe o `index.html` e abra no navegador.
- **GitHub Pages:** em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`. Depois de um ou dois minutos o site fica em `https://itaipuacu1000-web.github.io/calculadora-full/`.
- **Atualizar:** troque o `index.html` e envie ao repositório. Não há etapa de compilação.
