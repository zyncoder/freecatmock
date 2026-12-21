title: Simple & Compound Interest
seoTitle: CAT Simple & Compound Interest: Formulas, Shortcuts & Practice
description: Simple and compound interest for CAT QA: the formulas, CI as successive percentage change, CI vs SI difference, half-yearly compounding and instalments, with worked examples and actual CAT questions.
keywords: CAT simple interest; CAT compound interest; difference between CI and SI; compound interest shortcuts; interest questions for CAT
mins: 40
===
::: concept Why this matters
Interest is percentages applied over time. Simple interest is a straight line: the same amount added every year. Compound interest is successive percentage change: each year's interest is calculated on a bigger base. If you are comfortable with multiplying factors from the Percentages chapter, this chapter is mostly about knowing which of the two you are looking at. CAT asks one interest question in most slots, usually mixed with ratios or a choice between two investments.
:::

## 3.1 The vocabulary
- **Principal (P):** the amount invested or borrowed.
- **Rate (R):** interest per year as a percentage of the base.
- **Time (T):** usually in years. Convert months to years (9 months = 3/4 year).
- **Amount (A):** principal plus interest at the end.

## 3.2 Simple interest
Simple interest is calculated on the original principal every year, so it grows by the same amount each year.
::: formula Simple interest
SI = P × R × T / 100
A = P + SI = P(1 + RT/100)
:::
Because SI is the same every year, everything is proportional. If ₹2,000 earns ₹480 in 3 years, it earns ₹160 a year, so in 5 years it earns ₹800.
::: shortcut Money multiplies under SI
If a sum becomes n times itself in T years under SI, the interest is (n − 1) × P, so R × T = 100(n − 1). A sum that doubles in 8 years (R = 12.5%) triples in 16 years, not 12, because each further P of interest takes another 8 years.
:::

## 3.3 Compound interest
Under compound interest, each year's interest is added to the principal and earns interest from then on.
::: formula Compound interest, compounded yearly
A = P(1 + R/100)<sup>T</sup>
CI = A − P
:::
The factor (1 + R/100) is just the multiplying factor from the Percentages chapter. Compound interest at 10% for 3 years is three successive 10% increases: 1.1 × 1.1 × 1.1 = 1.331, so CI = 33.1% of P.
| Rate | 2 years | 3 years |
|---|---|---|
| 5% | 10.25% | 15.7625% |
| 10% | 21% | 33.1% |
| 20% | 44% | 72.8% |
| 25% | 56.25% | 95.3125% |
Learn the 10% and 20% rows. They turn many questions into one line.

## 3.4 CI versus SI
In year 1, CI and SI are equal. From year 2, CI earns interest on the previous year's interest.
::: formula The difference for 2 and 3 years
2 years: CI − SI = P(R/100)<sup>2</sup>
3 years: CI − SI = P(R/100)<sup>2</sup>(3 + R/100)
:::
::: example Example 1
The difference between CI and SI on a sum for 2 years at 10% is ₹50. Find the sum.
P × (0.1)<sup>2</sup> = 50, so P = 50 / 0.01 = **₹5,000**.
:::

## 3.5 Compounding more than once a year
If interest is compounded k times a year, use rate R/k per period and kT periods.
::: formula Half-yearly and quarterly
Half-yearly: A = P(1 + R/200)<sup>2T</sup>
Quarterly: A = P(1 + R/400)<sup>4T</sup>
:::
::: example Example 2
₹16,000 at 10% a year, compounded half-yearly, for 1.5 years.
Rate per half-year = 5%, periods = 3. A = 16,000 × 1.05<sup>3</sup> = 16,000 × 1.157625 = **₹18,522**.
Notice the numbers: CAT sets P so that the answer is a whole number. If your multiplication gets messy, recheck the number of periods.
:::

## 3.6 Successive years and growth problems
Compound interest has the same shape as population growth, depreciation and any "grows by R% each year" story. Depreciation uses (1 − R/100).
::: shortcut Two amounts give the rate
If a sum becomes A<sub>1</sub> after n years and A<sub>2</sub> after n + 1 years under CI, then the rate is (A<sub>2</sub> − A<sub>1</sub>)/A<sub>1</sub> × 100. If it becomes A<sub>1</sub> after 2 years and A<sub>2</sub> after 4 years, then (1 + R/100)<sup>2</sup> = A<sub>2</sub>/A<sub>1</sub>.
:::
::: example Example 3
A sum amounts to ₹8,820 in 2 years and ₹9,261 in 3 years at CI. Find the rate and the principal.
Rate = (9,261 − 8,820)/8,820 = 441/8,820 = 5%. P = 8,820 / 1.05<sup>2</sup> = 8,820 / 1.1025 = **₹8,000**.
:::

