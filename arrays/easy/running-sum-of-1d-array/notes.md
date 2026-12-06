# Problem Name : RUNNING SUM OF 1D ARRAY

**Difficulty:** Easy

**Pattern:**

    - Array
    - Prefix Sum (Running Sum)
    - Traversal
    - In-place Update (Follow-up)

**Study Day:** Day-2
**Date:** july 12,2026

---

## Problem Link

https://leetcode.com/problems/running-sum-of-1d-array/description/

---

## Problem Statement (in my own words)

Given an array nums, return an array where each element at index i is the sum of all elements from index 0 to i (inclusive).

---

# Step 1 — Understanding the Problem

### Inputs

nums = [1,2,3,4]

### Outputs

[1,3,6,10]

### Constraints

1 <= nums.length <= 1000
-10^6 <= nums[i] <= 10^6

### Clarifying Questions

_If this were an interview, what questions would I ask before coding?_

- Can the input array be empty?
- Can the array contain negative numbers?
- Are duplicate values allowed?
- Should I return a new array, or modify the input array in-place?
- Are there any constraints on the size of the array?
- Is there an expected time or space complexity?

---

# Step 2 — Brute Force

### Idea

For every index, I'll sum everything from 0 to i.

### Why it works

Each running sum depends only on the previous running sum and the current element.After computing arr[i-1], we already know the sum from index 0 to i-1. Therefore, to compute arr[i], we only need to add nums[i].Since every element is processed exactly once, the algorithm correctly computes the running sum for every index.

### Complexity:

i will have to run an inner loop for each element

### Why it is not optimal

arr[1] already stores the sum from 0 to 1.To get the next running sum, I only need to add the current number.

##

# Step 3 — Key Observation

What insight helped transition from the brute force approach to the optimized solution?

While calculating the running sum, I'm repeatedly adding the same elements.
Instead of recalculating the sum from index 0 to i every time, I can reuse the previous running sum and simply add the current element.

_arr[i] = arr[i - 1] + nums[i]_

---

# Step 4 — Optimal Solution

Explain the algorithm in plain English before writing any code.
Loop Invariant:
Before processing index i, arr[i-1] already stores the sum of all elements from index 0 to i-1.

---

# Step 5 — Dry Run

Walk through one example step by step.
nums = [1, 2, 3, 4]
runningSum = [1, 3, 6, 10]
arr = []
arr[0]=nums[0]=1;
now arr=[1]
for i=1 and <nums.length
arr[i]=arr[i-1]+nums[i]
for iterations:
arr[1]=arr[0]+nums[1]=1+2=3
arr[2]=arr[1]+nums[2]=3+3=6
arr[3]=arr[2]+nums[2]=6+4=10

---

# Step 6 — Complexity Analysis

**Time Complexity & Space Complexity**
brute force:Time Complexity

1 + 2 + 3 + ... + n

= n(n+1)/2

= O(n²)

Space Complexity

O(n)

FOR CREATING A NEW ARRAY:
Time Complexity

O(n)

One traversal.
Constant work per iteration.

Space Complexity

O(n)

FOR IN-PLACE:
Time Complexity

O(n)

Space Complexity

O(1)

# Step 7 — Edge Cases

• Array with one element
• Negative numbers
• All zeros
• Mixture of positive and negative values

---

# Step 8 — Mistakes I Made

I initially suggested using an inner loop to calculate each element. but that only led to resumming the elements.

---

# Step 9 — Similar Problems

• Prefix Sum
• Range Sum Query
• Find Pivot Index
• Find the Highest Altitude
• Left and Right Sum Differences

---

# Step 10 — Interview Explanation

Each position in the output represents the sum of all elements from index 0 to i. Since the previous output already stores the sum up to i-1, I don't need to calculate it again. I simply add the current element to the previous running sum.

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
| First solve | 2026-07-12 | 🟡 | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

## Recognition Clues

Output depends on previous elements.
One traversal is enough.
No searching or sorting.
You maintain a running value.

## Useful Tricks

• Whenever each answer depends on the previous answer, look for a recurrence.

• Ask:
"What work am I repeating?"

• Before creating another array, ask:
"Can I modify the input instead?"

## Interview fOllow-up:

Can the solution be done in-place?

Yes.

If modifying the input array is allowed,

nums[i] = nums[i] + nums[i-1]

Space becomes O(1).
