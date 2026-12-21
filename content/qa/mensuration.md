title: Mensuration
seoTitle: CAT Mensuration: 2D & 3D Formulas, Melting & Recasting, Practice
description: Mensuration for CAT QA: areas and perimeters of plane figures, surface areas and volumes of cubes, cuboids, cylinders, cones, spheres and pyramids, melting and recasting, and maximum-area problems, with actual CAT questions.
keywords: CAT mensuration; mensuration formulas; volume and surface area questions; cylinder cone sphere formulas; melting and recasting
mins: 45
===
::: concept Why this matters
Mensuration is formula-driven, so it is one of the easiest places to collect marks if the formulas are automatic. CAT questions usually combine two shapes (a ball on a cylinder, a cube melted into smaller cubes) or ask for a maximum area under a fixed perimeter.
:::

## 16.1 Plane figures
| Figure | Area | Perimeter |
|---|---|---|
| Rectangle l × b | lb | 2(l + b) |
| Square side a | a<sup>2</sup> (or d<sup>2</sup>/2) | 4a |
| Parallelogram | base × height | |
| Trapezium | ½(sum of parallel sides) × height | |
| Rhombus | ½ d<sub>1</sub>d<sub>2</sub> | 4a |
| Circle radius r | πr<sup>2</sup> | 2πr |
| Sector of angle θ | (θ/360)πr<sup>2</sup> | arc = (θ/360)2πr |
::: shortcut Maximum area
For a fixed perimeter, a square encloses the most area among rectangles, and a circle the most among all shapes. With a wall on one side (fencing three sides), the side parallel to the wall should be twice the other.
:::
::: example Example 1
400 ft of fencing on three sides of a rectangular park (a wall forms the fourth). Find the longer side for maximum area.
Area = x(400 − 2x) is largest at x = 100, so the sides are 100 and **200 ft**.
:::

## 16.2 Solids
| Solid | Volume | Surface area |
|---|---|---|
| Cube side a | a<sup>3</sup> | 6a<sup>2</sup> |
| Cuboid l, b, h | lbh | 2(lb + bh + hl); diagonal √(l<sup>2</sup> + b<sup>2</sup> + h<sup>2</sup>) |
| Cylinder r, h | πr<sup>2</sup>h | curved 2πrh; total 2πr(r + h) |
| Cone r, h, slant l | (1/3)πr<sup>2</sup>h | curved πrl; total πr(r + l); l = √(r<sup>2</sup> + h<sup>2</sup>) |
| Sphere r | (4/3)πr<sup>3</sup> | 4πr<sup>2</sup> |
| Hemisphere r | (2/3)πr<sup>3</sup> | curved 2πr<sup>2</sup>; total 3πr<sup>2</sup> |
| Pyramid | (1/3) × base area × height | base + slant faces |

## 16.3 Melting and recasting
Volume stays the same; surface area usually changes.
::: example Example 2
A metal sphere of radius 6 cm is melted into small spheres of radius 2 cm. How many?
(6/2)<sup>3</sup> = **27**.
:::
::: example Example 3
A cube of side 6 is cut into cubes of side 2. By what percentage does the total surface area increase?
27 small cubes; surface 27 × 24 = 648 versus 216. Increase **200%**.
:::

## 16.4 Scaling
If every length is multiplied by k, areas are multiplied by k<sup>2</sup> and volumes by k<sup>3</sup>.

## 16.5 Square pyramid with equal edges
A square pyramid with every edge a has height a/√2: the base's half-diagonal is a/√2, and the slant edge a is the hypotenuse.

::: trap Common traps
- Mixing radius and diameter.
- Using the curved surface when the question says "total" (or the reverse).
- Forgetting that hollow objects have inner and outer surfaces.
:::

@@ Warm-up | untimed
Q: Area of a trapezium with parallel sides 10 and 16 and height 6?
A: ½ × 26 × 6 = <b>78</b>.
Q: Volume of a cylinder with radius 7 and height 10 (π = 22/7)?
A: 22/7 × 49 × 10 = <b>1,540</b>.
Q: Diagonal of a cuboid 3 × 4 × 12?
A: √(9 + 16 + 144) = <b>13</b>.
Q: Surface area of a cube with volume 125?
A: Side 5: 6 × 25 = <b>150</b>.
@@ Medium | tracked
Q: A cone has radius 6 and height 8. Find its curved surface area.
A: Slant 10: π × 6 × 10 = <b>60π</b>.
Q: A rectangle's perimeter is 40. What is its largest possible area?
A: A 10 × 10 square: <b>100</b>.
Q: A cylinder and a cone have the same base and height. Ratio of their volumes?
A: <b>3 : 1</b>.
Q: The radius of a sphere is doubled. By what factor does its volume grow?
A: <b>8 times</b>.
@@ Exam-level | 2.5 min each
Q: A cube of volume 64 is melted into 8 equal cubes. By what percentage does the total surface area increase?
A: Original: side 4, surface 96. Each small cube has volume 8 and side 2, surface 24; eight of them total 192. Increase <b>100%</b>.
Q: A ball of diameter 10 rests on an open hollow cylinder of radius 4 and height 6. How high is the top of the ball above the ground?
A: The ball's centre is above the rim: radius 5, rim radius 4, so the centre is 3 above the rim. Top = 6 + 3 + 5 = <b>14</b>.
Q: A square pyramid has every edge 10 cm. Find its height.
A: 10/√2 = <b>5√2 cm</b>.
Q: The diagonals of three faces of a cuboid are √13, √20 and 5. Find its volume.
A: l<sup>2</sup> + b<sup>2</sup> = 13, b<sup>2</sup> + h<sup>2</sup> = 20, h<sup>2</sup> + l<sup>2</sup> = 25. Sum: 2(l<sup>2</sup> + b<sup>2</sup> + h<sup>2</sup>) = 58, so the total is 29: h<sup>2</sup> = 16, l<sup>2</sup> = 9, b<sup>2</sup> = 4. Volume = 2 × 3 × 4 = <b>24</b>.
