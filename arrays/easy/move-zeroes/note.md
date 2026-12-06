# Problem Name

LeetCode 283 — Move Zeroes
**Difficulty:**
easy
**Pattern:**
Two Pointers
Array
In-place
**Study Day:** day 11
**Date:**
jul22

---

## Problem Link

https://leetcode.com/problems/move-zeroes/description/

## Problem Statement (in my own words)

Given an array of integers, move every zero to the end of the array while keeping all non-zero elements in the same relative order. The array must be modified in-place without creating another array.

---

# Step 1 — Understanding the Problem

### Inputs and Output

Input:
nums = [0,1,0,3,12]

Output:
[1,3,12,0,0]

Input:
nums = [0]

Output:
[0]

### Constraints

1 <= nums.length <= 10⁴
-2³¹ <= nums[i] <= 2³¹ - 1

### Clarifying Questions

• Should the relative order of non-zero elements remain unchanged?
• Should the array be modified in-place?
• Am I allowed to use extra space?
• Can the array contain negative numbers?
• Can there be multiple consecutive zeros?

---

# Step 2 — Brute Force

### Idea

Create an empty array called result.
Traverse the original array once.
If the current element is not 0, append it to result.
After the first traversal, result contains all the non-zero elements in their original order.
Traverse the original array again.
Whenever you encounter a 0, append it to result.
Finally, copy every element from result back into nums because the problem asks us to modify the original array in-place.

### Why it works

The first pass preserves the order of all non-zero elements.
The second pass appends every zero to the end.
The final array satisfies both requirements.

### Why it is not optimal

Although the time complexity is O(n), this solution requires an additional array of size n.

The problem specifically asks us to modify the array in-place, so we should avoid using extra space if possible.

# Step 3 — Key Observation

Instead of creating another array, I can move every non-zero element toward the front of the same array.

I keep one pointer that always indicates the next position where a non-zero element should be placed.

Whenever I find a non-zero element, I swap it with the element at the write pointer and move the write pointer forward.

By the time I've traversed the array, every non-zero element has been moved to the front while preserving its order, and the zeros naturally end up at the back.

# Step 4 — Optimal Solution

Initialize a write pointer at index 0.

Traverse the array using another pointer (read).

For every element:

• If the current element is non-zero: - Swap it with the element at the write pointer. - Move the write pointer forward.

Ignore zero values.

After the traversal finishes, every non-zero element has been moved to the front in the correct order, while the zeros have automatically shifted toward the end.

---

# Step 5 — Dry Run

nums = [0,1,0,3,12]

write = 0

read = 0
0 → ignore

[0,1,0,3,12]

write = 0

---

read = 1
1 → swap nums[0] and nums[1]

[1,0,0,3,12]

write = 1

---

read = 2
0 → ignore

[1,0,0,3,12]

write = 1

---

read = 3
3 → swap nums[1] and nums[3]

[1,3,0,0,12]

write = 2

---

read = 4
12 → swap nums[2] and nums[4]

[1,3,12,0,0]

write = 3

---

# Step 6 — Complexity Analysis

**Time Complexity**
//brute force:O(2n) = O(n)
First pass → collect all non-zero elements → O(n)
Second pass → append all zeros → O(n)
Copy back to the original array (if you implement it that way) → another O(n)

Depending on the implementation, you might have:

O(2n) or O(3n)
O(n)
//optimal solution
Each element is visited exactly once.
**Space Complexity**
O(n)
//optimal sol:
O(1)

## Only two pointers are used regardless of the input size.

# Step 7 — Edge Cases

• Array contains no zeros.
• Array contains only zeros.
• Single element.
• Multiple consecutive zeros.
• Zeros already at the end.
• Negative numbers.
• Duplicate values.

---

# Step 8 — Mistakes I Made

• I initially thought the write pointer should move when I encountered a zero.
• I later realized the write pointer should move only after placing a non-zero element.
• I first thought about using an extra array before recognizing the in-place solution.

---

# Step 9 — Similar Problems

• Remove Element
• Remove Duplicates from Sorted Array
• Sort Array By Parity
• Partition Array According to Given Pivot
• Move Zeroes II (variation)

---

# Step 10 — Interview Explanation

I use two pointers.

The read pointer traverses every element in the array, while the write pointer always indicates the next position where a non-zero element should be placed.

Whenever the read pointer finds a non-zero element, I swap it with the element at the write pointer and move the write pointer forward.

Zero values are skipped.

This keeps all non-zero elements in their original order while naturally pushing zeros toward the end.

Since the array is modified directly without allocating another array, the algorithm runs in O(n) time and O(1) extra space.

# Recognition clues

Use this pattern when:

✓ The problem asks you to modify an array in-place.
✓ You need to preserve the order of certain elements.
✓ Some elements should be grouped together (non-zeros, positives, even numbers, etc.).
✓ You see phrases like "move", "partition", or "compact" an array.

## follow up questions

## Mental Model

Imagine the write pointer is filling empty seats in the front row.

The read pointer walks through the array looking for non-zero elements.

Whenever it finds one, it places it in the next available seat and moves the write pointer forward.

Zeros are ignored, so they naturally remain toward the back of the array.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-22 | ✅ | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---
