title: Tournaments, Rankings & Scoring
seoTitle: CAT DILR Tournaments & Scoring Sets: Method & Past Sets
description: How to solve CAT DILR tournament, ranking and scoring sets: points tables, round-robin and knockout counts, vote totals and score bounds, with a worked example and every past CAT set of this type.
keywords: CAT DILR tournament sets; round robin questions; scoring puzzles CAT; ranking sets DILR; election votes DILR
mins: 35
===
::: concept What these sets look like
Players or teams play rounds and earn points; candidates poll votes; vendors are scored on several criteria. The questions ask for possible ranks, minimum or maximum scores, or who must have won. The key is that totals are fixed by the format, and every result moves points from one row to another.
:::

## Facts to know
::: formula Tournament counts
Round robin with n teams: n(n − 1)/2 matches.
Knockout with n teams (no byes): n − 1 matches, since each match eliminates one team.
If a win gives w points and a draw gives d to each, the total points equal w × (decisive matches) + 2d × (drawn matches).
:::

## The method
1. **Build a results table**: rows for players, columns for rounds, plus a total column.
2. **Fix the total.** Compute the total points (or votes) available. Every bound comes from it.
3. **Use ranks.** Ranks give inequalities between totals. Ties need a stated tie-break rule; note it.
4. **For maximum or minimum**, push the other players to their extremes allowed by the clues, exactly as in averages questions.
5. **Check elimination rules.** In multi-round formats, players who are knocked out stop scoring; this changes the counts in later rounds.

::: example Worked example
Four teams play a round robin: 3 points for a win, 1 each for a draw, 0 for a loss. What is the most points a team can have and still finish last?
There are 6 matches, so at most 18 points in all. Let the bottom team draw all three of its matches (3 points), while the others beat each other in a cycle (A beats B, B beats C, C beats A): each of them has 3 + 1 = 4. The bottom team has **3 points** and is strictly last. With 4 points it could not be strictly last: the other three would need at least 5 each, so 4 + 15 = 19 points in all, more than the 18 available.
:::

::: trap Traps
- Forgetting that a draw adds 2 points in total, not 3.
- Assuming the winner won every match.
- Ignoring the tie-break rule when a question asks for a unique rank.
:::
