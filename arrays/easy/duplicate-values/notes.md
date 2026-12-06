# Problem Name

Contains Duplicate (LeetCode 217)
**Difficulty:**
easy
**Pattern:**

**Study Day:**3
**Date:**
13th july

---

## Problem Link

https://leetcode.com/problems/contains-duplicate/description/

## Problem Statement (in my own words)

Explain the problem without copying the original statement.
Given an integer array, determine whether any value appears more than once.

Return true as soon as a duplicate is found.
Otherwise return false after checking the entire array.

---

# Step 1 — Understanding the Problem

### Inputs

nums = [1,2,3,1]

### Outputs

true

### Constraints

1 <= nums.length <= 105
-109 <= nums[i] <= 109

### Clarifying Questions

If this were an interview, what questions would I ask before coding?

---

# Step 2 — Brute Force

### Idea

For every element,
compare it with every other element.

### Why it works

Every possible pair is examined.

If any two elements are equal, a duplicate exists.

### Why it is not optimal

The same elements are compared repeatedly.

For every element, I search through the remaining array even though I only need to know whether I've already seen the value before.

# Step 3 — Key Observation

Instead of comparing the current element with every other element, I only need to know whether I have already encountered it.

A Set allows O(1) average lookup, so I can remember previously seen values while traversing the array once.

# Step 4 — Optimal Solution

Explain the algorithm in plain English before writing any code.
I'll iterate through the array once. For each number, I'll check whether I've already seen it. If I have, I'll immediately return true. Otherwise, I'll remember it and continue. If I finish the entire array without finding a duplicate, I'll return false.

---

# Step 5 — Dry Run

nums = [5, 1, 4, 1]
| Current Number | Seen Before? | Set After | Return |
| -------------- | ------------ | --------- | ------ |
| 5 | No | {5} | - |
| 1 | No | {5,1} | - |
| 4 | No | {5,1,4} | - |
| 1 | Yes | {5,1,4} | true |

---

# Step 6 — Complexity Analysis

Brute Force

Time : O(n²)

Space : O(1)
Time : O(n)

Space : O(n)

---

# Step 7 — Edge Cases

• Empty array

• Single element

• Duplicate at the beginning

• Duplicate at the end

• All elements identical

• All elements unique

# Step 8 — Mistakes I Made

• I added elements to the Set before checking for duplicates.

• I initially checked the Set only after finishing the loop.

• I learned that the check must happen before inserting the current element.

---

# Step 9 — Similar Problems

• Number of Good Pairs

• Two Sum

• Happy Number

• Longest Consecutive Sequence

• Valid Sudoku

---

# Step 10 — Interview Explanation

The set stores all the elements I've seen so far. Before adding the current element, I check whether it already exists in the set. If it does, that means I've encountered this value before, so it's a duplicate and I can immediately return true. If it doesn't exist, I add it to the set so future elements can be compared against it.

# Recognition clues

# Set

A Set answers whether we've seen an element before.
If we encounter an element that's already in the set, we know it's a duplicate.

use Set if the answer to these questions is a yes
Does this element exist?
Have I seen it before?
Is there a duplicate?
Is this unique?
I only care about presence, not count.

use a HashMap when the ans to the following ques is a yes.
How many times does it appear?
What's the most frequent element?
What's the frequency of each value?
Which indices have I seen?
• I need to store additional data.

## Pattern Learned

Maintain information while traversing.

Ask:
"What information will help me answer future questions without reprocessing previous elements?"

Sometimes that information is:

- a running sum
- a Set
- a Hash Map
- a Stack
- a Queue
- a Prefix Sum

Choosing what to remember often determines the optimal solution.

## Interview Follow-up

Could this problem be solved without extra space?

What would happen if the input were sorted?

Would my solution still work for a stream of numbers?

Can I stop early?

Can I explain why my data structure is appropriate?

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-13 | 🟡 | moved from progress.md on 2026-12-06 |
