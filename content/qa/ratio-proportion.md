title: Ratio, Proportion & Variation
seoTitle: CAT Ratio & Proportion: Concepts, Tricks & Practice Questions
description: Ratio, proportion and variation for CAT QA: combining ratios, the multiplier method, componendo-dividendo, partnership and direct and inverse variation, with worked examples and actual CAT questions.
keywords: CAT ratio and proportion; ratio questions for CAT; partnership questions; direct and inverse variation; componendo dividendo
mins: 40
===
::: concept Why this matters
A ratio is a comparison that hides the actual numbers behind a multiplier. Almost every arithmetic topic in CAT (mixtures, speed, work, profit sharing, ages) is solved fastest by writing quantities as ratio × k. This chapter teaches you to do that instinctively.
:::

## 4.1 What a ratio says
a : b means a/b. It tells you the relative sizes, not the actual values. If boys : girls = 3 : 5, the class could have 8, 16 or 80 students. Write boys = 3k and girls = 5k and carry k until the question pins it down.
::: shortcut The multiplier method
Whenever you see a ratio, immediately write each part as (ratio number) × k. Then one actual value in the question gives k, and everything else follows.
:::
::: example Example 1
Two numbers are in the ratio 4 : 7 and their difference is 27. Find the larger.
7k − 4k = 3k = 27, so k = 9 and the larger is 7 × 9 = **63**.
:::

## 4.2 Combining ratios
To combine a : b and b : c, make the common term equal. If A : B = 2 : 3 and B : C = 4 : 5, scale so B is 12: A : B = 8 : 12 and B : C = 12 : 15, so A : B : C = **8 : 12 : 15**.
::: shortcut For three ratios in a chain
A : B = a : b, B : C = c : d, C : D = e : f gives A : B : C : D = ace : bce : bde : bdf.
:::

## 4.3 Proportion and its rules
a : b = c : d means a/b = c/d, or ad = bc (product of extremes = product of means).
::: formula Rules that save time
If a/b = c/d, then:
- (a + b)/b = (c + d)/d (componendo)
- (a − b)/b = (c − d)/d (dividendo)
- (a + b)/(a − b) = (c + d)/(c − d) (componendo-dividendo)
- a/b = c/d = (a + c)/(b + d) = (pa + qc)/(pb + qd) for any p, q
:::
::: example Example 2
If (x + y)/(x − y) = 7/3, find x : y.
By componendo-dividendo: x/y = (7 + 3)/(7 − 3) = 10/4, so x : y = **5 : 2**.
:::

## 4.4 Changing ratios
When quantities are added or removed, write the old ratio with k, apply the change, and set up the new ratio.
::: example Example 3
Boys : girls = 5 : 3. After 10 boys leave and 10 girls join, the ratio is 1 : 1. How many students are there?
(5k − 10) = (3k + 10), so 2k = 20 and k = 10. Students = 8k = **80** (unchanged, since 10 left and 10 joined).
:::
::: trap The ratio of changes is not the change in ratio
If a ratio changes from 3 : 4 to 4 : 5, you cannot say each part grew by 1. Write 3k → 4m and 4k → 5m and use whatever else the question gives.
:::

## 4.5 Partnership
Profit is shared in the ratio of (capital × time) for each partner.
::: example Example 4
A invests ₹40,000 for 12 months; B invests ₹60,000 but joins after 4 months. Profit ₹28,000. B's share?
A : B = 40 × 12 : 60 × 8 = 480 : 480 = 1 : 1. B gets **₹14,000**.
:::

## 4.6 Variation
- **Direct variation:** y ∝ x means y = kx. Double x, double y.
- **Inverse variation:** y ∝ 1/x means xy = k. Double x, halve y.
- **Joint variation:** y ∝ xz/w means y = kxz/w. Use one complete case to find k.
::: example Example 5
The cost of running a car varies partly as the distance and partly is fixed. 100 km costs ₹1,500 and 200 km costs ₹2,500. What does 350 km cost?
Cost = F + vd. 100v = 1,000 gives v = 10 and F = 500. 350 km: 500 + 3,500 = **₹4,000**.
:::

::: trap Common traps
- Adding ratios directly: 2 : 3 and 4 : 5 do not combine to 6 : 8.
- Forgetting that a ratio of integers often forces integer multiples. If a : b = 3 : 4, then a + b is a multiple of 7.
- In partnership, a partner who leaves early counts only the months their money was in.
:::

@@ Warm-up | untimed
Q: Divide ₹1,560 in the ratio 5 : 7 : 1. What is the largest share?
A: 13 parts = 1,560, one part = 120. Largest = 7 × 120 = <b>₹840</b>.
Q: If A : B = 3 : 4 and B : C = 6 : 7, find A : B : C.
A: Make B = 12: 9 : 12 and 12 : 14. A : B : C = <b>9 : 12 : 14</b>.
Q: Find the fourth proportional to 4, 9 and 12.
A: 4/9 = 12/x, so x = <b>27</b>.
Q: If x : y = 2 : 3, find (3x + y) : (x + 2y).
A: Put x = 2, y = 3: 9 : 8, so <b>9 : 8</b>.
@@ Medium | tracked
Q: Milk and water are 7 : 3 in 40 litres. How much water must be added to make it 7 : 5?
A: Milk = 28, water = 12. 28/(12 + w) = 7/5, so 12 + w = 20 and w = <b>8 litres</b>.
Q: The ratio of incomes of A and B is 5 : 4 and of their expenses 3 : 2. Each saves ₹1,600. Find A's income.
A: 5k − 3m = 1,600 and 4k − 2m = 1,600. From the second, m = 2k − 800. Then 5k − 6k + 2,400 = 1,600, so k = 800. A's income = <b>₹4,000</b>.
Q: y varies inversely as the square of x. When x = 3, y = 8. Find y when x = 6.
A: x<sup>2</sup>y = 72. At x = 6, y = 72/36 = <b>2</b>.
Q: A, B, C start a business with ₹20,000, ₹30,000 and ₹50,000. After 6 months A doubles his capital. Annual profit is ₹33,000. A's share?
A: A = 20 × 6 + 40 × 6 = 360, B = 360, C = 600. A's share = 360/1,320 × 33,000 = <b>₹9,000</b>.
@@ Exam-level | 2.5 min each
Q: a, b, c are positive integers with a : b = 3 : 4 and b : c = 2 : 1. Which of 39, 45, 48, 52 can be a + b + c?
A: a : b : c = 3 : 4 : 2, so a + b + c = 9k for a positive integer k. Only <b>45</b> is a multiple of 9.
Q: Three numbers are in the ratio 2 : 3 : 5 and the sum of their squares is 1,368. Find the largest.
A: (4 + 9 + 25)k<sup>2</sup> = 38k<sup>2</sup> = 1,368, so k<sup>2</sup> = 36 and k = 6. The largest is 5 × 6 = <b>30</b>.
Q: The speeds of three cars are 2 : 3 : 4. Find the ratio of times they take to cover the same distance.
A: Time ∝ 1/speed: 1/2 : 1/3 : 1/4 = <b>6 : 4 : 3</b>.
Q: If (a + b) : (b + c) : (c + a) = 6 : 7 : 8 and a + b + c = 14, find c.
A: Adding: 2(a + b + c) = 21k, so 28 = 21k and k = 4/3. a + b = 8, so c = 14 − 8 = <b>6</b>.
