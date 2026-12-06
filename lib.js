// Amer Karim Sequences and Series Calculator (no DOM)
(function (root) {
  'use strict';

  function int(v, name) {
    var n = Number(v);
    if (!isFinite(n) || Math.floor(n) !== n) throw new Error('القيمة ' + name + ' لازم تكون عددًا صحيحًا');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positiveInt(v, name) {
    var n = int(v, name);
    if (n < 1) throw new Error('العدد ' + name + ' لازم يكون 1 أو أكثر');
    return n;
  }

  function arithmeticNth(a, d, n) { return real(a, 'a') + (positiveInt(n, 'n') - 1) * real(d, 'd'); }
  function arithmeticSum(a, d, n) {
    n = positiveInt(n, 'n');
    return n / 2 * (2 * real(a, 'a') + (n - 1) * real(d, 'd'));
  }
  function arithmeticTerms(a, d, n) {
    n = positiveInt(n, 'n');
    var out = [];
    for (var i = 0; i < n; i++) out.push(real(a, 'a') + i * real(d, 'd'));
    return out;
  }

  function geometricNth(a, r, n) { return real(a, 'a') * Math.pow(real(r, 'r'), positiveInt(n, 'n') - 1); }
  function geometricSum(a, r, n) {
    n = positiveInt(n, 'n');
    a = real(a, 'a'); r = real(r, 'r');
    if (Math.abs(r - 1) < 1e-12) return a * n;
    return a * (1 - Math.pow(r, n)) / (1 - r);
  }
  function geometricInfinite(a, r) {
    a = real(a, 'a'); r = real(r, 'r');
    if (Math.abs(r) >= 1) throw new Error('المجموع اللانهائي يوجد فقط عندما تكون |r| < 1');
    return a / (1 - r);
  }
  function geometricTerms(a, r, n) {
    n = positiveInt(n, 'n');
    var out = [];
    for (var i = 0; i < n; i++) out.push(real(a, 'a') * Math.pow(real(r, 'r'), i));
    return out;
  }

  // Find the common difference from two terms: a_m and a_n
  function commonDifference(am, m, an, n) {
    m = positiveInt(m, 'm'); n = positiveInt(n, 'n');
    if (m === n) throw new Error('الترتيبان لازم يختلفا');
    return (real(an, 'a_n') - real(am, 'a_m')) / (n - m);
  }
  // When the gap between the two terms is even, a negative ratio gives the same terms as its
  // positive twin, so only the positive root can be returned.
  function commonRatio(am, m, an, n) {
    m = positiveInt(m, 'm'); n = positiveInt(n, 'n');
    if (m === n) throw new Error('الترتيبان لازم يختلفا');
    am = real(am, 'a_m'); an = real(an, 'a_n');
    if (am === 0) throw new Error('لا يمكن القسمة على صفر');
    var ratio = an / am;
    if (ratio < 0 && (n - m) % 2 === 0) throw new Error('لا يوجد أساس حقيقي بهذه القيم');
    var r = Math.pow(Math.abs(ratio), 1 / (n - m));
    return ratio < 0 ? -r : r;
  }

  function isArithmetic(terms) {
    if (!terms || terms.length < 2) throw new Error('محتاج حدين على الأقل');
    var d = real(terms[1], 'a2') - real(terms[0], 'a1');
    for (var i = 2; i < terms.length; i++) {
      if (Math.abs((real(terms[i], 'a') - real(terms[i - 1], 'a')) - d) > 1e-9) return { arithmetic: false };
    }
    return { arithmetic: true, d: d };
  }
  function isGeometric(terms) {
    if (!terms || terms.length < 2) throw new Error('محتاج حدين على الأقل');
    if (Number(terms[0]) === 0) return { geometric: false };
    var r = Number(terms[1]) / Number(terms[0]);
    for (var i = 2; i < terms.length; i++) {
      if (Math.abs(Number(terms[i]) / Number(terms[i - 1]) - r) > 1e-9) return { geometric: false };
    }
    return { geometric: true, r: r };
  }

  var api = {
    arithmeticNth: arithmeticNth, arithmeticSum: arithmeticSum, arithmeticTerms: arithmeticTerms,
    geometricNth: geometricNth, geometricSum: geometricSum, geometricInfinite: geometricInfinite,
    geometricTerms: geometricTerms, commonDifference: commonDifference, commonRatio: commonRatio,
    isArithmetic: isArithmetic, isGeometric: isGeometric
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SeqCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
