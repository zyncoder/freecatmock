title: Functions & Graphs
seoTitle: CAT Functions & Graphs: Domain, Composition, Functional Equations
description: Functions and graphs for CAT QA: domain and range, composite and inverse functions, even and odd functions, functional equations like f(x + y) = f(x)f(y), and graph transformations, with actual CAT questions.
keywords: CAT functions; functions questions for CAT; composite functions; functional equations CAT; graph transformations
mins: 40
===
::: concept Why this matters
Function questions in CAT are rarely about heavy theory. They ask you to evaluate a composition, decode a functional equation from a few values, or picture a graph. Plugging in small values (0, 1, 2) and spotting the pattern solves most of them.
:::

## 13.1 What a function is
A function f assigns exactly one output f(x) to each input x in its **domain**. The set of outputs is its **range**.
::: formula Common domain conditions
Square root: the expression inside ≥ 0
Fraction: the denominator ≠ 0
Logarithm: the argument > 0
:::
::: example Example 1
Domain of f(x) = √(x − 2) / (x − 5)?
x ≥ 2 and x ≠ 5: **[2, 5) ∪ (5, ∞)**.
:::

## 13.2 Composite functions
f(g(x)) means: apply g first, then f. In general f(g(x)) ≠ g(f(x)).
::: example Example 2
f(x) = 2x + 1 and g(x) = x<sup>2</sup>. Find f(g(3)) and g(f(3)).
f(9) = **19**; g(7) = **49**.
:::

## 13.3 Inverse functions
f<sup>−1</sup> undoes f. To find it, write y = f(x), solve for x, and swap. For f(x) = (2x + 3)/5, f<sup>−1</sup>(x) = (5x − 3)/2.

## 13.4 Even and odd functions
- Even: f(−x) = f(x); the graph is symmetric about the y-axis (x<sup>2</sup>, |x|).
- Odd: f(−x) = −f(x); the graph is symmetric about the origin (x<sup>3</sup>, x).

## 13.5 Functional equations
Substitute values that make the equation simple: x = y, x = 0, y = 1.
| Equation | Typical solution |
|---|---|
| f(x + y) = f(x) + f(y) | f(x) = kx |
| f(x + y) = f(x)f(y) | f(x) = a<sup>x</sup> |
| f(xy) = f(x) + f(y) | f(x) = k log x |
| f(xy) = f(x)f(y) | f(x) = x<sup>k</sup> |
::: example Example 3
f(x + y) = f(x)f(y) and f(1) = 3. Find f(4).
f(x) = 3<sup>x</sup>, so f(4) = **81**.
:::
::: example Example 4
f(mn) = f(m)f(n) for positive integers, with f(2) = 3 and f(3) = 4. Find f(12).
f(12) = f(4)f(3) = f(2)<sup>2</sup> × f(3) = 9 × 4 = **36**.
:::

## 13.6 Graph transformations
| Change | Effect on y = f(x) |
|---|---|
| f(x) + k | Shift up by k |
| f(x − h) | Shift right by h |
| −f(x) | Reflect in the x-axis |
| f(−x) | Reflect in the y-axis |
| \|f(x)\| | Reflect the part below the x-axis upwards |
| kf(x) | Stretch vertically by k |

## 13.7 Counting solutions with graphs
The number of real solutions of f(x) = g(x) equals the number of points where their graphs cross. Sketch both roughly.
::: example Example 5
How many solutions does 2<sup>x</sup> = x + 2 have?
The line y = x + 2 cuts the curve y = 2<sup>x</sup> once for negative x (near x = −1.7) and once at x = 2: **2 solutions**.
:::

::: trap Common traps
- Reading f(g(x)) in the wrong order.
- Assuming a functional equation's solution without checking the given values fit.
- Forgetting to exclude points where the denominator is zero.
:::

@@ Warm-up | untimed
Q: f(x) = 3x − 2. Find f(f(2)).
A: f(2) = 4, f(4) = <b>10</b>.
Q: Domain of f(x) = 1/(x<sup>2</sup> − 9)?
A: All real x except <b>±3</b>.
Q: Is f(x) = x<sup>4</sup> + x<sup>2</sup> even, odd or neither?
A: f(−x) = f(x): <b>even</b>.
Q: Inverse of f(x) = 4x + 7?
A: <b>f<sup>−1</sup>(x) = (x − 7)/4</b>.
@@ Medium | tracked
Q: f(x + y) = f(x) + f(y) and f(1) = 5. Find f(7).
A: f(x) = 5x, so <b>35</b>.
Q: f(x) = x<sup>2</sup> − 1 and g(x) = 2x. Solve f(g(x)) = g(f(x)).
A: 4x<sup>2</sup> − 1 = 2x<sup>2</sup> − 2, so 2x<sup>2</sup> = −1: <b>no real solution</b>.
Q: f(x) = (x + 1)/(x − 1). Find f(f(x)).
A: [(x + 1)/(x − 1) + 1]/[(x + 1)/(x − 1) − 1] = (2x)/(2) = <b>x</b>.
Q: The graph of y = |x − 3| has its vertex where?
A: At <b>(3, 0)</b>.
@@ Exam-level | 2.5 min each
Q: f(xy) = f(x)f(y) for all positive integers, f(1), f(2), f(3) are positive integers with f(1) < f(2), and f(12) = 18. Find f(18).
A: f(1) = 1 (f(1) = f(1)<sup>2</sup>). f(12) = f(2)<sup>2</sup>f(3) = 18 gives f(2) = 3, f(3) = 2 (f(2) = 1 is not allowed since f(1) < f(2)). f(18) = f(2)f(3)<sup>2</sup> = <b>12</b>.
Q: f(x + y) = f(x)f(y), f(2) = 9. Find f(4) − f(−2).
A: f(x) = 3<sup>x</sup>: 81 − 1/9 = <b>728/9</b>.
Q: For f(n) = n + 2 if n is odd and n/2 if n is even, find f(f(f(9))).
A: f(9) = 11, f(11) = 13, f(13) = <b>15</b>.
Q: How many real solutions does |x| = x<sup>2</sup> − 2 have?
A: For x ≥ 0: x<sup>2</sup> − x − 2 = 0 gives x = 2. By symmetry, x = −2. So <b>2 solutions</b>.
