title: Matching & Grid Puzzles
seoTitle: CAT DILR Matching & Grid Puzzles: Method & Past Sets
description: How to solve CAT DILR matching and grid sets: attribute tables, row and column constraints, min and max values in grids, with a worked example and every past CAT set of this type.
keywords: CAT DILR matching puzzles; grid puzzles CAT; distribution sets; LR attribute table; CAT DILR practice
mins: 35
===
::: concept What these sets look like
Each person has several attributes (a department, a subject, a team, a colour) and the clues link them. Grid variants place numbers or colours in an r × c grid where rows and columns obey rules: equal sums, no repeated colours, known maxima and minima. The skill is choosing a table layout that makes every clue easy to apply.
:::

## The method
1. **Pick the table.** One row per person and one column per attribute works for matching. For grids, copy the grid and add row and column totals around it.
2. **Fill certainties, then use exclusions.** Mark ✓ and ✗ in an attribute grid; when a row has one blank left, it is decided.
3. **Use totals.** In number grids, the sum of row totals equals the sum of column totals. In colour grids, count how many of each colour must appear.
4. **Exploit extremes.** If a cell's maximum and minimum are given, the remaining cell is pinned by the total. Fill those first.
5. **Test options when stuck.** Plug each answer choice into the table; one usually breaks a clue.

::: example Worked example
Three friends, Asha, Bilal and Chen, each study a different subject (Economics, History, Physics) and live in a different city (Delhi, Pune, Kochi). The Physics student lives in Kochi. Asha does not study Physics. Bilal lives in Delhi. Chen does not study History.
Bilal is in Delhi, so the Kochi resident (Physics) is Asha or Chen. Asha does not study Physics, so **Chen studies Physics and lives in Kochi**. Asha lives in Pune. Chen is not History (consistent). Bilal and Asha share Economics and History: the clues do not decide this, so a question like "Who studies History?" has no single answer unless the question adds a condition.
:::

## Grid-specific tips
- Number grids: write each row's and column's known minimum and maximum beside it.
- Colour grids: if every row and column must contain each colour at most twice, count where a colour is forced.
- Plots of land or pouches of coins: treat each cell's total as an unknown and write equations only for the cells the questions need.

::: trap Traps
- Building the table around the wrong attribute, which makes clues hard to apply.
- Assuming a unique solution: CAT often leaves two possibilities and asks what is common to both.
:::
