title: Arrangements & Scheduling
seoTitle: CAT DILR Arrangements & Scheduling Sets: Method & Past Sets
description: How to solve CAT DILR arrangement and scheduling sets: building the slot table, fixing definite clues first, branching on the tightest clue, with a worked example and every past CAT set of this type.
keywords: CAT DILR arrangements; scheduling sets CAT; seating arrangement DILR; linear arrangement puzzles; CAT logical reasoning sets
mins: 35
===
::: concept What these sets look like
Items or people go into positions: shelves, parking slots, days of a week, time slots, seats. The conditions say who is next to whom, who comes before whom, and which positions are allowed. CAT versions usually add a twist, such as items of three categories or slots of two sizes, so that several arrangements remain possible and the questions ask what *must* be true.
:::

## The method
1. **Draw the positions** as a row or a table before reading the clues a second time. Label them exactly as the set does (1 to 16, Monday to Saturday).
2. **Sort the clues.** Fixed clues ("X is in slot 4") go in first. Then relative clues that link two items ("A is immediately left of B"). Leave negative clues ("C is not on Monday") for last; they prune branches.
3. **Count the gaps.** Many sets hinge on simple counting: 12 items in 16 shelves leaves 4 empty; if a category must be contiguous, it occupies a block of fixed length.
4. **Branch on the tightest clue.** If a block can start in only two places, draw both cases side by side and push each as far as possible. Usually one case dies quickly.
5. **Answer "must be" and "could be" questions differently.** "Must" needs to hold in every surviving case; "could" needs just one.

::: example Worked example
Six talks, P to U, are scheduled one a day, Monday to Saturday. Q is on Wednesday. R is the day after P. S is earlier than T. U is not on Monday or Saturday.
Q fixes Wednesday. The pair P-R needs two consecutive free days: Mon-Tue, Thu-Fri or Fri-Sat.
- P-R on Mon-Tue: Thu, Fri, Sat remain for S, T, U with U not on Saturday and S before T. Options: S-U-T or U-S-T. Two schedules.
- P-R on Thu-Fri: Mon, Tue, Sat remain; U must be Tue; S Mon and T Sat. One schedule.
- P-R on Fri-Sat: Mon, Tue, Thu remain; U is Tue or Thu, and S before T in the rest. Two schedules.
So five schedules survive. Monday holds P in the first case and S in the other cases, so a question like "Which talks can never be on Monday?" has the answer Q, R, T and U.
:::

## Speed habits
- Write each item's possible positions as a short list under the item name; cross out as you go.
- When a set has categories (biscuits, candies, savouries), work category by category.
- Re-read the question stem: many questions add a new condition that applies only to that question.

::: trap Traps
- Treating "before" as "immediately before".
- Forgetting empty positions when the number of items is less than the number of slots.
- Answering a "must be true" question from the first case you found.
:::
