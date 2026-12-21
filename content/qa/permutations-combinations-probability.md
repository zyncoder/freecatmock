title: Permutations, Combinations & Probability
seoTitle: CAT Permutations, Combinations & Probability: Methods & Practice
description: Permutations, combinations and probability for CAT QA: counting principles, arrangements with restrictions, selections, distributing identical items, grid paths, geometry counting and basic probability, with actual CAT questions.
keywords: CAT permutations and combinations; PnC questions for CAT; probability for CAT; distribution of identical objects; grid paths counting
mins: 50
===
::: concept Why this matters
Counting questions appear once or twice a slot. They feel hard because there are many cases, but most fit a handful of patterns: multiply independent choices, divide for repeats, use complements for "at least", and use the stars-and-bars formula for distributing identical things.
:::

## 18.1 The two counting principles
- **Multiplication:** if one choice can be made in m ways and then another in n ways, together they can be made in mn ways ("and").
- **Addition:** if a task can be done in m ways or in n other ways, there are m + n ways ("or").

## 18.2 Permutations (order matters)
::: formula Arrangements
n distinct objects in a row: n!
r of n distinct objects in order: <sup>n</sup>P<sub>r</sub> = n!/(n − r)!
n objects with p alike of one kind and q alike of another: n!/(p! q!)
n people around a circle: (n − 1)!
:::
::: example Example 1
In how many ways can the letters of LEVEL be arranged?
5!/(2! × 2!) = **30** (two Ls and two Es).
:::

## 18.3 Combinations (order does not matter)
::: formula Selections
<sup>n</sup>C<sub>r</sub> = n!/[r!(n − r)!]; <sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>n−r</sub>
Choosing at least one from n items: 2<sup>n</sup> − 1
:::
::: example Example 2
A committee of 3 men and 2 women from 6 men and 5 women?
<sup>6</sup>C<sub>3</sub> × <sup>5</sup>C<sub>2</sub> = 20 × 10 = **200**.
:::

## 18.4 Restrictions
- **Together:** tie them into one block, arrange, then arrange inside the block.
- **Never together:** total minus together, or place the others first and put the restricted ones in the gaps.
- **Digits:** fill the restricted position first (the first digit cannot be 0; the last digit decides divisibility by 2 or 5).
::: example Example 3
How many 3-digit numbers have all digits distinct?
9 × 9 × 8 = **648**. So 900 − 648 = **252** three-digit numbers have a repeated digit.
:::

## 18.5 Distributing identical items
::: formula Stars and bars
n identical items to r people (some may get none): <sup>n+r−1</sup>C<sub>r−1</sub>
Each gets at least one: <sup>n−1</sup>C<sub>r−1</sub>
With minimums, give the minimums first, then distribute the rest.
:::
::: example Example 4
In how many ways can 10 identical sweets go to 3 children so that each gets at least 2?
Give 2 each, leaving 4: <sup>6</sup>C<sub>2</sub> = **15**.
:::

## 18.6 Grid paths
From (0, 0) to (m, n) moving only right or up: <sup>m+n</sup>C<sub>m</sub> paths. Through a fixed point, multiply the two legs.
::: example Example 5
Paths from (0, 0) to (5, 4) through (2, 2)?
<sup>4</sup>C<sub>2</sub> × <sup>5</sup>C<sub>3</sub> = 6 × 10 = **60**.
:::

## 18.7 Geometry counting
- Lines through n points, no three collinear: <sup>n</sup>C<sub>2</sub>.
- Triangles: <sup>n</sup>C<sub>3</sub>, minus the triples that are collinear.

## 18.8 Probability
::: formula Basics
P(event) = favourable outcomes / total equally likely outcomes
P(not A) = 1 − P(A)
P(A or B) = P(A) + P(B) − P(A and B)
Independent events: P(A and B) = P(A) × P(B)
:::
::: example Example 6
Two dice are thrown. Probability that the sum is 8?
(2,6), (3,5), (4,4), (5,3), (6,2): 5/36.
:::

::: trap Common traps
- Using permutations for a selection (or combinations for an arrangement).
- Double counting in "at least" questions: use the complement.
- Forgetting that a leading zero does not make a valid number.
:::

@@ Warm-up | untimed
Q: Arrangements of the letters of APPLE?
A: 5!/2! = <b>60</b>.
Q: Ways to choose 4 books from 9?
A: <sup>9</sup>C<sub>4</sub> = <b>126</b>.
Q: Ways to seat 6 people around a round table?
A: 5! = <b>120</b>.
Q: Probability of getting at least one head in 3 coin tosses?
A: 1 − 1/8 = <b>7/8</b>.
@@ Medium | tracked
Q: How many 4-digit numbers can be made from 1–9 with no digit repeated?
A: 9 × 8 × 7 × 6 = <b>3,024</b>.
Q: In how many ways can 5 boys and 3 girls stand in a row with all girls together?
A: 6! × 3! = 720 × 6 = <b>4,320</b>.
Q: 8 identical pens among 3 people, each getting at least 1?
A: <sup>7</sup>C<sub>2</sub> = <b>21</b>.
Q: Two cards are drawn from a 52-card pack. Probability both are aces?
A: (4/52)(3/51) = <b>1/221</b>.
@@ Exam-level | 2.5 min each
Q: 9 identical pens among A, B, C so that A gets at least 1, B at least 2 and C at least 3?
A: Give 1 + 2 + 3 = 6 first, leaving 3 for 3 people: <sup>5</sup>C<sub>2</sub> = <b>10</b>.
Q: Paths from (1, 1) to (6, 7) via (3, 4), moving one step right or up at a time?
A: (1,1)→(3,4): <sup>5</sup>C<sub>2</sub> = 10. (3,4)→(6,7): <sup>6</sup>C<sub>3</sub> = 20. Total <b>200</b>.
Q: How many 3-digit numbers with distinct digits have 5 somewhere before 2?
A: Numbers containing both 5 and 2 with distinct digits: choose the third digit and positions. Third digit from the other 8 (0–9 except 5, 2). Arrangements of {5, 2, x} as a valid 3-digit number: if x ≠ 0, 3! = 6; if x = 0, 4 (0 not first). Total = 7 × 6 + 4 = 46, and half have 5 before 2: <b>23</b>.
Q: In how many ways can 6 identical balls go into 3 boxes if no box gets more than 3?
A: All distributions: <sup>8</sup>C<sub>2</sub> = 28. Subtract those with some box ≥ 4: give 4 to one box, distribute 2 among 3 = <sup>4</sup>C<sub>2</sub> = 6, times 3 boxes = 18. Answer <b>10</b>.
