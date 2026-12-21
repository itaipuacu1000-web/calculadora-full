// Valida os geradores de conta e a conferência, abrindo o index.html no navegador.
// Uso: npm test
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const POR_COMBINACAO = 100;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const erros = [];
  page.on('pageerror', e => erros.push(e.message));
  await page.goto(pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href);

  const resultado = await page.evaluate(n => {
    const ruins = [];
    let total = 0;
    for (let grau = 1; grau <= 3; grau++)
      for (let dif = 0; dif < 3; dif++)
        for (const exato of [true, false])
          for (let k = 0; k < n; k++) {
            const c = criaConta(grau, dif, exato);
            total++;
            let porque = '';
            try {
              // 1) as raízes da conta são as raízes da equação
              const e = monta(c.eq);
              if (c.rs.length !== grau) porque = 'quantidade de raízes';
              else if (!c.rs.every(r => Math.abs(e.l(r) - e.r(r)) < 1e-6 * Math.max(1, Math.abs(e.l(r))))) porque = 'raiz não satisfaz a equação';
              // 2) grau e tipo de resposta
              if (!porque && (exato ? !c.rs.every(Number.isInteger) : !c.rs.some(r => !Number.isInteger(r)))) porque = 'tipo de resposta';
              if (!porque && grau < 3) {
                const o = parse(c.eq), q = add(o.l, o.r, -1);
                if (q.length !== grau + 1) porque = 'grau da equação';
              }
              // 3) a calculadora acha a mesma quantidade de soluções
              if (!porque && (resolver(c.eq).res.match(/x/g) || []).length !== grau) porque = 'resolver';
              // 4) a resolução pronta é aceita pela conferência
              if (!porque) {
                conta = c;
                const r = conferir(c.eq, resolucao());
                if (r.res !== '✓ Está certo!') porque = 'conferência da resolução pronta';
              }
            } catch (err) { porque = 'erro: ' + err; }
            if (porque) ruins.push({ grau, dif, exato, eq: c.eq, rs: c.rs.join(';'), porque });
          }
    return { total, ruins: ruins.slice(0, 10), nRuins: ruins.length };
  }, POR_COMBINACAO);

  await browser.close();
  console.log(`Contas testadas: ${resultado.total}`);
  if (resultado.nRuins || erros.length) {
    console.log(`Falhas: ${resultado.nRuins}`);
    console.log(resultado.ruins);
    if (erros.length) console.log('Erros na página:', erros);
    process.exit(1);
  }
  console.log('Tudo certo.');
})();
