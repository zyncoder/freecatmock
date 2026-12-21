title: Set Theory & Venn Diagrams
seoTitle: CAT Set Theory & Venn Diagrams: Formulas, Max-Min & Practice
description: Set theory for CAT QA and DILR: Venn diagrams with two and three sets, the inclusion-exclusion formula, exactly-one and exactly-two counts, and maximum-minimum overlap questions, with actual CAT questions.
keywords: CAT set theory; Venn diagram questions; inclusion exclusion formula; three set Venn diagram; maximum minimum overlap
mins: 30
===
::: concept Why this matters
Venn questions turn up in QA and in DILR sets. Most are solved by drawing the diagram and filling it from the inside out: the centre region first, then the pairs, then the singles. The formula is a check, not the method.
:::

## 19.1 Two sets
::: formula Two sets
n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
Only A = n(A) − n(A ∩ B)
Neither = Total − n(A ∪ B)
:::
::: example Example 1
In a class of 50, 30 play cricket, 25 play football and 10 play both. How many play neither?
30 + 25 − 10 = 45 play at least one, so **5** play neither.
:::

## 19.2 Three sets
::: formula Three sets
n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C)
:::
Name the seven regions: a, b, c (only one set), d, e, f (exactly two) and g (all three).
- Exactly one = a + b + c.
- Exactly two = d + e + f.
- Sum of the three set sizes = (exactly one) + 2(exactly two) + 3(all three).
::: example Example 2
Of 100 students, 50 take Maths, 40 Physics and 30 Chemistry. 15 take Maths and Physics, 10 Physics and Chemistry, 12 Maths and Chemistry, and 5 take all three. How many take none?
Union = 120 − 37 + 5 = 88. None = **12**.
:::

## 19.3 Fill from the inside out
Start with the region for all three, subtract it from each pairwise figure to get "exactly two" regions, then subtract to get "only" regions. Each step uses one subtraction, so errors are easy to spot.

## 19.4 Maximum and minimum overlap
For two sets inside a total T:
- Maximum overlap = the smaller set.
- Minimum overlap = n(A) + n(B) − T (or 0 if this is negative).
::: example Example 3
Of 100 people, 70 like tea and 60 like coffee. At least how many like both?
70 + 60 − 100 = **30**. At most: **60**.
:::
For three sets, to minimise the number in all three, push as many as possible into "exactly two" regions; to maximise it, push the others into "none".

::: trap Common traps
- Treating "both A and B" figures as "only A and B".
- Forgetting the "none" region when the total is given.
- In max-min questions, every region must stay non-negative.
:::

@@ Warm-up | untimed
Q: n(A) = 20, n(B) = 15 and n(A ∩ B) = 5. Find n(A ∪ B).
A: 20 + 15 − 5 = <b>30</b>.
Q: In a group of 40, 25 speak Hindi and 20 speak English, and everyone speaks at least one. How many speak both?
A: 25 + 20 − 40 = <b>5</b>.
Q: With the numbers above, how many speak only Hindi?
A: 25 − 5 = <b>20</b>.
Q: 60 like apples, 45 like mangoes, 20 like both, out of 100. How many like neither?
A: 100 − 85 = <b>15</b>.
@@ Medium | tracked
Q: Three sets have sizes 40, 35 and 30; the pairwise overlaps are 15, 10 and 12 and all three share 6. How many are in at least one?
A: 105 − 37 + 6 = <b>74</b>.
Q: In the question above, how many are in exactly two sets?
A: (15 − 6) + (10 − 6) + (12 − 6) = <b>19</b>.
Q: Of 200 students, 120 pass Maths and 150 pass English. At least how many pass both?
A: 120 + 150 − 200 = <b>70</b>.
Q: In the question above, at most how many fail both?
A: At most 200 − 150 = <b>50</b> (when every Maths passer also passes English).
@@ Exam-level | 2.5 min each
Q: Students choose at least two of three subjects. 20 choose all three; 35 choose Maths, 30 Physics and 25 Chemistry. How many students are there?
A: Sum of set sizes = 90 = 2(exactly two) + 3 × 20, so exactly two = 15. Students = 15 + 20 = <b>35</b>.
Q: 100 people: 80 read A, 70 read B, 60 read C. What is the least possible number reading all three?
A: Those missing A, B, C number at most 20 + 30 + 40 = 90 (if nobody misses two). So at least 100 − 90 = <b>10</b> read all three.
Q: Of 300 members, 160 play football, 140 tennis and 120 cricket. 60 play football and tennis, 40 tennis and cricket, 50 football and cricket, and 20 play all three. How many play none?
A: Union = 420 − 150 + 20 = 290. None = <b>10</b>.
Q: 70% of a group like tea, 75% coffee and 80% juice. What is the smallest possible percentage that like all three?
A: Non-likers total at most 30 + 25 + 20 = 75%, so at least <b>25%</b> like all three.
