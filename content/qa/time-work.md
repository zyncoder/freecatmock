title: Time & Work
seoTitle: CAT Time & Work: LCM Method, Pipes & Cisterns, Practice
description: Time and work for CAT QA: the LCM (total work) method, efficiency, man-days, alternate days, wages, and pipes and cisterns, with worked examples and actual CAT questions.
keywords: CAT time and work; time and work questions for CAT; pipes and cisterns; man days formula; work and wages
mins: 40
===
::: concept Why this matters
Time and work is the same idea as speed: work done = rate × time. The trick that makes it fast is to give the whole job a convenient number of units (the LCM of the individual times), so that each worker's daily output is a whole number. Pipes and cisterns are the same questions with some workers working backwards.
:::

## 8.1 The LCM method
If A finishes a job in a days and B in b days, call the job LCM(a, b) units. Then A does LCM/a units a day and B does LCM/b.
::: example Example 1
A takes 12 days and B 18 days. How long together?
Job = 36 units. A does 3 a day, B does 2. Together 5 a day: 36/5 = **7.2 days**.
:::

## 8.2 Efficiency
Efficiency is work per day. If A is twice as efficient as B, A takes half the time. Time and efficiency are inversely proportional.
::: example Example 2
A is twice as efficient as B. Together they finish in 14 days. How long does A take alone?
A = 2, B = 1 per day; job = 3 × 14 = 42 units. A alone: 42/2 = **21 days**.
:::

## 8.3 Man-days
If the work changes as well as the workforce:
::: formula Man-days rule
M<sub>1</sub>D<sub>1</sub>H<sub>1</sub>/W<sub>1</sub> = M<sub>2</sub>D<sub>2</sub>H<sub>2</sub>/W<sub>2</sub>
:::
(M = workers, D = days, H = hours a day, W = amount of work.)
::: example Example 3
20 men finish a job in 30 days working 8 hours a day. How many men are needed to do twice the work in 20 days at 10 hours a day?
20 × 30 × 8/1 = M × 20 × 10/2, so 4,800 = 100M and M = **48**.
:::

## 8.4 Pairs and groups
If A + B, B + C and C + A take known times, add all three rates: you get 2(A + B + C).
::: example Example 4
A and B take 12 days, B and C 15 days, C and A 20 days. How long does A take alone?
Job = 60 units. A + B = 5, B + C = 4, C + A = 3 a day. So A + B + C = 6, and A = 6 − 4 = 2 a day: **30 days**.
:::

## 8.5 Alternate days
Work out what one full cycle achieves, count whole cycles, then finish the remainder day by day.
::: example Example 5
A takes 10 days and B 15. They work on alternate days, A first. When is the job done?
Job = 30 units; A does 3, B does 2. Each 2-day cycle = 5 units. 6 cycles = 30 units: done in **12 days**.
:::

## 8.6 Wages
Pay is shared in the ratio of work done. If they work for the same number of days, that is the ratio of efficiencies.

## 8.7 Pipes and cisterns
An inlet adds work; an outlet or leak subtracts it. Use the same LCM units.
::: example Example 6
Pipe A fills a tank in 6 h and pipe B empties it in 9 h. Both open: how long to fill it?
Tank = 18 units. A +3, B −2: net 1 an hour, so **18 hours**.
:::

::: trap Common traps
- Adding times instead of rates: 12 days and 18 days together is not 30 days or 15 days.
- In alternate-day problems, the job can end partway through a cycle; check the last day.
- A leak's time is how long it takes to empty a *full* tank on its own.
:::

@@ Warm-up | untimed
Q: A takes 20 days and B 30. How long together?
A: Job 60: 3 + 2 = 5 a day, so <b>12 days</b>.
Q: 8 men finish a job in 12 days. How long would 6 men take?
A: 96 man-days / 6 = <b>16 days</b>.
Q: A pipe fills a tank in 4 h but a leak empties a full tank in 12 h. How long to fill?
A: Tank 12: +3 − 1 = 2 an hour, so <b>6 hours</b>.
Q: A does 1/3 of a job in 5 days. How long for the whole job?
A: <b>15 days</b>.
@@ Medium | tracked
Q: A and B together take 8 days; A alone takes 12. How long does B take alone?
A: Job 24: A + B = 3, A = 2, so B = 1 a day: <b>24 days</b>.
Q: 10 men or 15 women can finish a job in 30 days. How long will 12 men and 12 women take?
A: 1 man = 1.5 women. Job = 450 woman-days. 12 men + 12 women = 30 women: <b>15 days</b>.
Q: A, B and C take 10, 12 and 15 days. How long together?
A: Job 60: 6 + 5 + 4 = 15 a day, so <b>4 days</b>.
Q: Pipes A and B fill a tank in 10 h and 15 h; pipe C empties it in 20 h. All open: how long?
A: Tank 60: 6 + 4 − 3 = 7 an hour, so <b>60/7 ≈ 8.57 hours</b>.
@@ Exam-level | 2.5 min each
Q: A can finish a job in 20 days. A works alone for 5 days, then B joins and they finish in 6 more days. How long would B take alone?
A: Job 60, A = 3 a day. A works 11 days: 33 units. B does 27 in 6 days, 4.5 a day: 60/4.5 = <b>40/3 ≈ 13.3 days</b>.
Q: 12 men can do a job in 18 days. After 6 days, 4 men leave. How many more days to finish?
A: Job = 216 man-days. After 6 days, 144 remain; 8 men take <b>18 more days</b>.
Q: A is 50% more efficient than B. Together they finish in 18 days. How long would A take alone?
A: A = 3, B = 2 a day; job = 90 units. A alone: <b>30 days</b>.
Q: Three pipes fill a tank in 6, 8 and 12 hours. All are opened together, and the 6-hour pipe is closed after 1 hour. How long does the tank take to fill in all?
A: Tank 24: rates 4, 3, 2. First hour: 9 units. Remaining 15 at 5 an hour: 3 hours. Total <b>4 hours</b>.
