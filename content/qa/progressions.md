title: Progressions & Series
seoTitle: CAT Progressions: AP, GP, Sum Formulas & Practice Questions
description: Progressions and series for CAT QA: arithmetic and geometric progressions, nth term and sum formulas, infinite GPs, common terms, recursive sequences and telescoping sums, with actual CAT questions.
keywords: CAT progressions; AP GP questions for CAT; sum of AP formula; infinite GP; sequences and series CAT
mins: 45
===
::: concept Why this matters
Progressions show up in two or three questions most years: a direct AP or GP, a recursive sequence where you spot the pattern, or a series that collapses (telescopes). A handful of formulas plus the habit of writing out the first few terms covers nearly all of them.
:::

## 14.1 Arithmetic progression (AP)
Each term is the previous term plus a fixed difference d.
::: formula AP
nth term: a<sub>n</sub> = a + (n − 1)d
Sum of n terms: S<sub>n</sub> = n/2 × [2a + (n − 1)d] = n/2 × (first + last)
:::
- The average of an AP is the average of its first and last terms.
- Three terms in AP can be written a − d, a, a + d.
::: example Example 1
How many terms of 3, 7, 11, … add to 210?
n/2 × [6 + 4(n − 1)] = 210 → n(2n + 1) = 210 → n = **10**.
:::

## 14.2 Common terms of two APs
The common terms form an AP whose difference is the LCM of the two differences. Find the first common term, then count.
::: example Example 2
How many terms are common to 3, 7, 11, …, 199 and 2, 7, 12, …, 197?
First common term 7; common difference LCM(4, 5) = 20. Terms 7, 27, …, up to 187: (187 − 7)/20 + 1 = **10**.
:::

## 14.3 Geometric progression (GP)
Each term is the previous term times a fixed ratio r.
::: formula GP
nth term: a<sub>n</sub> = ar<sup>n−1</sup>
Sum of n terms: S<sub>n</sub> = a(r<sup>n</sup> − 1)/(r − 1), for r ≠ 1
Infinite sum (|r| < 1): S = a/(1 − r)
:::
::: example Example 3
An infinite GP has first term 6 and sum 9. Find r.
6/(1 − r) = 9, so 1 − r = 2/3 and r = **1/3**.
:::

## 14.4 Means
- Arithmetic mean of a and b: (a + b)/2.
- Geometric mean: √(ab).
- Harmonic mean: 2ab/(a + b). For positive numbers, AM ≥ GM ≥ HM.

## 14.5 Standard sums
::: formula Sums of powers
1 + 2 + … + n = n(n + 1)/2
1<sup>2</sup> + 2<sup>2</sup> + … + n<sup>2</sup> = n(n + 1)(2n + 1)/6
1<sup>3</sup> + 2<sup>3</sup> + … + n<sup>3</sup> = [n(n + 1)/2]<sup>2</sup>
:::

## 14.6 Recursive sequences
When each term is defined from the previous one, write out the first few terms and look for a pattern, or rewrite the recursion.
::: example Example 4
x<sub>1</sub> = 1 and x<sub>n+1</sub> = x<sub>n</sub> + 2n. Find x<sub>10</sub>.
x<sub>10</sub> = 1 + 2(1 + 2 + … + 9) = 1 + 90 = **91**.
:::
::: shortcut Linear recursions like p → 3 + 2p
Add a constant to both sides to make it geometric: p + 3 → 2(p + 3). So (p + 3) doubles every step.
:::

## 14.7 Telescoping sums
Rewrite each term as a difference, so that most terms cancel.
::: example Example 5
Sum 1/(1 × 2) + 1/(2 × 3) + … + 1/(99 × 100).
Each term is 1/k − 1/(k + 1). The sum is 1 − 1/100 = **99/100**.
:::

::: trap Common traps
- Counting terms: from a to l in steps of d there are (l − a)/d + 1 terms.
- Using the infinite GP sum when |r| ≥ 1.
- Mixing up a<sub>n</sub> (one term) with S<sub>n</sub> (the sum).
:::

@@ Warm-up | untimed
Q: Find the 20th term of 5, 9, 13, …
A: 5 + 19 × 4 = <b>81</b>.
Q: Sum of the first 50 natural numbers?
A: 50 × 51/2 = <b>1,275</b>.
Q: Find the 6th term of 2, 6, 18, …
A: 2 × 3<sup>5</sup> = <b>486</b>.
Q: Sum of the infinite GP 8 + 4 + 2 + …?
A: 8/(1 − 1/2) = <b>16</b>.
@@ Medium | tracked
Q: The 4th term of an AP is 14 and the 10th is 38. Find the first term.
A: 6d = 24, d = 4; a = 14 − 12 = <b>2</b>.
Q: How many two-digit numbers are divisible by 7?
A: 14 to 98: (98 − 14)/7 + 1 = <b>13</b>.
Q: Sum of the squares of 1 to 10?
A: 10 × 11 × 21/6 = <b>385</b>.
Q: Three numbers in AP sum to 24 and multiply to 440. Find them.
A: a = 8; (8 − d)(8)(8 + d) = 440, so 64 − d<sup>2</sup> = 55 and d = 3: <b>5, 8, 11</b>.
@@ Exam-level | 2.5 min each
Q: A town's population is p at the start of a year and 3 + 2p at the start of the next. If it is 1,000 at the start of 2020, what is it at the start of 2030?
A: (p + 3) doubles each year: 1,003 × 2<sup>10</sup> − 3 = <b>1,027,069</b>.
Q: In an AP with positive difference, the square of the 5th term equals the product of the 2nd and 11th terms. Find a : d.
A: (a + 4d)<sup>2</sup> = (a + d)(a + 10d) → a<sup>2</sup> + 8ad + 16d<sup>2</sup> = a<sup>2</sup> + 11ad + 10d<sup>2</sup> → 6d<sup>2</sup> = 3ad → a = 2d: <b>2 : 1</b>.
Q: Sum (2n + 1) + (2n + 3) + … + (2n + 39) = 1,200. Find n.
A: 20 terms; sum = 40n + (1 + 3 + … + 39) = 40n + 400 = 1,200, so n = <b>20</b>.
Q: Find 1/(√1 + √2) + 1/(√2 + √3) + … + 1/(√99 + √100).
A: Each term is √(k + 1) − √k, so the sum is √100 − √1 = <b>9</b>.
