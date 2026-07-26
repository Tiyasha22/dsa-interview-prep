# Problem Name

11. Container With Most Water
    **Difficulty:**
    Medium
    **Pattern:**

**Study Day:**
**Date:**

---

## Problem Link

https://leetcode.com/problems/container-with-most-water/description/

## Problem Statement (in my own words)

Explain the problem without copying the original statement.

---

# Step 1 — Understanding the Problem

### Inputs and Output

Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49.
Example 2:

Input: height = [1,1]
Output: 1

### Constraints

n == height.length
2 <= n <= 105
0 <= height[i] <= 104

### Clarifying Questions

If this were an interview, what questions would I ask before coding?

---

# Step 2 — Brute Force

### Idea

### Why it works

### Why it is not optimal

---

# Step 3 — Key Observation

Always move the shorter line.
Why?
Because:
Moving the taller line can never increase the limiting height.
It only decreases the width.
Moving the shorter line is the only way to possibly find a taller limiting wall.

---

# Step 4 — Optimal Solution

Explain the algorithm in plain English before writing any code.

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
