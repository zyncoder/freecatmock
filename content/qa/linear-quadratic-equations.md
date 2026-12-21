title: Linear & Quadratic Equations
seoTitle: CAT Linear & Quadratic Equations: Roots, Discriminant, Practice
description: Linear and quadratic equations for CAT QA: solving systems, consistency conditions, sum and product of roots, the discriminant, and word problems turned into equations, with actual CAT questions.
keywords: CAT quadratic equations; sum and product of roots; discriminant questions; linear equations CAT; algebra for CAT
mins: 45
===
::: concept Why this matters
Algebra is about a quarter of the QA section, and equations are its base. Most CAT equation questions avoid heavy solving: they test whether you know the relations between roots and coefficients, when a system has one, none or many solutions, and how to set up a word problem cleanly.
:::

## 10.1 Linear equations in two variables
A pair a<sub>1</sub>x + b<sub>1</sub>y = c<sub>1</sub>, a<sub>2</sub>x + b<sub>2</sub>y = c<sub>2</sub>:
| Condition | Solutions |
|---|---|
| a<sub>1</sub>/a<sub>2</sub> ≠ b<sub>1</sub>/b<sub>2</sub> | Exactly one |
| a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> ≠ c<sub>1</sub>/c<sub>2</sub> | None (parallel lines) |
| a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> = c<sub>1</sub>/c<sub>2</sub> | Infinitely many |
::: example Example 1
For which k do kx + 2y = 5 and 8x + ky = 10 have a unique solution?
Unique unless k/8 = 2/k, that is k<sup>2</sup> = 16. So **k ≠ ±4**.
:::

## 10.2 Quadratic equations
ax<sup>2</sup> + bx + c = 0 has roots x = [−b ± √(b<sup>2</sup> − 4ac)]/2a.
::: formula Roots and coefficients
Sum of roots α + β = −b/a
Product αβ = c/a
α<sup>2</sup> + β<sup>2</sup> = (α + β)<sup>2</sup> − 2αβ
(α − β)<sup>2</sup> = (α + β)<sup>2</sup> − 4αβ
:::
::: example Example 2
If α and β are the roots of x<sup>2</sup> − 5x + 3 = 0, find α<sup>2</sup> + β<sup>2</sup>.
Sum 5, product 3: 25 − 6 = **19**.
:::

## 10.3 The discriminant
D = b<sup>2</sup> − 4ac:
- D > 0: two distinct real roots (rational if D is a perfect square and a, b, c are rational).
- D = 0: one repeated root.
- D < 0: no real roots.
::: example Example 3
For what values of m does x<sup>2</sup> + mx + 9 = 0 have real roots?
m<sup>2</sup> − 36 ≥ 0, so **m ≤ −6 or m ≥ 6**.
:::

## 10.4 Building an equation from roots
A quadratic with roots α and β is x<sup>2</sup> − (α + β)x + αβ = 0.
::: shortcut Transformed roots
To get roots 1/α and 1/β, reverse the coefficients: cx<sup>2</sup> + bx + a = 0. To get −α and −β, change the sign of b.
:::

## 10.5 Signs of roots
- Both positive: sum > 0, product > 0.
- Both negative: sum < 0, product > 0.
- Opposite signs: product < 0.

## 10.6 Word problems
Choose the unknown that the question asks for. Translate each sentence into one equation, and check that answers make sense (no negative counts, whole numbers where needed).
::: example Example 4
A number exceeds its reciprocal by 21/10. Find the positive number.
x − 1/x = 21/10 → 10x<sup>2</sup> − 21x − 10 = 0 → (2x − 5)(5x + 2) = 0. Positive root: **5/2**.
:::

::: trap Common traps
- Dividing both sides by a variable that might be 0 and losing a root.
- "Real and distinct" means D > 0 strictly.
- Forgetting a ≠ 0 when a question says "quadratic".
:::

@@ Warm-up | untimed
Q: Solve 3x + 2y = 12 and x − y = −1.
A: From the second, x = y − 1. Then 3y − 3 + 2y = 12, y = 3 and x = <b>2</b>.
Q: Sum and product of roots of 2x<sup>2</sup> − 7x + 3 = 0?
A: Sum 7/2, product <b>3/2</b>.
Q: Does x<sup>2</sup> + 4x + 5 = 0 have real roots?
A: D = 16 − 20 < 0: <b>no</b>.
Q: Form the quadratic with roots 3 and −5.
A: x<sup>2</sup> + 2x − 15 = 0.
@@ Medium | tracked
Q: If the roots of x<sup>2</sup> − 7x + k = 0 differ by 3, find k.
A: (α − β)<sup>2</sup> = 49 − 4k = 9, so k = <b>10</b>.
Q: One root of x<sup>2</sup> + px + 12 = 0 is 4. Find p and the other root.
A: Product 12, so the other root is 3; sum 7 = −p, p = <b>−7</b>.
Q: For which k does kx<sup>2</sup> − 6x + 1 = 0 have equal roots?
A: 36 − 4k = 0, so k = <b>9</b>.
Q: If α, β are roots of x<sup>2</sup> − 6x + 4 = 0, find 1/α + 1/β.
A: (α + β)/αβ = 6/4 = <b>3/2</b>.
@@ Exam-level | 2.5 min each
Q: The roots of x<sup>2</sup> + bx + c = 0 are 2a and 5a for an integer a. Which of these can be b<sup>2</sup> + c: 39, 59, 80, 117?
A: b = −7a and c = 10a<sup>2</sup>, so b<sup>2</sup> + c = 59a<sup>2</sup>. With a = 1, <b>59</b>.
Q: For positive integers m, n, both x<sup>2</sup> + mx + 3n = 0 and x<sup>2</sup> + 3nx + m = 0 have real roots. Find the smallest m + n.
A: m<sup>2</sup> ≥ 12n and 9n<sup>2</sup> ≥ 4m. n = 1 needs m ≥ 4 and m ≤ 2.25: impossible. n = 2 needs m ≥ 5 (25 ≥ 24) and m ≤ 9: m = 5. Smallest m + n = <b>7</b>.
Q: A pair of pens and a notebook cost ₹68; 3 pens and 2 notebooks cost ₹128. Find the cost of a notebook.
A: 2p + n = 68 and 3p + 2n = 128. Doubling the first: 4p + 2n = 136, so p = 8 and n = <b>₹52</b>.
Q: If x + 1/x = 3, find x<sup>3</sup> + 1/x<sup>3</sup>.
A: (x + 1/x)<sup>3</sup> = x<sup>3</sup> + 1/x<sup>3</sup> + 3(x + 1/x), so 27 = x<sup>3</sup> + 1/x<sup>3</sup> + 9 and the answer is <b>18</b>.