## 3.7 Equal instalments
To repay a loan in equal yearly instalments x under CI, the present values of the instalments add up to the loan.
::: formula Present value of instalments
Loan = x/(1 + r) + x/(1 + r)<sup>2</sup> + … + x/(1 + r)<sup>n</sup>, where r = R/100
:::
::: example Example 4
A loan of ₹2,100 at 10% CI is repaid in 2 equal yearly instalments. Find each instalment.
2,100 = x/1.1 + x/1.21 = x(1.1 + 1)/1.21 = 2.1x/1.21. So x = 2,100 × 1.21/2.1 = **₹1,210**.
:::

::: trap Common traps
- Using the yearly rate with half-yearly periods. Halve the rate and double the periods.
- Treating "interest for the 3rd year" as total interest for 3 years. Under CI, interest for year 3 alone is P × r × (1 + r)<sup>2</sup>.
- Splitting money between two deposits: set up one equation for total interest, not two separate rate questions.
:::

@@ Warm-up | untimed
Q: Find the simple interest on ₹7,500 at 8% a year for 3 years.
A: SI = 7,500 × 8 × 3/100 = <b>₹1,800</b>.
Q: Find the compound interest on ₹10,000 at 10% a year for 2 years.
A: A = 10,000 × 1.21 = 12,100, so CI = <b>₹2,100</b>.
Q: At what simple interest rate does a sum double in 8 years?
A: Interest = P in 8 years, so R × 8 = 100 and R = <b>12.5%</b>.
Q: The CI − SI difference on ₹20,000 for 2 years at 5% is?
A: 20,000 × (0.05)<sup>2</sup> = 20,000 × 0.0025 = <b>₹50</b>.
@@ Medium | tracked
Q: ₹12,500 is invested at 8% compounded half-yearly for 1 year. Find the interest.
A: 4% for 2 half-years: 12,500 × 1.04<sup>2</sup> = 12,500 × 1.0816 = 13,520. Interest = <b>₹1,020</b>.
Q: A sum becomes ₹6,050 in 2 years and ₹6,655 in 3 years at CI. Find the principal.
A: Rate = 605/6,050 = 10%. P = 6,050/1.21 = <b>₹5,000</b>.
Q: The CI − SI difference on a sum for 3 years at 10% is ₹62. Find the sum.
A: P(0.1)<sup>2</sup>(3.1) = 0.031P = 62, so P = <b>₹2,000</b>.
Q: A machine worth ₹50,000 depreciates by 10% a year. What is it worth after 3 years?
A: 50,000 × 0.9<sup>3</sup> = 50,000 × 0.729 = <b>₹36,450</b>.
@@ Exam-level | 2.5 min each
Q: ₹30,000 is split into two parts. One earns 6% SI and the other 9% SI. The total interest after 1 year is ₹2,250. How much was invested at 9%?
A: Let x be at 9%. 0.06(30,000 − x) + 0.09x = 2,250, so 1,800 + 0.03x = 2,250 and x = <b>₹15,000</b>.
Q: A loan of ₹6,620 at 10% CI is repaid in 3 equal yearly instalments. Find each instalment.
A: 6,620 = x(1/1.1 + 1/1.21 + 1/1.331) = x(1.21 + 1.1 + 1)/1.331 = 3.31x/1.331. So x = 6,620 × 1.331/3.31 = <b>₹2,662</b>.
Q: A sum at CI becomes 4 times itself in 6 years. In how many years does it become 16 times itself?
A: Each factor of 4 takes 6 years under CI, and 16 = 4 × 4, so <b>12 years</b>.
Q: For the same principal, CI for 2 years at 10% exceeds SI for 2 years at 9% by ₹240. Find the principal.
A: CI = 0.21P, SI = 0.18P. 0.03P = 240, so P = <b>₹8,000</b>.
