title: Logarithms, Indices & Surds
seoTitle: CAT Logarithms & Indices: Rules, Surds & Practice Questions
description: Logarithms, indices and surds for CAT QA: laws of exponents, solving exponential equations, log rules, change of base, domain conditions and surds, with worked examples and actual CAT questions.
keywords: CAT logarithms; log questions for CAT; laws of indices; exponential equations CAT; surds and indices
mins: 45
===
::: concept Why this matters
Logs and indices appear two or three times a slot, and almost always reduce to the same few rules. The questions reward rewriting everything with a common base. They also punish forgetting that a logarithm is defined only for positive arguments and valid bases.
:::

## 12.1 Laws of indices
::: formula Indices
a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>, a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup>, (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>
a<sup>0</sup> = 1, a<sup>−n</sup> = 1/a<sup>n</sup>, a<sup>1/n</sup> = ⁿ√a
(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup>
:::
::: shortcut Same base, same exponent
If a<sup>x</sup> = a<sup>y</sup> (a > 0, a ≠ 1), then x = y. So rewrite both sides with one base: 8 = 2<sup>3</sup>, 0.25 = 2<sup>−2</sup>, √27 = 3<sup>3/2</sup>.
:::
::: example Example 1
Solve 4<sup>x+1</sup> = 32.
2<sup>2x+2</sup> = 2<sup>5</sup>, so 2x + 2 = 5 and x = **3/2**.
:::

## 12.2 Exponential equations with substitution
If the same power appears more than once, substitute it.
::: example Example 2
Solve 9<sup>x</sup> − 4 × 3<sup>x</sup> + 3 = 0.
Let t = 3<sup>x</sup>: t<sup>2</sup> − 4t + 3 = 0, so t = 1 or 3, and **x = 0 or 1**.
:::

## 12.3 Logarithms
log<sub>a</sub> N = x means a<sup>x</sup> = N. It is defined only when N > 0, a > 0 and a ≠ 1.
::: formula Log rules
log(mn) = log m + log n; log(m/n) = log m − log n
log(m<sup>k</sup>) = k log m
Change of base: log<sub>a</sub> b = log b / log a
log<sub>a</sub> b × log<sub>b</sub> a = 1; log<sub>a<sup>k</sup></sub> b = (1/k) log<sub>a</sub> b
a<sup>log<sub>a</sub> N</sup> = N
:::
::: example Example 3
Find log<sub>2</sub> 8 + log<sub>3</sub> (1/9) + log<sub>5</sub> √5.
3 + (−2) + 1/2 = **3/2**.
:::

## 12.4 Solving log equations
Combine logs into one, convert to exponential form, solve, and then **check the domain**.
::: example Example 4
Solve log<sub>2</sub>(x + 2) + log<sub>2</sub>(x − 2) = 5.
(x + 2)(x − 2) = 32, so x<sup>2</sup> = 36 and x = ±6. Only x = 6 keeps both arguments positive: **x = 6**.
:::

## 12.5 Log values worth knowing
log<sub>10</sub> 2 ≈ 0.301, log<sub>10</sub> 3 ≈ 0.477, log<sub>10</sub> 7 ≈ 0.845. From these, log 5 = 1 − log 2 ≈ 0.699. The number of digits in N is ⌊log<sub>10</sub> N⌋ + 1.
::: example Example 5
How many digits does 2<sup>50</sup> have?
50 × 0.301 = 15.05, so **16 digits**.
:::

## 12.6 Surds
- √a × √b = √(ab); rationalise 1/(√a + √b) by multiplying by (√a − √b): it becomes (√a − √b)/(a − b).
- To compare surds, raise them to a common power: compare ³√3 and √2 by raising to the 6th power: 9 versus 8, so ³√3 is larger.
::: example Example 6
Simplify 1/(√3 + √2) + 1/(√4 + √3).
(√3 − √2) + (√4 − √3) = 2 − √2 ≈ **0.586**. Sums like this telescope.
:::

::: trap Common traps
- log(m + n) is not log m + log n.
- Not checking that solutions keep every log argument positive.
- In log<sub>x</sub> questions, the base x must be positive and not 1.
:::

@@ Warm-up | untimed
Q: Simplify (27)<sup>2/3</sup> × (16)<sup>−1/4</sup>.
A: 9 × 1/2 = <b>9/2</b>.
Q: Find log<sub>3</sub> 243.
A: 3<sup>5</sup> = 243, so <b>5</b>.
Q: Solve 2<sup>x−1</sup> = 16.
A: x − 1 = 4, so x = <b>5</b>.
Q: Simplify log 25 + log 4 (base 10).
A: log 100 = <b>2</b>.
@@ Medium | tracked
Q: If log<sub>10</sub> 2 = 0.301, find log<sub>10</sub> 80.
A: log 8 + log 10 = 0.903 + 1 = <b>1.903</b>.
Q: Solve log<sub>x</sub> 64 = 3.
A: x<sup>3</sup> = 64, so x = <b>4</b>.
Q: Solve 5<sup>2x</sup> − 6 × 5<sup>x</sup> + 5 = 0.
A: t = 5<sup>x</sup>: t = 1 or 5, so <b>x = 0 or 1</b>.
Q: Find log<sub>4</sub> 8 × log<sub>2</sub> 16.
A: (3/2) × 4 = <b>6</b>.
@@ Exam-level | 2.5 min each
Q: If log<sub>2</sub> x + log<sub>4</sub> x + log<sub>16</sub> x = 7, find x.
A: log<sub>2</sub> x × (1 + 1/2 + 1/4) = 7, so log<sub>2</sub> x = 4 and x = <b>16</b>.
Q: If 3<sup>a</sup> = 5<sup>b</sup> = 15<sup>c</sup>, express c in terms of a and b.
A: Let each equal k. 3 = k<sup>1/a</sup>, 5 = k<sup>1/b</sup>, 15 = k<sup>1/c</sup>, so 1/c = 1/a + 1/b and <b>c = ab/(a + b)</b>.
Q: How many digits does 3<sup>40</sup> have? (log 3 = 0.477)
A: 40 × 0.477 = 19.08, so <b>20 digits</b>.
Q: For which x is log<sub>2</sub>(x<sup>2</sup> − 5x + 6) defined?
A: (x − 2)(x − 3) > 0: <b>x < 2 or x > 3</b>.
