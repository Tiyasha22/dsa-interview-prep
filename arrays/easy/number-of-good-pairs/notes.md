# Problem Name

number-of=good-pairs :leetcode 1512
**Difficulty:**
easy
**Pattern:**
Array
Nested Loops
Pair Comparison
Counting

**Study Day:** 3
**Date:**
13th july

---

## Problem Link

## https://leetcode.com/problems/number-of-good-pairs/description/

## Problem Statement (in my own words)

Given an array of integers, count the number of pairs (i, j) such that:

• nums[i] == nums[j]
• i < j

## Return the total number of good pairs.

# Step 1 — Understanding the Problem

### Inputs

nums = [1,2,3,1,1,3]

### Outputs

4
There are 4 good pairs (0,3), (0,4), (3,4), (2,5) 0-indexed.

### Constraints

1 <= nums.length <= 100
1 <= nums[i] <= 100

### Clarifying Questions

• Can I assume the array is non-empty?
• Can duplicate values appear? (Yes, otherwise there would be no good pairs.)
• Am I counting pairs or returning the pairs themselves?
• Are there any expected time or space complexity requirements?

---

# Step 2 — Brute Force

### Idea

I'll use two nested loops to generate every unique pair of indices.
The outer loop fixes the first index i.

The inner loop starts from i + 1 so that:
• I don't compare an element with itself.
• I don't count the same pair twice.

Whenever nums[i] == nums[j], I'll increment the count.

### Why it works

The nested loops generate every valid pair exactly once.
Since every pair satisfying i < j is checked, no valid pair is missed.
Whenever two values are equal, the counter is incremented.
Therefore the final count is correct.

### Why it is not optimal

Many comparisons are unnecessary.
For example, if I have already seen the value 1 three times, I don't need to compare the next 1 with each previous occurrence individually.
I can remember how many times each number has appeared and compute the new pairs directly.

---

# Step 3 — Key Observation

The number of good pairs formed by the current element depends only on how many times this value has appeared before.
Instead of comparing with every previous element, I can store frequencies in a Hash Map.

---

# Step 4 — Optimal Solution

Traverse the array once.

Maintain a Hash Map where the key is the number and the value is its frequency.

For each number:

• Add its current frequency to the answer.
• Increase its frequency by one.

Return the answer.

---

# Step 5 — Dry Run

nums = [1,2,3,1]

count = 0

i = 0
j = 1 ❌
j = 2 ❌
j = 3 ✅ count = 1

i = 1
j = 2 ❌
j = 3 ❌

i = 2
j = 3 ❌

Answer = 1

---

# Step 6 — Complexity Analysis

**Time Complexity**
brute force: O(n²) since each loop runs N times
**Space Complexity**
brute force: O(1)

---

# Step 7 — Edge Cases

• Array with one element
• All elements are unique
• All elements are identical
• Exactly one good pair

---

# Step 8 — Mistakes I Made

• I initially added an unnecessary while loop.
• I forgot to update i or j inside the while loop, which would have caused an infinite loop.
• I placed the return statement inside the outer loop, causing the function to exit after processing only the first element.
• I learned that the nested for loops already generate every valid pair, so no additional loop is required.

---

# Step 9 — Similar Problems

• Two Sum (Hash Map)
• Contains Duplicate
• Majority Element
• Jewels and Stones
• Number of Equivalent Domino Pairs

---

# Step 10 — Interview Explanation

I'll use two nested loops to examine every unique pair of elements. The outer loop selects the first element of the pair, and the inner loop starts from i + 1 so that I don't compare an element with itself or count the same pair twice. Whenever the two values are equal, I increment the counter. After checking all pairs, I return the total count.

## Recognition Clues

• The problem asks for pairs.
• Order matters only once (i < j).
• Every pair needs to be compared.
• Counting is required, not storing pairs.
• Consider whether a Hash Map can replace repeated comparisons.

## What I Learned

• Nested loops are the natural brute-force solution for pair problems.
• Starting the inner loop at i + 1 avoids duplicate comparisons and self-comparisons.
• Every valid pair is visited exactly once.
• Pair-counting problems are often optimized using frequency maps.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-13 | 🔴 | moved from progress.md on 2026-12-06 |
