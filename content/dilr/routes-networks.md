title: Routes & Networks
seoTitle: CAT DILR Routes & Networks Sets: Method & Past Sets
description: How to solve CAT DILR route and network sets: maps of points and links, shortest paths, flows through nodes, and line-of-sight puzzles, with a worked example and the past CAT set of this type.
keywords: CAT DILR routes and networks; network flow DILR; shortest path puzzles; map based LR sets; CAT DILR practice
mins: 30
===
::: concept What these sets look like
A diagram shows points (cities, intersections, servers) connected by links. The questions ask for shortest routes, how much can flow through, or which points can see or reach which. The answers come from the diagram itself, so redraw it large and clean.
:::

## The method
1. **Redraw the network** with every label and every number on the links.
2. **For shortest paths**, work outward from the start: record the best distance to each node, and update it when a shorter route appears.
3. **For flows**, the flow into a node equals the flow out (except at the source and sink). The maximum flow is limited by the narrowest cut across the network.
4. **For visibility**, mark straight lines; a person sees along a street until it ends or turns.
5. **Count paths** in grid-like maps with the method from P&C: right-and-up moves give combinations.

::: example Worked example
Towns A, B, C, D, E with roads A–B 4, A–C 2, C–B 1, B–D 5, C–D 8, D–E 3. Shortest route from A to E?
From A: C = 2, B = min(4, 2 + 1) = 3, D = min(3 + 5, 2 + 8) = 8, E = 8 + 3 = **11**, via A–C–B–D–E.
:::

::: trap Traps
- Assuming the direct link is shortest.
- Double counting a flow that passes through two nodes on the same route.
:::
