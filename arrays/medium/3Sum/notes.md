# Problem Name

leetcode 15:3sum
**Difficulty:**
Medium
**Pattern:**
Two Pointers
Sorting
Duplicate Handling
**Study Day:**
**Date:**

---

## Problem Link

https://leetcode.com/problems/3sum/description/

## Problem Statement (in my own words)

Given an integer array, find every unique combination of three different elements whose values add up to 0.
The order of the three numbers doesn't matter, and duplicate triplets should only appear once.

# Step 1 — Understanding the Problem

### Inputs and Output

Example 1:

Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
Explanation:
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
The distinct triplets are [-1,0,1] and [-1,-1,2].
Notice that the order of the output and the order of the triplets does not matter.
Example 2:

Input: nums = [0,1,1]
Output: []
Explanation: The only possible triplet does not sum up to 0.
Example 3:

Input: nums = [0,0,0]
Output: [[0,0,0]]
Explanation: The only possible triplet sums up to 0.

### Constraints

3 <= nums.length <= 3000
-105 <= nums[i] <= 105

### Clarifying Questions

Can the same array element be used more than once? → No.
Does the order of the triplet matter? → No.
Should duplicate triplets be returned? → No.
Can the array contain duplicate values? → Yes.
Is the array already sorted? → No.
Do we need to return all valid triplets or just the count? → All unique triplets.

# Step 2 — Brute Force

### Idea

Use three nested loops to try every possible combination of three different indices.

For every triplet:

nums[i] + nums[j] + nums[k]

check whether the sum is 0.

Use some mechanism to avoid storing duplicate triplets.

### Why it works

Every possible combination of three elements is examined, so no valid triplet is missed.

### Why it is not optimal

Three nested loops result in:

O(n³) time.

With n up to 3000, this becomes too expensive.

# Step 3 — Key Observation

The key insight is to turn 3Sum into Two Sum.

First, sort the array.

Then fix one number:

nums[i]

Now we need to find two numbers whose sum is:

0 - nums[i]

So the remaining problem becomes a Two Sum II-style two-pointer search.

Because the array is sorted:

sum < 0 → move left forward
sum > 0 → move right backward
sum = 0 → found a triplet

Sorting also puts duplicate values next to each other, allowing us to skip duplicates.

# Step 4 — Optimal Solution

Sort the array.
Create an empty result array.
Loop through the array using i.
If nums[i] is the same as the previous value, skip it to avoid duplicate triplets.
Set:
left = i + 1
right = nums.length - 1
While left < right:
Calculate the three-number sum.
If the sum is less than 0, move left.
If the sum is greater than 0, move right.
If the sum is 0:
Add the triplet to result.
Move both pointers.
Skip duplicate values at left and right.
Return result.

# Step 5 — Dry Run

nums = [-1,0,1,2,-1,-4]

After sorting:

[-4,-1,-1,0,1,2]
i = 0
i = -4
left = -1
right = 2
-4 + (-1) + 2 = -3

Too small → move left.

Continue moving left; no valid triplet starts with -4.

i = 1
i = -1
left = -1
right = 2
-1 + (-1) + 2 = 0

Found:

[-1,-1,2]

Move both pointers.

Now:

-1 + 0 + 1 = 0

Found:

[-1,0,1]

Move both pointers again.

No more pairs for this i.

i = 2

nums[2] is also -1.

But nums[1] was already -1.

So:

if (nums[i] === nums[i - 1])

we skip this i.

This prevents duplicate triplets.

Final result:

[[-1,-1,2],[-1,0,1]]

# Step 6 — Complexity Analysis

**Time Complexity**
Sorting:

O(n log n)

The outer loop runs O(n) times, and the two pointers make an O(n) sweep for each fixed i.

Therefore:

O(n log n) + O(n²)
= O(n²)

Time: O(n²)
**Space Complexity**
The algorithm uses O(1) auxiliary space apart from the output array.

If the returned result is included, the output itself can require O(n²) space in the worst case.

Auxiliary Space: O(1)

# Step 7 — Edge Cases

- Empty input → no triplets
  Fewer than 3 elements → no triplets
  All positive numbers → no triplets
  All negative numbers → no triplets
  [0,0,0] → [[0,0,0]]
  Many duplicates → skip duplicates carefully
  Negative + positive combinations
  Large input

---

# Step 8 — Mistakes I Made

Initially thought that different indices meant different triplets, even when the values were the same.
Wasn't initially sure why we needed to sort the array.
Initially thought we should move i immediately after finding a triplet.
Learned that after finding a triplet, we move both left and right.
Needed to understand why duplicate values for i must be skipped.
Needed clarification on why the solution is O(n²) rather than O(n³).

# Step 9 — Similar Problems

LeetCode 1 — Two Sum
LeetCode 167 — Two Sum II
LeetCode 16 — 3Sum Closest
LeetCode 18 — 4Sum
LeetCode 259 — 3Sum Smaller

# Step 10 — Interview Explanation

I first sort the array so that I can use the two-pointer technique and easily skip duplicates.

I then fix one number using an outer loop. For each fixed number, the remaining problem becomes finding two numbers whose sum is the negative of the fixed number.

I use a left pointer immediately after i and a right pointer at the end of the array.

If the three-number sum is less than zero, I move left forward because I need a larger value. If the sum is greater than zero, I move right backward because I need a smaller value. If the sum is zero, I add the triplet to the result and move both pointers.

Because the array is sorted, I can skip duplicate values for i, left, and right to ensure that each triplet appears only once.

The overall time complexity is O(n²).

# Recognition clues

TWO POINTERS
Clue in the problem Pattern
Sorted array + find a pair Two Pointers
Find 3 numbers with a target sum Sort + Two Pointers
Compare both ends Two Pointers
Palindrome Two Pointers
Reverse in-place Two Pointers
Merge two sequences Two Pointers
Move elements in-place Two Pointers

Specific 3Sum clues:
"Find all unique triplets" + "sum equals target"

→ Sort → Fix one → Two Pointers

## follow up questions

What if we only needed the count?
What if we needed the triplet closest to a target? → 3Sum Closest
What if we needed four numbers? → 4Sum
What if the array were already sorted?
What if duplicate triplets were allowed?

## Mental Model

The most important mental model:

3Sum
↓
Fix one number
↓
Remaining problem = Two Sum
↓
Sort the array
↓
Use left + right pointers

Think:

"Fix one, then solve Two Sum on the rest."

And the pointer rule is exactly the one you learned in Two Sum II:

sum < target → left++
sum > target → right--
sum === target → found it

For 3Sum, the target for the two remaining numbers is:

-target = -nums[i]
Why sorting is so important

Sorting gives us two things:

It makes the two-pointer movement possible.
It puts duplicates together, making duplicate removal easy.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-08-08 | 🟡 | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---
