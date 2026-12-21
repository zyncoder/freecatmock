title: Averages
seoTitle: CAT Averages: Concepts, Shortcuts & Practice Questions
description: Averages for CAT QA: the deviation method, adding and removing members, weighted averages, ages and cricket averages, and maximising or minimising within an average, with actual CAT questions.
keywords: CAT averages; average questions for CAT; weighted average; average shortcut deviation method; ages problems CAT
mins: 35
===
::: concept Why this matters
An average is a total in disguise: average × count = sum. Nearly every averages question becomes easy once you switch to totals. The CAT favourites are a member joining or leaving a group, weighted averages of two groups, and "what is the highest or lowest possible value" questions, which reward careful thinking more than formulas.
:::

## 5.1 Average and total
::: formula The only formula you need
Average = Sum / Count, so Sum = Average × Count
:::
When a group changes, compare totals before and after. The change in total is exactly what joined or left.

## 5.2 The deviation method
Pick a convenient reference value, find each number's deviation from it, and average the deviations.
::: example Example 1
Find the average of 67, 72, 75, 69 and 77.
Take 70 as reference: deviations −3, +2, +5, −1, +7 add to +10. Average deviation = 2, so the average is **72**.
:::
::: shortcut Joining and leaving
If a newcomer joins a group of n with average A and the average rises by d, the newcomer is A + (n + 1)d. If a member leaves a group of n and the average falls by d, the leaver is A + (n − 1)d.
:::
::: example Example 2
The average weight of 24 students is 35 kg. When the teacher is included, the average rises by 0.4 kg. Find the teacher's weight.
The teacher brings the extra for everyone: 35 + 25 × 0.4 = **45 kg**.
:::

## 5.3 Weighted averages
When two groups with averages a<sub>1</sub> and a<sub>2</sub> and sizes n<sub>1</sub> and n<sub>2</sub> combine:
::: formula Weighted average
A = (n<sub>1</sub>a<sub>1</sub> + n<sub>2</sub>a<sub>2</sub>)/(n<sub>1</sub> + n<sub>2</sub>)
and n<sub>1</sub> : n<sub>2</sub> = (a<sub>2</sub> − A) : (A − a<sub>1</sub>)
:::
The second line is the alligation rule. The combined average sits closer to the bigger group, and the distances are in the inverse ratio of the sizes.
::: example Example 3
In a class, boys average 62 and girls average 74. The class average is 70. What fraction of the class are girls?
Boys : girls = (74 − 70) : (70 − 62) = 4 : 8 = 1 : 2. Girls are **2/3** of the class.
:::

## 5.4 Consecutive numbers and arithmetic sequences
The average of any evenly spaced list is the average of the first and last terms, which is also the middle term.
- Average of 1 to n is (n + 1)/2.
- Average of five consecutive odd numbers is the middle one.

## 5.5 Ages
Write present ages with variables, and remember that every person ages by the same number of years. The average age of a group of n rises by exactly t after t years, if nobody joins or leaves.
::: example Example 4
Ten years ago the average age of a family of 4 was 24. A baby has since been born and the present average of the 5 is 28. How old is the baby?
Present total of the four = 4 × (24 + 10) = 136. Total of five = 5 × 28 = 140. The baby is **4 years old**.
:::

## 5.6 Highest and lowest possible values
When a question asks for the maximum or minimum of one member, push all the other members to their extremes allowed by the conditions.
::: example Example 5
The average of 5 distinct positive integers is 10. What is the largest possible value of the largest?
Total = 50. Make the other four as small as possible: 1 + 2 + 3 + 4 = 10. Largest = 50 − 10 = **40**.
:::
::: trap Common traps
- Averaging averages: the average of two group averages is the combined average only if the groups are the same size.
- In cricket, the batting average is runs ÷ times out, not runs ÷ innings.
- In "including / excluding" questions, check whether the count changes by 1.
:::

@@ Warm-up | untimed
Q: The average of 8 numbers is 14. One number, 21, is removed. What is the new average?
A: Total 112 − 21 = 91 over 7 numbers: <b>13</b>.
Q: Find the average of all odd numbers from 11 to 49.
A: Evenly spaced, so the average is (11 + 49)/2 = <b>30</b>.
Q: A batsman's average after 16 innings is 40. What must he score in the 17th to raise it to 42?
A: New total 17 × 42 = 714; old total 640. He needs <b>74</b>.
Q: Group A of 30 averages 50 and group B of 20 averages 60. Find the combined average.
A: (1,500 + 1,200)/50 = <b>54</b>.
@@ Medium | tracked
Q: The average of 11 results is 50. The first six average 49 and the last six average 52. Find the sixth result.
A: 6 × 49 + 6 × 52 − 11 × 50 = 294 + 312 − 550 = <b>56</b>.
Q: The average age of a class of 30 is 15. When the teacher's age is included, the average rises by 1. Find the teacher's age.
A: 15 + 31 × 1 = <b>46</b>.
Q: A car covers equal distances at 40 km/h and 60 km/h. Find its average speed.
A: For equal distances, average speed = 2 × 40 × 60/(40 + 60) = <b>48 km/h</b> (not 50).
Q: The average of 6 consecutive even numbers is 25. Find the largest.
A: The middle two are 24 and 26, so the list is 20, 22, 24, 26, 28, 30. Largest = <b>30</b>.
@@ Exam-level | 2.5 min each
Q: The average of 7 distinct positive integers is 12. What is the largest possible value of the smallest?
A: Total 84. Make the numbers as close as possible: starting from s, the smallest total is 7s + 21 ≤ 84, so s ≤ 9. With s = 9: 9, 10, 11, 12, 13, 14, 15 sums to 84. Answer <b>9</b>.
Q: In a group of 10, the average of the lowest 9 scores is 40 and of the highest 9 is 45. Find the difference between the highest and lowest score.
A: Sum of lowest 9 = 360, so total = 360 + highest. Sum of highest 9 = 405, so total = 405 + lowest. Highest − lowest = <b>45</b>.
Q: Boys average 70 and girls average 78; the class average is 75. If there are 10 more girls than boys, how many students are there?
A: Boys : girls = (78 − 75) : (75 − 70) = 3 : 5. The difference 2k = 10, so k = 5 and the class has 8k = <b>40</b> students.
Q: The average of a, b, c is 20, of b, c, d is 25, and d = 33. Find a.
A: a + b + c = 60 and b + c + d = 75, so d − a = 15 and a = <b>18</b>.
