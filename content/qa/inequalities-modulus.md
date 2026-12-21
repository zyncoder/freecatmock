title: Inequalities, Modulus & Maxima-Minima
seoTitle: CAT Inequalities & Modulus: Wavy Curve, AM-GM, Practice
description: Inequalities, modulus and maxima-minima for CAT QA: rules for inequalities, the wavy-curve method, modulus equations and graphs, AM ≥ GM, and maximising under constraints, with actual CAT questions.
keywords: CAT inequalities; modulus questions CAT; wavy curve method; AM GM inequality; maxima minima CAT
mins: 45
===
::: concept Why this matters
CAT loves questions that ask for the largest or smallest possible value, or for the number of integers that satisfy a condition. They look hard but usually yield to three tools: sign analysis (the wavy curve), splitting a modulus into cases, and AM ≥ GM.
:::

## 11.1 Rules for inequalities
- Adding or subtracting the same number keeps the direction.
- Multiplying or dividing by a positive number keeps it; by a negative number, flips it.
- Do not multiply by an expression whose sign you do not know. Move everything to one side instead.
- Taking reciprocals of two positive numbers flips the direction: a > b > 0 → 1/a < 1/b.

## 11.2 The wavy-curve method
To solve (x − a)(x − b)(x − c) > 0 with a < b < c: mark a, b, c on a number line. The expression is positive to the right of c and alternates sign at each simple root.
::: example Example 1
Solve (x − 1)(x − 4) < 0.
Positive right of 4, negative between 1 and 4, positive left of 1. So **1 < x < 4**.
:::
For squared factors, the sign does not change at that root.

## 11.3 Modulus
|x| is the distance of x from 0. |x − a| is the distance from a.
::: formula Splitting a modulus
|x| = x if x ≥ 0, and −x if x < 0
|x| < k ⇔ −k < x < k
|x| > k ⇔ x < −k or x > k
|a + b| ≤ |a| + |b|, with equality when a and b have the same sign (or one is 0)
:::
::: example Example 2
Solve |2x − 3| ≤ 5.
−5 ≤ 2x − 3 ≤ 5 → −2 ≤ 2x ≤ 8 → **−1 ≤ x ≤ 4**.
:::
::: shortcut Sum of distances
|x − a| + |x − b| is smallest (= |a − b|) for any x between a and b. With more points, the minimum is at the median point.
:::

## 11.4 Modulus graphs
- y = |x| is a V with its vertex at the origin.
- |x| + |y| = k is a square (diamond) with vertices (±k, 0) and (0, ±k), and area 2k<sup>2</sup>.
::: example Example 3
Area enclosed by |x| + |y| = 3? It is 2 × 9 = **18**.
:::

## 11.5 AM ≥ GM
For positive numbers, the arithmetic mean is at least the geometric mean, with equality when all the numbers are equal.
::: formula AM-GM
(a + b)/2 ≥ √(ab)
For positive x: x + 1/x ≥ 2
:::
- If the sum is fixed, the product is largest when the numbers are equal.
- If the product is fixed, the sum is smallest when the numbers are equal.
::: example Example 4
x and y are positive with x + y = 20. Maximum of xy? When x = y = 10: **100**.
:::

## 11.6 Integer conditions
When variables must be integers, find the real range first, then count the integers in it, and check the boundaries.
::: example Example 5
For how many integers n is (n − 3)(n − 9) ≤ 0?
3 ≤ n ≤ 9: **7 integers**.
:::

::: trap Common traps
- Squaring both sides of an inequality when one side may be negative.
- Losing solutions when a modulus is split: check both cases against their conditions.
- Applying AM-GM to numbers that can be negative.
:::

@@ Warm-up | untimed
Q: Solve 3 − 2x > 7.
A: −2x > 4, so <b>x < −2</b>.
Q: Solve |x − 2| = 5.
A: x − 2 = ±5, so x = <b>7 or −3</b>.
Q: Minimum of x + 9/x for x > 0?
A: By AM-GM, at x = 3: <b>6</b>.
Q: How many integers satisfy |x| < 4?
A: −3 to 3: <b>7</b>.
@@ Medium | tracked
Q: Solve x<sup>2</sup> − 5x + 6 > 0.
A: (x − 2)(x − 3) > 0: <b>x < 2 or x > 3</b>.
Q: Minimum value of |x − 1| + |x − 4| + |x − 6|?
A: At the median x = 4: 3 + 0 + 2 = <b>5</b>.
Q: Number of integer solutions of |x − 3| + |x + 2| = 5?
A: The sum equals 5 = distance between −2 and 3 exactly for −2 ≤ x ≤ 3: <b>6 integers</b>.
Q: x, y, z positive with xyz = 64. Minimum of x + y + z?
A: Equal: 4 each, so <b>12</b>.
@@ Exam-level | 2.5 min each
Q: Solve (x − 1)(x + 2)/(x − 3) ≥ 0.
A: Critical points −2, 1, 3 (3 excluded). Sign: positive for x > 3, negative between 1 and 3, positive between −2 and 1, negative below −2. So <b>−2 ≤ x ≤ 1 or x > 3</b>.
Q: Area of the region |x| + |y| ≤ 4 with |x| ≥ 2?
A: The full diamond has area 32. The part with |x| < 2 is a hexagon: two trapeziums of width 2 with heights 8 and 4 at x = 0 and x = ±2: area 2 × (8 + 4)/2 × 2 = 24. Remaining area = <b>8</b>.
Q: a, b, c, d are integers with a + b + c + d = 20. Minimum of (a − b)<sup>2</sup> + (a − c)<sup>2</sup> + (a − d)<sup>2</sup>?
A: Make all equal: a = b = c = d = 5 gives <b>0</b>.
Q: For how many integers x does |x<sup>2</sup> − 9| < 7 hold?
A: 2 < x<sup>2</sup> < 16 gives |x| = 2 or 3: x = ±2, ±3, so <b>4 integers</b>.
