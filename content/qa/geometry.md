title: Geometry: Triangles, Circles & Polygons
seoTitle: CAT Geometry: Triangles, Circles, Polygons & Practice Questions
description: Geometry for CAT QA: triangle properties, similarity, Pythagoras, centroid and medians, circle theorems, chords and tangents, and regular polygons, with formulas, worked examples and actual CAT questions.
keywords: CAT geometry; triangles and circles CAT; similar triangles; circle theorems; polygons interior angle; geometry formulas for CAT
mins: 60
===
::: concept Why this matters
Geometry and mensuration together are about 12–15% of the QA section, often three or four questions. CAT geometry relies on a small set of facts used cleverly: similar triangles, Pythagoras, angle properties of circles, and areas. Always draw the figure, and mark every length and angle you know.
:::

## 15.1 Angles and lines
- Angles on a straight line add to 180°; around a point, to 360°.
- With a transversal across parallel lines, alternate angles are equal and co-interior angles add to 180°.

## 15.2 Triangles
- Angles add to 180°. An exterior angle equals the sum of the two opposite interior angles.
- Any side is less than the sum of the other two (triangle inequality).
::: formula Area of a triangle
½ × base × height
½ab sin C
Heron: √[s(s − a)(s − b)(s − c)], with s = (a + b + c)/2
Equilateral with side a: (√3/4)a<sup>2</sup>; height (√3/2)a
:::
::: example Example 1
Area of a triangle with sides 13, 14 and 15?
s = 21; √(21 × 8 × 7 × 6) = √7,056 = **84**.
:::

## 15.3 Right triangles
a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>. Triples to know: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29 and their multiples.
::: shortcut Altitude on the hypotenuse
In a right triangle with legs a, b and hypotenuse c, the altitude to the hypotenuse is ab/c. The median to the hypotenuse is c/2 (it reaches the circumcentre), so the altitude can be at most c/2.
:::
- 45-45-90: sides 1 : 1 : √2. 30-60-90: sides 1 : √3 : 2.

## 15.4 Similar triangles
Triangles with equal angles are similar: corresponding sides are in one ratio k, and areas are in the ratio k<sup>2</sup>.
::: example Example 2
A line parallel to BC cuts AB at D with AD : DB = 2 : 3. What fraction of triangle ABC's area is triangle ADE?
AD/AB = 2/5, so the area ratio is 4/25: **4/25**.
:::

## 15.5 Centres of a triangle
- **Centroid:** where the medians meet; it divides each median 2 : 1 from the vertex. The three medians split the triangle into six equal areas, so triangle GBC is one-third of ABC.
- **Incentre:** where the angle bisectors meet; inradius r = Area / s.
- **Circumcentre:** where perpendicular bisectors meet; circumradius R = abc / (4 × Area). In a right triangle, R is half the hypotenuse.
::: formula Perpendicular medians
If two medians of lengths m and n are perpendicular, the triangle's area is (2/3)mn.
Why: the centroid cuts them into 2m/3 and 2n/3 near the vertices, so triangle ABG has area ½ × (2m/3) × (2n/3) = 2mn/9, and ABC is three times that.
:::

## 15.6 Circles
::: formula Circle facts
The angle at the centre is twice the angle at the circumference on the same arc.
Angles in the same segment are equal; the angle in a semicircle is 90°.
Opposite angles of a cyclic quadrilateral add to 180°.
A tangent is perpendicular to the radius at the point of contact; two tangents from a point are equal.
Intersecting chords: AE × EB = CE × ED.
Tangent-secant: PT<sup>2</sup> = PA × PB.
:::
::: example Example 3
A chord of length 16 is 6 from the centre. Find the radius.
Half-chord 8 and distance 6 form a right triangle: r = √(64 + 36) = **10**.
:::
::: example Example 4
Two circles of radii 9 and 4 touch externally. Find the length of their direct common tangent.
√[(9 + 4)<sup>2</sup> − (9 − 4)<sup>2</sup>] = √(169 − 25) = **12**.
:::

## 15.7 Polygons
::: formula Regular polygon with n sides
Sum of interior angles = (n − 2) × 180°
Each exterior angle = 360°/n; each interior angle = 180° − 360°/n
Number of diagonals = n(n − 3)/2
Regular hexagon with side a: area = (3√3/2)a<sup>2</sup> (six equilateral triangles)
:::
::: example Example 5
Corners of an equilateral triangle are cut off to leave a regular hexagon. Ratio of the hexagon's area to the triangle's?
The triangle splits into 9 small equilateral triangles; the 3 corners removed leave 6. Ratio **2 : 3**.
:::

::: trap Common traps
- Assuming a figure is drawn to scale.
- Using the area ratio k for similar triangles instead of k<sup>2</sup>.
- Forgetting that a chord can be on either side of the centre, giving two cases.
:::

@@ Warm-up | untimed
Q: Two angles of a triangle are 48° and 77°. Find the third.
A: 180 − 125 = <b>55°</b>.
Q: Each interior angle of a regular octagon?
A: 180 − 360/8 = <b>135°</b>.
Q: The legs of a right triangle are 9 and 12. Find the hypotenuse.
A: 3 × (3-4-5): <b>15</b>.
Q: Area of an equilateral triangle of side 6?
A: (√3/4) × 36 = <b>9√3</b>.
@@ Medium | tracked
Q: In a right triangle with legs 15 and 20, find the altitude to the hypotenuse.
A: Hypotenuse 25; altitude = 15 × 20/25 = <b>12</b>.
Q: A cyclic quadrilateral has one angle of 70°. Find the opposite angle.
A: <b>110°</b>.
Q: How many diagonals does a 12-sided polygon have?
A: 12 × 9/2 = <b>54</b>.
Q: The inradius of a 6-8-10 triangle?
A: Area 24, s = 12: r = <b>2</b>.
@@ Exam-level | 2.5 min each
Q: Regular polygons A and B have a and 2a sides. Each interior angle of B is 4/3 of each interior angle of A. Find a.
A: 180 − 180/a = (4/3)(180 − 360/a) → 1 − 1/a = 4/3 − 8/(3a) → multiply by 3a: 3a − 3 = 4a − 8 → a = <b>5</b>.
Q: In a circle of radius 13, chords AB and CD intersect at E. AE = 6, EB = 8 and CE = 4. Find ED.
A: 6 × 8 = 4 × ED, so ED = <b>12</b>.
Q: G is the centroid of a triangle with sides 13, 14, 15. Find the area of the triangle formed by G and the side of length 14.
A: Area of ABC = 84, and GBC is one-third: <b>28</b>.
Q: Two circles of radius 4 touch externally, and a third circle touches both externally and also their common tangent line. Find its radius.
A: Put the tangent line on y = 0 and the big circles' centres at (±4, 4). The small circle's centre is (0, r): (4 + r)<sup>2</sup> = 16 + (4 − r)<sup>2</sup> → 16r = 16 → r = <b>1</b>.
