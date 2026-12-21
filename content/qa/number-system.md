title: Number System
seoTitle: CAT Number System: Factors, Divisibility, Remainders & Practice
description: Number system for CAT QA: divisibility, factors and the number of factors, HCF and LCM, remainders, last digits, and counting integer solutions, with shortcuts, worked examples and actual CAT questions.
keywords: CAT number system; number of factors formula; remainder theorem CAT; HCF LCM questions; divisibility rules; unit digit questions
mins: 55
===
::: concept Why this matters
Number system questions are short to read and reward pattern spotting. CAT asks two or three a slot: counting factors, remainders, divisibility in a range, or the number of integer pairs that satisfy an equation. The tools are few; the skill is recognising which one applies.
:::

## 9.1 Types of numbers
- **Natural numbers:** 1, 2, 3, …
- **Whole numbers:** 0, 1, 2, …
- **Integers:** …, −2, −1, 0, 1, 2, …
- **Primes:** exactly two factors. 2 is the only even prime. There are 25 primes below 100.
- **Co-primes:** HCF is 1 (for example 8 and 15).

## 9.2 Divisibility rules
| Divisor | Rule |
|---|---|
| 2, 4, 8 | Last 1, 2, 3 digits divisible by 2, 4, 8 |
| 3, 9 | Sum of digits divisible by 3, 9 |
| 6 | Divisible by 2 and 3 |
| 11 | Alternating sum of digits divisible by 11 |
| 7, 11, 13 | For 6-digit abcdef: abc − def divisible by 7, 11 or 13 |

## 9.3 Factors
Write N = p<sup>a</sup> × q<sup>b</sup> × r<sup>c</sup> (prime factorisation).
::: formula Counting factors
Number of factors = (a + 1)(b + 1)(c + 1)
Sum of factors = (1 + p + … + p<sup>a</sup>)(1 + q + … + q<sup>b</sup>)(1 + r + … + r<sup>c</sup>)
Perfect-square factors: count choices of even powers for each prime.
:::
::: example Example 1
How many factors does 360 have, and how many are perfect squares?
360 = 2<sup>3</sup> × 3<sup>2</sup> × 5. Factors = 4 × 3 × 2 = **24**. Square factors: powers of 2 in {0, 2}, of 3 in {0, 2}, of 5 in {0}: 2 × 2 × 1 = **4** (1, 4, 9, 36).
:::

## 9.4 HCF and LCM
- HCF × LCM = product, for two numbers.
- HCF of fractions = HCF of numerators / LCM of denominators; LCM of fractions = LCM of numerators / HCF of denominators.
- "Largest number that divides a, b, c leaving the same remainder" = HCF of the differences.
::: example Example 2
Find the largest number that divides 62, 132 and 237 leaving the same remainder.
Differences 70, 105, 175. HCF = **35**.
:::

## 9.5 Remainders
::: formula Working with remainders
The remainder of a product (or sum) equals the remainder of the product (or sum) of the remainders.
Negative remainders are allowed while working: 13 ≡ −1 (mod 7).
:::
::: example Example 3
Remainder when 2<sup>100</sup> is divided by 7?
2<sup>3</sup> = 8 ≡ 1 (mod 7). 2<sup>100</sup> = (2<sup>3</sup>)<sup>33</sup> × 2 ≡ 1 × 2 = **2**.
:::
::: shortcut Useful results
- (a + 1)<sup>n</sup> leaves remainder 1 when divided by a.
- Fermat: if p is prime and does not divide a, a<sup>p−1</sup> leaves remainder 1 when divided by p.
:::

## 9.6 Last digits
Last digits of powers repeat in cycles of at most 4. For 7: 7, 9, 3, 1. So 7<sup>n</sup> ends in the digit for n mod 4 (with 0 meaning the 4th).
::: example Example 4
Units digit of 7<sup>83</sup>? 83 mod 4 = 3, so the units digit is **3**.
:::

## 9.7 Counting in a range
Multiples of k from 1 to N: ⌊N/k⌋. Numbers divisible by none of several primes use inclusion-exclusion.
::: example Example 5
How many integers from 1 to 100 are divisible by neither 3 nor 5?
Divisible by 3: 33; by 5: 20; by 15: 6. By 3 or 5: 33 + 20 − 6 = 47. Neither: **53**.
:::

## 9.8 Integer solutions
For ax + by = c, find one solution, then step x by b/g and y by a/g in opposite directions (g = HCF of a, b), and count steps within the limits. For x<sup>2</sup> − y<sup>2</sup> = N, factor as (x − y)(x + y) and count factor pairs of the same parity.
::: example Example 6
How many positive-integer pairs satisfy x<sup>2</sup> − y<sup>2</sup> = 45?
Factor pairs (x − y, x + y): (1, 45), (3, 15), (5, 9), all odd-odd. Each gives a solution: **3 pairs**.
:::

::: trap Common traps
- 1 is neither prime nor composite.
- Forgetting the factor 1 when a question asks for factors "greater than 1".
- In counting questions, check whether the range includes its endpoints.
:::

@@ Warm-up | untimed
Q: How many factors does 72 have?
A: 72 = 2<sup>3</sup> × 3<sup>2</sup>: 4 × 3 = <b>12</b>.
Q: Find the HCF and LCM of 18 and 24.
A: HCF 6, LCM <b>72</b>. (Check: 6 × 72 = 432 = 18 × 24.)
Q: Units digit of 3<sup>45</sup>?
A: Cycle 3, 9, 7, 1. 45 mod 4 = 1, so <b>3</b>.
Q: Remainder when 17 × 23 is divided by 5?
A: 2 × 3 = 6 ≡ <b>1</b>.
@@ Medium | tracked
Q: Remainder when 5<sup>60</sup> is divided by 13?
A: 5<sup>2</sup> = 25 ≡ −1, so 5<sup>4</sup> ≡ 1. 60 = 4 × 15, so the remainder is <b>1</b>.
Q: How many integers from 1 to 200 are divisible by 4 or 6?
A: 50 + 33 − 16 (multiples of 12) = <b>67</b>.
Q: Sum of all factors of 48?
A: 48 = 2<sup>4</sup> × 3: (1 + 2 + 4 + 8 + 16)(1 + 3) = 31 × 4 = <b>124</b>.
Q: Smallest number that leaves remainder 3 when divided by 4, 6 and 9?
A: LCM(4, 6, 9) = 36, so 36 + 3 = <b>39</b>.
@@ Exam-level | 2.5 min each
Q: How many factors of 2<sup>4</sup> × 3<sup>5</sup> × 5<sup>2</sup> are perfect squares greater than 1?
A: Even powers: 2 → {0, 2, 4}, 3 → {0, 2, 4}, 5 → {0, 2}: 3 × 3 × 2 = 18, minus 1 for the factor 1 = <b>17</b>.
Q: How many positive-integer pairs (x, y) satisfy 3x + 5y = 100?
A: y must make 100 − 5y divisible by 3: y = 2, 5, 8, …, 17 (y ≤ 19 and x > 0). That is <b>6 pairs</b>.
Q: How many integers from 1 to 210 are divisible by none of 2, 3, 5 and 7?
A: 210 × (1/2)(2/3)(4/5)(6/7) = <b>48</b>.
Q: How many positive-integer pairs satisfy m<sup>2</sup> + 60 = n<sup>2</sup>?
A: (n − m)(n + m) = 60 with both factors even: (2, 30) and (6, 10). So <b>2 pairs</b>: (14, 16) and (2, 8).
