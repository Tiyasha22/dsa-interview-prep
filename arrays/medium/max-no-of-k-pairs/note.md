# Problem Name

LeetCode 1679 — Max Number of K-Sum Pairs
**Difficulty:**
Medium

**Pattern:**
HashMap
Greedy

---

## Problem Link

https://leetcode.com/problems/max-number-of-k-sum-pairs/

## Problem Statement (in my own words)

You're given:

an array nums
an integer k

One operation consists of:

picking two numbers whose sum is exactly k
removing both numbers from the array

Each number can be used only once.

## Your task is to find the maximum number of operations you can perform.

# Step 1 — Understanding the Problem

### Inputs and Output

Example 1:

Input: nums = [1,2,3,4], k = 5
Output: 2
Explanation: Starting with nums = [1,2,3,4]:

- Remove numbers 1 and 4, then nums = [2,3]
- Remove numbers 2 and 3, then nums = []
  There are no more pairs that sum up to 5, hence a total of 2 operations.
  Example 2:

Input: nums = [3,1,3,4,3], k = 6
Output: 1
Explanation: Starting with nums = [3,1,3,4,3]:

- Remove the first two 3's, then nums = [1,4,3]
  There are no more pairs that sum up to 6, hence a total of 1 operation.

### Constraints

1 <= nums.length <= 105
1 <= nums[i] <= 109
1 <= k <= 109

### Clarifying Questions

If this were an interview, what questions would I ask before coding?

---

# Step 2 — Brute Force

### Idea

Create a used[] array.
Use two nested loops.
Skip numbers that are already used.
If a valid unused pair sums to k, mark both as used and increment the count.
Return the count.

### Why it works

Every possible pair is checked exactly once. When a valid pair is found, both elements are marked as used so they cannot be paired again. Therefore, every operation follows the problem's constraints.

### Why it is not optimal

It checks almost every pair of numbers, leading to many unnecessary comparisons even after valid pairs have been found.

# Step 3 — Key Observation

Instead of checking every possible pair, notice that for every number x, there is only one number that can pair with it:

complement = k - x

While traversing the array once, keep a frequency map of numbers waiting for their complement.

If the complement is already waiting, form a pair immediately, decrease its frequency, and increment the answer.
Otherwise, store the current number by increasing its frequency.

This guarantees each element is used at most once while maximizing the number of pairs.

# Step 4 — Optimal Solution

Traverse the array from left to right.

For each number:

Calculate its complement (k - currentNumber).
Check whether the complement already exists in the frequency map.
If it exists, one valid pair has been found:
Increase the operation count.
Decrease the complement's frequency because it has now been used.
Otherwise, store the current number in the map by increasing its frequency.
Continue until every element has been processed.

Return the total number of operations.

# Step 5 — Dry Run

Walk through one example step by step.

---

# Step 6 — Complexity Analysis

**Time Complexity**
Brute Force: O(n²)
Optimal: O(n)

Each element is processed once, and every HashMap lookup/update takes O(1) on average.
**Space Complexity**
Brute Force: O(n) (used array)
Optimal: O(n) (frequency map)

---

# Step 7 — Edge Cases

✅ Empty input (if allowed)
✅ Single element
✅ No valid pairs
✅ All elements form pairs
✅ Duplicate numbers
✅ Large input

---

# Step 8 — Mistakes I Made

Initially thought of using Two Pointers, but realized the array is not sorted, so pointer movement isn't predictable.
Was confused about whether to store the complement or the current number in the HashMap.
Initially tried to decrease the frequency of the current number instead of the complement.
Mixed up JavaScript Map syntax (map.get(key) vs map[key]).
Forgot that count should be declared outside the loop.
Accidentally placed return inside the loop.
Forgot to use parentheses in:
(map.get(key) || 0) + 1

# Step 9 — Similar Problems

LeetCode 1 — Two Sum
LeetCode 170 — Two Sum III – Data Structure Design
LeetCode 454 — 4Sum II
LeetCode 15 — 3Sum
LeetCode 18 — 4Sum

---

# Step 10 — Interview Explanation

I traverse the array once while maintaining a frequency map of numbers that are waiting for their complement.

For each number, I calculate its complement (k - currentNumber).

If the complement is already present in the map, I form a pair immediately, decrease its frequency, and increment the answer.
Otherwise, I store the current number by increasing its frequency.

Using frequencies instead of a boolean allows the solution to correctly handle duplicate numbers.

Since each element is processed only once and every HashMap operation is O(1) on average, the overall time complexity is O(n).

## Why this pattern?

HashMap is used because:

- We need O(1) complement lookup.
- The array is unsorted.
- Duplicate frequencies matter.

# Recognition clues

Find a pair whose sum equals a target.
Each element can only be used once.
Array is not sorted.
Duplicates matter.
Need fast lookup of a complement (target - current).

## follow up questions

What if the array were sorted? → Two Pointers.
What if we had to return the actual pairs instead of the count?
What if numbers could be reused?
What if we wanted all unique pairs?

## Mental Model

Think of the HashMap as a waiting room.

Each number that cannot yet form a pair waits in the room.

When a new number arrives:

It asks, "Is my complement waiting?"
If yes, they leave together (form a pair), and the complement's frequency decreases.
If not, the current number sits down and waits for its complement.

This mental model also explains why we decrease the complement's frequency: that occurrence has been used and must not be reused.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-26 | ✅ | moved from progress.md on 2026-12-06 |
| Revision (date only) | 2026-07-31 |  | date from progress.md; status wasn't recorded |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---

let map = new Map();

map.set(key, value);

map.get(key);

map.set(key, (map.get(key) || 0) + 1);

map.set(key, map.get(key) - 1);
