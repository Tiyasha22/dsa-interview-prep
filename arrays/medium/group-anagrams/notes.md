# Group Anagrams

**Difficulty:** Medium

**Pattern:** Hashing / Frequency key

**Study Day:** Day 2 (Week 1: Review + Hashing + Two Pointers)
**Date:** 2026-12-09

---

## Problem Link

https://leetcode.com/problems/group-anagrams/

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
| First solve | 2026-12-09 | 🟡 | Code written myself (sorted word as the key, object of arrays, `Object.values`); looked up `Object.values` vs `Object.keys`. Bugs fixed from submit errors: `groups`/`group` and `str`/`strs` typos, and missing `[ ]` in the `else` (each value must be an array so later words can be pushed). Key observation, after a nudge: "same letters with same counts, so sorting gives same string" (first said "because it's the most efficient", which isn't the reason). Complexity: guessed `n log k`; taught (cost of one word) × n = O(n · k log k). Follow-up: count key → O(n · k) ✅. Next: re-solve from a blank file tomorrow. |
| Optimised version | 2026-12-09 | 🟡 | Reached with nudges from ChatGPT (I wrote the code myself; it helped me understand and guided me to the solution). Added the count-key version (`group-anagrams-count-key.js`): `Array(26)` counts, `charCodeAt - "a"` for the index, `join("#")` as the key → O(n · k). Correct. Why `- "a".charCodeAt(0)` (my words): "the array is 0 index based … we subtract A's position because that is at index 0" ✅. Taught: without it `count[97]` is a hole → `undefined++` = `NaN`, so "ab" and "aab" would get the same key. |
| 1 (re-solve) | 2026-12-17 | ✅ | Blank file, no help, both versions (`resolve-1.js`): sort key with a `Map` + `for...of`, then the count key with a `Map`. Explained `Array.from(map.values())`: "converts to a regular array" (wording fixed: `values()` returns an iterator, not an array). |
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
