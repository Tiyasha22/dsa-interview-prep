# Squares of a Sorted Array

**Difficulty:** Easy

**Pattern:** Two Pointers

**Study Day:** Two Pointers block, day 2 (Fri 18 Dec 2026)
**Date:** 2026-12-20

---

## Problem Link

https://leetcode.com/problems/squares-of-a-sorted-array/

---

## Problem Statement (in my own words)

Explain the problem without copying the original statement.

---

# Step 1 — Understanding the Problem

### Inputs and Output

### Constraints

### Clarifying Questions

If this were an interview, what questions would I ask before coding?

---

# Step 2 — Brute Force

### Idea

### Why it works

### Why it is not optimal

---

# Step 3 — Key Observation

What insight helped transition from the brute force approach to the optimized solution?

How I recognised the pattern (contiguous range? pair? frequency? ordering? traversal? What did I need to remember while scanning?):

---

# Step 4 — Optimal Solution

My reasoning before coding: explain the algorithm in plain English **before** writing any code. Write only what I actually understood, in my own words.

---

# Step 5 — Dry Run

Walk through one example step by step.

---

# Step 6 — Complexity Analysis

**Time Complexity**

**Space Complexity**

---

# Step 7 — Edge Cases

- Empty input
- Single element
- Duplicates
- Negative numbers
- Large input
- Other:

---

# Step 8 — Mistakes I Made

Write only mistakes that _I_ made while solving this problem.

---

# Step 9 — Similar Problems

List related questions or variations.

---

# Step 10 — Interview Explanation

# Recognition clues

## follow up questions

## Mental Model

# Revision Log

Every row is one genuine attempt **from a blank file**, without looking at the old solution first. Status: ✅ solved independently · 🟡 needed a hint · 🔴 needed the solution · 🔁 couldn't reproduce it. Targets: next day → ~7 days → 21–30 days.

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | before 2026-12-20 | — | Solved on my own outside a session (not logged). |
| 1 (revise) | 2026-12-20 | ✅ | Blank file, no help (`squares-of-a-sorted-array.js`). Bugs I fixed myself: wrote `nums[position]` (overwrites values not read yet → needs a separate `result`), `<` instead of `<=` (the last element when `left === right` never gets placed). Key observation, after one nudge (first said "the largest is always on the right"): "either end": the largest square is at one of the two ends, the smallest is somewhere near zero, so fill from the back. |
| 1 (next day) |      |        |       |
| 2 (~7 days)  |      |        |       |
| 3 (21–30 days) |    |        |       |

## Mastered?

- [ ] Solved independently from a blank file
- [ ] No hints and no peeking at the original solution
- [ ] Explained the reasoning clearly, out loud
- [ ] Explained the time and space complexity
- [ ] Handled at least two relevant follow-up questions

---

## Answer these aloud before considering the problem complete:

1. What is the problem asking?
2. What is the brute force solution?
3. Why is the brute force approach inefficient?
4. What observation leads to the optimized solution?
5. Why does the optimized solution work?
6. Can another data structure solve this problem?
7. What are the time and space complexities?
8. What edge cases did I consider?
9. How would I explain this to a junior developer?
10. What pattern should I recognize the next time I see a similar problem?
