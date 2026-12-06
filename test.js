const S = require('./lib.js');
const a = require('assert');
const close = (x, y, e) => a.ok(Math.abs(x - y) < (e || 1e-9), x + ' != ' + y);

// arithmetic
close(S.arithmeticNth(2, 3, 10), 29);
close(S.arithmeticNth(5, -2, 4), -1);
close(S.arithmeticSum(2, 3, 10), 155);
close(S.arithmeticSum(1, 1, 100), 5050);
a.deepStrictEqual(S.arithmeticTerms(1, 2, 5), [1, 3, 5, 7, 9]);
close(S.arithmeticSum(1, 2, 5), 25);

// geometric
close(S.geometricNth(1, 2, 10), 512);
close(S.geometricNth(3, 0.5, 4), 0.375);
close(S.geometricSum(1, 2, 10), 1023);
close(S.geometricSum(1, 0.5, 10), 1.998046875);
close(S.geometricSum(5, 1, 7), 35);
close(S.geometricInfinite(1, 0.5), 2);
close(S.geometricInfinite(4, -0.5), 4 / 1.5);
a.throws(() => S.geometricInfinite(1, 1));
a.throws(() => S.geometricInfinite(1, -2));
a.deepStrictEqual(S.geometricTerms(1, 3, 4), [1, 3, 9, 27]);

// recovering the difference and the ratio
close(S.commonDifference(5, 1, 29, 10), 24 / 9);
close(S.commonDifference(29, 10, 5, 1), 24 / 9);
close(S.commonRatio(1, 1, 512, 10), 2);
close(S.commonRatio(512, 10, 1, 1), 2);
close(S.commonRatio(2, 1, -54, 4), -3);
a.throws(() => S.commonRatio(1, 1, -8, 3) === NaN);
a.throws(() => S.commonDifference(1, 2, 2, 2));

// recognising a sequence
a.deepStrictEqual(S.isArithmetic([3, 7, 11, 15]), { arithmetic: true, d: 4 });
a.strictEqual(S.isArithmetic([1, 2, 4]).arithmetic, false);
a.deepStrictEqual(S.isGeometric([2, 6, 18]), { geometric: true, r: 3 });
a.strictEqual(S.isGeometric([1, 2, 6]).geometric, false);
a.strictEqual(S.isGeometric([0, 1, 2]).geometric, false);

// validation
a.throws(() => S.arithmeticNth(1, 2, 0));
a.throws(() => S.arithmeticNth(1, 2, 2.5));
a.throws(() => S.arithmeticSum(1, 2, -3));
a.throws(() => S.geometricSum(1, 2, 0));
a.throws(() => S.isArithmetic([1]));

// random: the sums match the terms, the nth term matches the list, and recovery inverts
let seed = 89;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let i = 0; i < 500; i++) {
  const a0 = Math.round((rnd() - 0.5) * 40), d = Math.round((rnd() - 0.5) * 20), n = 1 + Math.floor(rnd() * 30);
  const terms = S.arithmeticTerms(a0, d, n);
  a.strictEqual(terms.length, n);
  close(terms[n - 1], S.arithmeticNth(a0, d, n), 1e-9);
  close(terms.reduce((s, x) => s + x, 0), S.arithmeticSum(a0, d, n), 1e-9);
  if (n > 1) close(S.commonDifference(terms[0], 1, terms[n - 1], n), d, 1e-9);
  if (n > 1) a.ok(S.isArithmetic(terms).arithmetic);

  const g0 = Math.round((rnd() - 0.5) * 10) || 2;
  const r = Math.round((rnd() * 4 - 2) * 10) / 10 || 0.5;
  const gn = 1 + Math.floor(rnd() * 12);
  const gterms = S.geometricTerms(g0, r, gn);
  close(gterms[gn - 1], S.geometricNth(g0, r, gn), 1e-9 * Math.max(1, Math.abs(gterms[gn - 1])));
  const gs = S.geometricSum(g0, r, gn);
  close(gs, gterms.reduce((s, x) => s + x, 0), 1e-9 * Math.max(1, Math.abs(gs)));
  if (Math.abs(r) > 1e-9 && gn > 1 && !(r < 0 && (gn - 1) % 2 === 0)) close(S.commonRatio(g0, 1, gterms[gn - 1], gn), r, 1e-9);
  if (Math.abs(r) < 1) close(S.geometricInfinite(g0, r) * (1 - r), g0, 1e-12);
}
console.log('sequences tests passed (500 random cases)');
