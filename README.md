<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# Amer Karim Sequences and Series Calculator

Arithmetic and geometric sequences for secondary-school maths: the nth term, the sum of the first n terms, the infinite geometric sum, recovering the common difference or ratio from two terms, and telling which kind of sequence a list is.

## What it does

- **Arithmetic sequences:** the nth term a + (n-1)d, the sum n/2 (2a + (n-1)d), and the first five terms.
- **Geometric sequences:** the nth term a r^(n-1), the sum of the first n terms (including the r = 1 case), and the infinite sum a/(1-r) only when |r| < 1.
- **From two terms:** the common difference from any two terms, the common ratio, and the first term recovered by stepping back.
- **Recognising a sequence:** whether a list of numbers is arithmetic, geometric, both or neither, with the common difference or ratio.

## Files

| File | Purpose |
|---|---|
| `index.html` | the page (Arabic, right to left) |
| `lib.js` | the maths: nth terms, sums, infinite sums, recovering d and r, recognition |
| `test.js` | Node tests: known values plus 500 random cases |

## Tests

```
node test.js
```

Checks 2, 5, 8 to ten terms, the sum from 1 to 100, geometric sums including the r = 1 case, the infinite sum, that a ratio of magnitude 1 or more is refused, recovering d and r from two terms including a negative ratio, and the sequence recognition. Then 500 random cases check that the last term matches the nth-term formula, that the sum matches the sum of the listed terms, that the recovered difference and ratio match the ones used to build the sequence, and that the infinite sum times (1 - r) gives the first term.

One limit worth knowing: when the gap between the two known terms is even, a negative ratio gives exactly the same terms as its positive twin, so only the positive root can be returned.

## Live

https://amerkarim114-hab.github.io/Amer-Karim-Sequences-Calculator/

## Author

Amer Karim. Unofficial student tool.
