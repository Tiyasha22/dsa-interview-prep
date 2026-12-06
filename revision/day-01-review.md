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
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |
| 8 | | |

## Re-solves

| Problem | Time taken | Status | Notes |
| --- | --- | :---: | --- |
| Valid Anagram | | | |
| Container With Most Water | | | |
