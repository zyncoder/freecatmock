title: Games & Number Puzzles
seoTitle: CAT DILR Games & Number Puzzles: Method & Past Sets
description: How to solve CAT DILR game and number-puzzle sets: reading game rules, tracking states round by round, cryptarithms (coded additions) and pooling or search strategies, with a worked example and every past CAT set of this type.
keywords: CAT DILR games; cryptarithm puzzles; coded addition CAT; game theory sets DILR; CAT logical puzzles
mins: 35
===
::: concept What these sets look like
A set defines a game (a bidding game, a show with boxes and prizes, a pooling test) or a coded calculation, and the questions ask what happens under particular moves. These sets often look intimidating but have the fewest moving parts once the rules are restated in your own words.
:::

## The method
1. **Restate the rules** as a short list. For games, write what each move does to the score or state.
2. **Make a state table**: one row per round, columns for each player's move and score.
3. **Look for invariants**: a total that never changes, a parity that alternates, a quantity that only grows.
4. **Work backwards** from the final state when the question gives the end result.
5. **For coded arithmetic**, start with the leftmost carry (a 6-digit + 6-digit sum with a 7th digit forces that digit to be 1), then use the columns with the fewest unknowns.

::: example Worked example: coded addition
In AB + BA = CAC, each letter is a different digit. Find A, B and C.
AB + BA = 11(A + B), a three-digit number, so A + B ≥ 10 and C = 1 (the hundreds digit of a sum below 200). The number is 1A1, so 11(A + B) = 101 + 10A. Then 11B = 101 − A. Trying A from 0 to 9, only A = 2 gives 11B = 99, B = 9. Check: 29 + 92 = **121**, so A = 2, B = 9, C = 1.
:::

::: example Worked example: pooling
One of 8 samples is positive. Using tests on pooled samples, how many tests are needed to find it for certain?
Split into halves each time: 8 → 4 → 2 → 1, so **3 tests**, one per halving, because each test answers one yes-or-no question and 2<sup>3</sup> = 8.
:::

::: trap Traps
- Misreading simultaneous moves as sequential.
- Losing track of which round a question is about.
- In cryptarithms, forgetting that a leading digit cannot be 0.
:::
