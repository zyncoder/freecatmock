title: Coordinate Geometry
seoTitle: CAT Coordinate Geometry: Lines, Distance, Area & Practice
description: Coordinate geometry for CAT QA: distance and section formulas, slopes and equations of lines, parallel and perpendicular lines, area of a triangle from coordinates, circles, and regions bounded by lines and modulus graphs.
keywords: CAT coordinate geometry; straight line formulas; distance formula; area of triangle coordinates; slope questions CAT
mins: 40
===
::: concept Why this matters
Coordinate geometry questions in CAT mix algebra with a picture: find a line, an intersection, an area or a distance. Sketching the points first usually shows the answer's shape before any formula is needed.
:::

## 17.1 Points
::: formula Distance, midpoint, section
Distance between (x<sub>1</sub>, y<sub>1</sub>) and (x<sub>2</sub>, y<sub>2</sub>): √[(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>]
Midpoint: ((x<sub>1</sub> + x<sub>2</sub>)/2, (y<sub>1</sub> + y<sub>2</sub>)/2)
Point dividing in m : n: ((mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), (my<sub>2</sub> + ny<sub>1</sub>)/(m + n))
Centroid of a triangle: the average of the three vertices
:::

## 17.2 Lines
- Slope m = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>).
- y = mx + c (slope-intercept); x/a + y/b = 1 (intercepts a and b).
- Parallel lines have equal slopes; perpendicular lines have m<sub>1</sub>m<sub>2</sub> = −1.
::: formula Distances involving lines
From (x<sub>1</sub>, y<sub>1</sub>) to ax + by + c = 0: |ax<sub>1</sub> + by<sub>1</sub> + c| / √(a<sup>2</sup> + b<sup>2</sup>)
Between parallel lines ax + by + c<sub>1</sub> = 0 and ax + by + c<sub>2</sub> = 0: |c<sub>1</sub> − c<sub>2</sub>| / √(a<sup>2</sup> + b<sup>2</sup>)
:::
::: example Example 1
Find the line through (2, 3) perpendicular to 2x − y + 4 = 0.
Given slope 2, so the new slope is −1/2: y − 3 = −½(x − 2), that is **x + 2y = 8**.
:::

## 17.3 Area of a triangle
::: formula From the vertices
Area = ½ |x<sub>1</sub>(y<sub>2</sub> − y<sub>3</sub>) + x<sub>2</sub>(y<sub>3</sub> − y<sub>1</sub>) + x<sub>3</sub>(y<sub>1</sub> − y<sub>2</sub>)|
Three points are collinear when this is 0.
:::
::: example Example 2
A line 3x + 4y = 24 and the axes form a triangle. Its area, and the radius of its circumcircle?
Intercepts 8 and 6: area = ½ × 8 × 6 = **24**. It is right-angled at the origin, so the circumradius is half the hypotenuse 10: **5**.
:::

## 17.4 Circles
(x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup> has centre (h, k) and radius r. The circle through three points is the circumcircle of the triangle they form.

## 17.5 Regions
To find the area bounded by lines (or a modulus graph), find the corner points, sketch the region and split it into triangles and rectangles.
::: example Example 3
Area bounded by y = |x|, y = 4?
A triangle with vertices (−4, 4), (4, 4) and (0, 0): ½ × 8 × 4 = **16**.
:::

## 17.6 Parallelograms and rectangles
The diagonals of a parallelogram bisect each other, so they share a midpoint. In a rectangle, they are also equal in length.
::: example Example 4
(1, 2) and (5, 6) are opposite vertices of a square. Find the other diagonal's equation.
Midpoint (3, 4); the first diagonal has slope 1, so the other has slope −1: **x + y = 7**.
:::

::: trap Common traps
- Sign errors in slopes: compute both differences in the same order.
- Forgetting the absolute value in the area formula.
- A vertical line has no slope; write it as x = k.
:::

@@ Warm-up | untimed
Q: Distance between (1, 2) and (7, 10)?
A: √(36 + 64) = <b>10</b>.
Q: Slope of the line through (2, 5) and (6, 13)?
A: 8/4 = <b>2</b>.
Q: Midpoint of (−3, 4) and (5, −2)?
A: <b>(1, 1)</b>.
Q: x- and y-intercepts of 2x + 5y = 20?
A: <b>10 and 4</b>.
@@ Medium | tracked
Q: Area of the triangle with vertices (0, 0), (6, 0) and (2, 5)?
A: ½ × 6 × 5 = <b>15</b>.
Q: Distance from (3, 4) to 3x + 4y − 5 = 0?
A: |9 + 16 − 5|/5 = <b>4</b>.
Q: Find k if (1, 2), (3, 6) and (k, 10) are collinear.
A: Slope 2 throughout: (10 − 2)/(k − 1) = 2, so k = <b>5</b>.
Q: The point dividing (2, 3)–(8, 9) in the ratio 1 : 2?
A: ((8 + 4)/3, (9 + 6)/3) = <b>(4, 5)</b>.
@@ Exam-level | 2.5 min each
Q: (2, 5) and (6, 3) are ends of a diagonal of a rectangle, and the other diagonal lies on y = 2x + c. Find c.
A: Both diagonals pass through the midpoint (4, 4): 4 = 8 + c, so c = <b>−4</b>.
Q: Area of the region bounded by x = 0, x = 3, y = 0 and y = |x − 1| + 2?
A: From 0 to 1, y goes 3 → 2: area 2.5. From 1 to 3, y goes 2 → 4: area 6. Total <b>8.5</b>.
Q: Area of the circle through (0, 0), (8, 0) and (0, 6)?
A: Right angle at the origin: the hypotenuse 10 is a diameter, radius 5, area <b>25π</b>.
Q: Shortest distance from (0, 5) to the graph y = |x|?
A: The nearest point is on y = x or y = −x. Distance to x − y = 0: |0 − 5|/√2 = <b>5/√2</b>.
