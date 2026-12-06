# Problem Name

Two Sum II - Input Array Is Sorted
**Difficulty:**
Medium
**Pattern:**

**Study Day:**

**Date:**
24th July

---

## Problem Link

https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/

## Problem Statement (in my own words)

Given a sorted array of integers and a target value, find the two numbers whose sum equals the target and return their 1-based indices.
The array is already sorted, and exactly one valid pair exists.

# Step 1 — Understanding the Problem

### Inputs and Output

Example 1:

Input: numbers = [2,7,11,15], target = 9
Output: [1,2]
Explanation: The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].
Example 2:

Input: numbers = [2,3,4], target = 6
Output: [1,3]
Explanation: The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3].
Example 3:

Input: numbers = [-1,0], target = -1
Output: [1,2]
Explanation: The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2. We return [1, 2].

### Constraints

2 <= numbers.length <= 3 \* 104
-1000 <= numbers[i] <= 1000
numbers is sorted in non-decreasing order.
-1000 <= target <= 1000
The tests are generated such that there is exactly one solution.

### Clarifying Questions

• Is the array always sorted?
• Are the returned indices 0-based or 1-based?
• Is there guaranteed to be exactly one solution?
• Can the same element be used twice?
• Can the array contain negative numbers?

---

# Step 2 — Brute Force

### Idea

Use two nested loops.
The outer loop picks the first number.
The inner loop checks every remaining number to see whether their sum equals the target.
If the sum equals the target, return their 1-based indices.

### Why it works

The nested loops examine every possible pair exactly once.
Since every pair is checked, the correct pair will eventually be found.

### Why it is not optimal

We unnecessarily compare many pairs that can never be the answer.

Although the array is sorted, the brute force solution doesn't take advantage of that information.

Time Complexity: O(n²)
Space Complexity: O(1)

---

# Step 3 — Key Observation

The array is already sorted.

If the current sum is too small, moving the left pointer to the right increases the sum.

If the current sum is too large, moving the right pointer to the left decreases the sum.

This lets us eliminate impossible pairs without checking every combination.

# Step 4 — Optimal Solution

Place one pointer at the beginning of the array and another at the end.

While the pointers haven't crossed:

• Calculate the sum of the two numbers.
• If the sum equals the target, return the 1-based indices.
• If the sum is smaller than the target, move the left pointer to increase the sum.
• If the sum is larger than the target, move the right pointer to decrease the sum.

Since exactly one solution exists, the loop will eventually find it.

# Step 5 — Dry Run

numbers = [2,7,11,15]
target = 9

left = 0
right = 3

2 + 15 = 17

17 > 9

↓

right--

left = 0
right = 2

2 + 11 = 13

13 > 9

↓

right--

left = 0
right = 1

2 + 7 = 9

Match!

Return

## [1,2]

# Step 6 — Complexity Analysis

**Time Complexity**
O(n)

Each pointer moves only in one direction.

Together, the two pointers visit each element at most once.
**Space Complexity**
O(1)

## Only a few variables are used.

# Step 7 — Edge Cases

• Two-element array
• Negative numbers
• Duplicate values
• Target formed by the first and last elements
• Target formed by adjacent elements

---

# Step 8 — Mistakes I Made

• I initially calculated sum outside the loop.
• I forgot that sum must be recalculated after the pointers move.
• I returned the indices before checking whether the sum equaled the target.
• I almost forgot that the problem expects 1-based indices.

---

# Step 9 — Similar Problems

• Two Sum
• 3Sum
• 4Sum
• Container With Most Water
• Valid Palindrome
• Move Zeroes

---

# Step 10 — Interview Explanation

Since the array is sorted, I place one pointer at the beginning and another at the end.

I calculate the sum of the two numbers.

If the sum is smaller than the target, I move the left pointer to increase the sum.
If the sum is larger than the target, I move the right pointer to decrease the sum.
If the sum equals the target, I return the 1-based indices.

Because each pointer moves in only one direction, the algorithm runs in O(n) time and uses O(1) extra space.

# Recognition clues

✓ Sorted array
✓ Find a pair
✓ Target sum
✓ O(1) extra space required
✓ Move inward based on comparison

## follow up questions

• What if the array wasn't sorted?
→ Use a HashMap.

• What if there were multiple valid pairs?
→ Store all pairs or return them depending on the requirement.

• What if the array were sorted in descending order?
→ The pointer movement logic would reverse.

## Mental Model

Imagine two people standing at opposite ends of a number line.

If they're standing too far apart (sum too large), the larger person takes a step inward.

If they're too close (sum too small), the smaller person takes a step inward.

They keep adjusting until they meet at the perfect pair.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-23 to 2026-07-24 | 🟡 | moved from progress.md on 2026-12-06 |
| 1 (Day 1 review) | 2026-12-06 | 🟡 | Needed some hints: first forgot the loop entirely, then put `sum` outside the loop again (same mistake as July), and fixed both after a while. Explained why `left++` is safe (1 + largest is 1's biggest possible sum). |
