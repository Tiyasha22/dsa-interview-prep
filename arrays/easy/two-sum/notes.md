# Problem Name

Two Sum (LeetCode 1)
**Difficulty:**
Easy
**Pattern:**
Hash Map
Complement Lookup
One-Pass Array Traversal
**Study Day:**
Day 4
**Date:**

---

## Problem Link

## https://leetcode.com/problems/two-sum/

## Problem Statement (in my own words)

## Given an array of integers and a target value, find the indices of two different elements whose sum equals the target. It is guaranteed that exactly one valid answer exists, and the same element cannot be used twice.

# Step 1 — Understanding the Problem

### Inputs

nums = [2,7,11,15]
target = 9

### Outputs

[0,1]

### Constraints

2 <= nums.length <= 10⁴
Exactly one valid answer exists.
The same element cannot be used twice.
Return the indices, not the values.

### Clarifying Questions

If this were an interview, what questions would I ask before coding?

Is exactly one valid answer guaranteed?
Should I return the indices or the values?
Can the array contain duplicate values?
Can the numbers be negative?
Can I modify the input array?
Should I optimize for time or space?

---

# Step 2 — Brute Force

### Idea

I'll use two nested loops.

The outer loop selects the first number.

The inner loop starts from i + 1 and checks every possible second number.

If their sum equals the target, I'll return their indices.

### Why it works

The nested loops examine every unique pair of elements exactly once. Since every possible pair is checked, the correct answer is guaranteed to be found.

### Complexity

Time: O(n²)

Space: O(1)

### Why it is not optimal

Many comparisons are unnecessary.

## For every element, I'm repeatedly searching through the remaining array even though I only need one specific value—the complement.

# Step 3 — Key Observation

Instead of asking-Which number can I pair with the current number?

I can ask: What number do I need to reach the target?

complement = target - currentNumber

If I've already seen the complement, I can immediately return the answer.
A HashMap allows me to check this in O(1) time.

# Step 4 — Optimal Solution

Traverse the array once.

For every element:

Calculate the complement (target - current number).
Check whether the complement already exists in the HashMap.
If it exists, return the stored index and the current index.
Otherwise, store the current number and its index in the HashMap.

The HashMap stores:

Number → Index

---

# Step 5 — Dry Run

Walk through one example step by step.
Step 4 — Optimal Solution

Traverse the array once.

For every element:

Calculate the complement (target - current number).
Check whether the complement already exists in the HashMap.
If it exists, return the stored index and the current index.
Otherwise, store the current number and its index in the HashMap.

The HashMap stores:

Number → Index
Step 5 — Dry Run
Input
nums = [2,7,11,15]

target = 9
Initial State
map = {}
i = 0
current = 2

complement = 7

map.has(7) → false

Store:

{
2 : 0
}
i = 1
current = 7

complement = 2

map.has(2) → true

return [0,1]

## Loop Invariant

Before processing index i, the HashMap contains every number encountered before index i along with its index.

# Step 6 — Complexity Analysis

**Time Complexity**
The array is traversed once.

Each HashMap lookup and insertion takes O(1) on average.

O(n)
**Space Complexity**
The HashMap may store every element once.

O(n)

# Step 7 — Edge Cases

Array of length 2
Duplicate numbers (e.g. [3,3])
Negative numbers
Target equals 0
Complement appears before the current element
Complement appears immediately after the current element

---

# Step 8 — Mistakes I Made

I initially thought of checking whether the current number already existed in the HashMap instead of checking for its complement.
I mistakenly thought I needed indexOf(complement) before realizing the HashMap already stores the index.
I confused Set and Map methods (add() vs set()).
I didn't initially understand why I should check the map before storing the current element.

---

# Step 9 — Similar Problems

Two Sum II (Sorted Array)
3Sum
4Sum
Two Sum IV – Input is a BST
Target Sum

---

# Step 10 — Interview Explanation

The brute-force solution checks every possible pair of numbers using two nested loops, which takes O(n²) time.

A better approach is to use a HashMap.

For each number, I calculate the complement needed to reach the target. Before storing the current number, I check whether that complement has already been seen. Since the HashMap stores each previously seen number along with its index, I can find the matching pair in O(1) time. If the complement isn't present, I store the current number and continue. This reduces the overall time complexity to O(n).

Answer these aloud before considering the problem complete:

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

---

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-19 | ✅ | moved from progress.md on 2026-12-06 |
| 1 (Day 1 review) | 2026-12-06 | 🟡 | Didn't remember `map.has(complement)` inside the `if`; had to look it up. Recall: explained number → index and check-before-insert; mixed up key/value in the `[3,3]` trace (said it returns `[3,0]`), then got the re-check right. |
| 2 (pen and paper) | 2026-12-08 | ✅ | Re-solved on paper, away from the laptop, no lookups (the `map.has` gap from 12-06 is fixed). |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

## Pattern Learned

Hash Map → Complement Lookup

When a problem asks you to find two values that satisfy an equation like:

a + b = target

rearrange it to:

b = target - a

Instead of searching for every possible pair, compute the required complement and use a HashMap for constant-time lookup.

## Recognition clues

Consider using this pattern when you see questions like:

Find two numbers whose sum equals a target.
Return the indices of matching elements.
"Have I already seen the value I need?"
Need fast lookup while traversing once.
Find a pair satisfying a condition.

## Mental Model

The HashMap is a notebook of everything I've seen so far. For each new number, I don't ask "Who can I pair with?" I ask "Has the number I need already appeared?" If yes, I'm done. Otherwise, I write the current number into the notebook for future elements.
