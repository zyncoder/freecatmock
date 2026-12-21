title: Mixtures & Alligation
seoTitle: CAT Mixtures & Alligation: Rule, Replacement Formula & Practice
description: Mixtures and alligation for CAT QA: the alligation rule, mixing solutions of different strengths, repeated replacement, and mixtures sold at a profit, with worked examples and actual CAT questions.
keywords: CAT mixtures and alligation; alligation rule; replacement formula; mixture questions for CAT; milk and water problems
mins: 35
===
::: concept Why this matters
Mixture questions are weighted averages with a story. Two quantities with different concentrations (or prices) are mixed, and the mixture's concentration sits between them. The alligation rule turns most of these into a one-line ratio, and a single power formula handles every "take out and replace" question.
:::

## 6.1 The alligation rule
Mix a cheaper ingredient (value c) with a dearer one (value d) to get a mean value m. Then:
::: formula Alligation
Cheaper : dearer = (d − m) : (m − c)
:::
"Value" can be price per kg, percentage of alcohol, marks, speed: anything averaged by quantity. Each quantity's share is the distance from the mean to the *other* value.
::: example Example 1
Rice at ₹40/kg and ₹55/kg is mixed so that the mixture costs ₹45/kg. In what ratio?
(55 − 45) : (45 − 40) = 10 : 5 = **2 : 1**.
:::
::: example Example 2
How many litres of 50% alcohol must be added to 60 litres of 20% alcohol to make 30% alcohol?
20% : 50% = (50 − 30) : (30 − 20) = 2 : 1. So 60 litres needs **30 litres** of the 50% solution.
:::

## 6.2 Adding water or pure substance
Water is a 0% solution; pure substance is 100%. Track the quantity that does not change.
::: example Example 3
How much water must be added to 30 litres of 60% alcohol to make it 40%?
Alcohol stays 18 litres. 18 = 0.4 × (30 + w), so w = **15 litres**.
:::

## 6.3 Repeated replacement
A vessel holds V litres of pure liquid. Each time, x litres are removed and replaced with water. After n rounds:
::: formula Replacement
Liquid left = V × (1 − x/V)<sup>n</sup>
:::
The fraction (1 − x/V) is a multiplying factor, applied once per round, exactly like compound depreciation.
::: example Example 4
80 litres of milk. 8 litres are replaced with water, three times. How much milk is left?
80 × (0.9)<sup>3</sup> = 80 × 0.729 = **58.32 litres**.
:::

## 6.4 Mixtures sold at a profit
Convert the selling price back to the cost price of the mixture first, then use alligation on cost prices.
::: example Example 5
Tea at ₹36/kg and ₹46/kg is mixed and sold at ₹50/kg for a 25% profit. In what ratio was it mixed?
Mixture CP = 50/1.25 = 40. Ratio = (46 − 40) : (40 − 36) = 6 : 4 = **3 : 2**.
:::

## 6.5 Combining two mixtures of ratios
Convert each to a fraction of the ingredient you care about, then average by the quantities used.
::: example Example 6
Vessel 1 has milk : water = 3 : 1 and vessel 2 has 3 : 5. Equal volumes are mixed. Find the new ratio.
Milk fractions 3/4 and 3/8. Average = (6/8 + 3/8)/2 = 9/16. Milk : water = **9 : 7**.
:::

::: trap Common traps
- Using the ratio of ingredients as if it were the ratio of the alligation differences the wrong way round. The cheaper ingredient's share is (dearer − mean).
- Applying alligation to ratios like 3 : 1 directly. Convert to fractions or percentages first.
- In replacement problems, the formula works only when the removed liquid is replaced with the other liquid by the same volume.
:::

@@ Warm-up | untimed
Q: Wheat at ₹20/kg and ₹30/kg is mixed 3 : 2. Find the price of the mixture.
A: (3 × 20 + 2 × 30)/5 = 120/5 = <b>₹24/kg</b>.
Q: In what ratio should 10% and 30% salt solutions be mixed to get 25%?
A: (30 − 25) : (25 − 10) = 5 : 15 = <b>1 : 3</b>.
Q: 40 litres of milk and water are 3 : 1. 10 litres of water are added. New ratio?
A: Milk 30, water 10 + 10 = 20. Ratio <b>3 : 2</b>.
Q: 20 litres of 25% acid are mixed with 30 litres of 40% acid. Strength of the mixture?
A: (5 + 12)/50 = <b>34%</b>.
@@ Medium | tracked
Q: 50 litres of pure milk. 5 litres are replaced by water, twice. How much milk is left?
A: 50 × 0.9<sup>2</sup> = <b>40.5 litres</b>.
Q: Tea at ₹60/kg and ₹80/kg is mixed and sold at ₹84/kg for a 20% profit. Find the ratio.
A: CP = 84/1.2 = 70. (80 − 70) : (70 − 60) = <b>1 : 1</b>.
Q: How much pure alcohol must be added to 20 litres of 40% alcohol to make 50%?
A: Water stays 12 litres and must be 50%: total = 24, so add <b>4 litres</b>.
Q: A 90-litre mixture has milk : water = 7 : 2. How much water must be added to make it 7 : 3?
A: Milk 70, water 20. Water must be 30, so add <b>10 litres</b>.
@@ Exam-level | 2.5 min each
Q: A 40-litre vessel of milk has x litres replaced by water, twice. 22.5 litres of milk remain. Find x.
A: (1 − x/40)<sup>2</sup> = 22.5/40 = 0.5625, so 1 − x/40 = 0.75 and x = <b>10</b>.
Q: A 30% solution and an unknown solution B are mixed 2 : 3 to give 42%. Find B's strength.
A: 0.4 × 30 + 0.6B = 42, so 0.6B = 30 and B = <b>50%</b>.
Q: Solutions of 10%, 20% and 40% are mixed 1 : 2 : x to give 30%. Find x.
A: (10 + 40 + 40x)/(3 + x) = 30, so 50 + 40x = 90 + 30x and x = <b>4</b>.
Q: Two alloys have gold : copper 5 : 3 and 3 : 1. How many kg of the second must be mixed with 16 kg of the first to get gold : copper 2 : 1?
A: Gold fractions 5/8 and 3/4 = 6/8; target 2/3. Ratio first : second = (3/4 − 2/3) : (2/3 − 5/8) = (1/12) : (1/24) = 2 : 1. So <b>8 kg</b>.
