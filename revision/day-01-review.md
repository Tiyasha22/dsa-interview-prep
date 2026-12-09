# Day 1: Review of everything done so far (2026-12-06)

Goal: go through every pattern from the first 19 problems, find what's solid and what's shaky, then re-solve 🔁 Valid Anagram and 🔁 Container With Most Water from a blank file.

## The patterns covered so far

| # | Pattern | Problems | Status before review |
| --: | --- | --- | --- |
| 1 | Array traversal (1-D and 2-D) | Build Array from Permutation ✅ · Running Sum 🟡 · Richest Customer Wealth ✅ | |
| 2 | Hashing: Set (seen before?) | Contains Duplicate 🟡 | |
| 3 | Hashing: Map (frequency / complement) | Number of Good Pairs 🔴 · Valid Anagram 🔴 · Two Sum ✅ · Max Number of K-Sum Pairs ✅ | |
| 4 | Two Pointers: opposite ends | Reverse String ✅ · Valid Palindrome 🟡 · Valid Palindrome II ✅ · Two Sum II 🟡 · Container With Most Water 🔴 · 3Sum 🟡 | |
| 5 | Two Pointers: read/write (same direction) | Move Zeroes ✅ | |
| 6 | Two Pointers: two sequences | Merge Strings Alternately ✅ · Is Subsequence ✅ | |
| 7 | Greedy: running best so far | Best Time to Buy and Sell Stock 🔴 | |
| 8 | Sliding Window (variable) | Longest Substring Without Repeating Characters 🟡 (notes unfinished) | |

## Recurring mistakes (copied from your own Step 8 notes)

- Hashing: unsure whether to store the **complement** or the **current number** (Two Sum, K-Sum Pairs); checking the Set **after** inserting (Contains Duplicate); `map.get(k)` vs `map[k]`, `add` vs `set`.
- Greedy: tracked the highest *selling* price instead of the lowest *buying* price (Best Time); thought the two tallest lines win (Container).
- Loop mechanics: `return` inside the loop (Good Pairs, K-Sum Pairs); `sum` computed outside the loop (Two Sum II); pointer not updated (Good Pairs).

## Review answers (filled in during the session, in your words)

| Pattern | Recognition clue (in your words) | Confident? (Yes / Shaky / No) |
| --- | --- | --- |
| 1 | | |
| 2 | "Check duplicates" | Yes |
| 3 | "Count frequencies, number of occurrences" + (after a nudge) "the complement: the map finds it in O(1) instead of looping" | Yes (the complement clue needed a nudge) |
| 4 | Two Sum II: sorted order lets each comparison rule out a whole number. Too small → `nums[left]` + the largest is already its biggest sum, so drop left. Too big → `nums[right]` + the smallest is already its smallest sum, so drop right. Saves the map's O(n) space | Mostly (the "too big" case needed a counterexample; the re-solve needed some hints) |
| 5 | | |
| 6 | | |
| 7 | | |
| 8 | | |

## Two Sum recall (2026-12-06)

| Question | My answer | Result |
| --- | --- | --- |
| What does the map store? | Key = the number, value = its index | ✅ Correct |
| Insert-first on `[3,2,4]`, target 6, index 0 | First traced the normal order and jumped to the final answer ("4 is present"); after a step-by-step trace: returns `[0,0]`, the element pairs with itself | 🟡 Needed a nudge |
| Trace `[3,3]`, target 6 (check-first) | Row 0 right; row 1 said it sets `3 → 1` (missed that `return` exits first); then said it returns `[3,0]` (key/value mix-up) | 🟡 Needed corrections |
| Re-check: `map = {7: 2}`, `i = 4` → `[map.get(7), i]` | `[2, 4]` | ✅ Correct |

**Mistakes I made (my own words):** "I wasn't going step by step, I just said what the final answer would be."
**Also from this recall (Claude's note):** `return` exits the function, so lines after it never run · `map.get(key)` gives the **value** (the index), not the key.
**Rule learned:** check the map **before** inserting, so every match is an *earlier, different* index. That's also why duplicates like `[3,3]` work.

## Re-solves

| Problem | Time taken | Status | Notes |
| --- | --- | :---: | --- |
| Valid Anagram | one session | ✅ | No hints. Count s up / t down with an early exit; proved why no final zero-check is needed. Was 🔴 in July |
| Container With Most Water | done on paper 12-08 | 🟡 | Code correct with no hints; the "why not move the taller line" proof needed one nudge. Was 🔴 in July |
