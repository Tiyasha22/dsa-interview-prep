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

Given an array where each element represents the height of a vertical line, choose any two lines to form a container that can hold the maximum amount of water.
The amount of water depends on the shorter of the two lines and the distance between them.
Return the maximum area possible.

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

• Can the array contain duplicate heights?
• Can heights be zero?
• Do I return the area or the indices of the lines?
• Is there always at least two lines?

---

# Step 2 — Brute Force

### Idea

Check every possible pair of lines.

For every pair:

• Calculate the width.
• Calculate the shorter height.
• Compute the area.
• Keep track of the maximum area found.

Return the maximum area after checking all pairs.

### Why it works

Since every possible pair is examined, the maximum area is guaranteed to be found.

### Why it is not optimal

Most pairs can never produce the maximum area, but we still calculate them.

The brute force solution ignores the fact that we can eliminate many impossible pairs without checking them.

Time Complexity: O(n²)
Space Complexity: O(1)

---

# Step 3 — Key Observation

Always move the shorter line.
Why?
Because:
Moving the taller line can never increase the limiting height.
It only decreases the width.
Moving the shorter line is the only way to possibly find a taller limiting wall.

---

## Why this pattern is optimal

The array doesn't need to be sorted, but every time we move a pointer, the width decreases. Since the shorter wall limits the area, moving the taller wall can never produce a better result because the limiting height stays the same while the width becomes smaller. Therefore, the only move that might increase the area is moving the pointer at the shorter wall.

# Step 4 — Optimal Solution

Place one pointer at the beginning of the array and another at the end.

Initialize maxArea to 0.

While the pointers haven't crossed:

• Calculate the width as right - left.
• Calculate the limiting height as min(height[left], height[right]).
• Compute the current area.
• Update maxArea if the current area is larger.
• Move the pointer pointing to the shorter line because only that move can potentially increase the limiting height.

When the pointers meet, return maxArea.

# Step 5 — Dry Run

height = [1,8,6,2,5,4,8,3,7]

left = 0
right = 8

Area = (8 - 0) × min(1,7)
= 8 × 1
= 8

maxArea = 8

1 < 7
Move left

---

left = 1
right = 8

Area = (8 - 1) × min(8,7)
= 7 × 7
= 49

maxArea = 49

7 < 8
Move right

---

Continue until left >= right.

Return 49.

---

# Step 6 — Complexity Analysis

**Time Complexity**
O(n)

Each pointer moves only toward the center.

Since each pointer visits each index at most once, the total number of pointer movements is linear.
**Space Complexity**
O(1)

## Only a few variables are used regardless of the input size.

# Step 7 — Edge Cases

• Two lines only
• Both heights equal
• Heights containing 0
• Duplicate heights
• Maximum area formed by the first and last lines
• Maximum area formed by two inner lines

---

# Step 8 — Mistakes I Made

• Initially, I thought finding the two tallest lines would always give the maximum area.
• I didn't immediately understand why moving the shorter pointer is always the correct choice.
• I learned that the shorter line limits the water level, so moving the taller line cannot increase the area.

---

# Step 9 — Similar Problems

• Two Sum II
• Trapping Rain Water
• Valid Palindrome
• Move Zeroes
• Squares of a Sorted Array

---

# Step 10 — Interview Explanation

I place two pointers at the two ends of the array because that gives me the maximum possible width.

I initialize a variable maxArea to 0.

While left < right:

I calculate the width as right - left.
I calculate the height as min(height[left], height[right]) because the shorter wall limits how much water the container can hold.
I calculate the current area as width × height.
I update maxArea if the current area is larger.
Finally, I move the pointer pointing to the shorter wall, because moving the taller wall cannot increase the area—the shorter wall would still be the limiting factor while the width decreases.

I repeat this until the pointers meet, then return maxArea.

# Recognition clues

✓ Two ends of an array
✓ Maximize or minimize something
✓ Width depends on distance between indices
✓ Limiting factor is the smaller of two values
✓ O(1) extra space
✓ Need to eliminate impossible pairs greedily

## follow up questions

• Why is moving the shorter pointer always correct?
• Can this be solved using brute force?
• What if the heights were not stored in an array?
• What changes if we want the indices instead of the area?

## Mental Model

Imagine two walls holding water.

The shorter wall is leaking.

Making the taller wall taller doesn't stop the leak.

The only hope of holding more water is to replace the shorter wall with a taller one.

So always move the leaking wall.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-24 | 🔴 | moved from progress.md on 2026-12-06 |
| 1 (re-solve) | 2026-12-08 → 12-09 | 🟡 | Code solved on paper on 12-08, no hints; typed up 12-09 (`resolve-1.js`), correct, with width/area inside the loop. Reasoning: "the shorter line is the limiting line" ✅; the proof for why moving the taller line can't help needed a nudge, then: "height stays at most 1, width shrinks, so area can't beat 8". Second, clearer explanation (in my words): "If we move the taller wall inwards, the width decreases while the limiting height is not increasing, so the area does not improve … we are only eliminating the pairs that mathematically cannot produce a better area." On 12-07 I didn't remember the problem statement at all. |
| 2 (Two Pointers block, Medium 3) | 2026-12-26 | 🟡 | Blank file, code correct first time (`resolve-2.js`). But coded before giving the reasoning; when asked: brute force "every pair O(n²)" ✅, then "shorter wall limits area, moving taller can't help, O(n) O(1)" (claim without the why) → after a prompt: "width shrinks, height can't go above the shorter wall" ✅. Next time: say the 3 sentences before coding. |
