# Problem Name

344. Reverse String

**Difficulty:**
Easy
**Pattern:**
Two Pointers
In-place Swapping
Array
**Study Day:** 8
**Date:**
july 21

---

## Problem Link

https://leetcode.com/problems/reverse-string/description/

## Problem Statement (in my own words)

Given an array of characters, reverse the array in-place without using extra space for another array.

# Step 1 — Understanding the Problem

### Inputs and output

Input: s = ["h","e","l","l","o"]
Output: ["o","l","l","e","h"]

### Constraints

1 <= s.length <= 105
s[i] is a printable ascii character.

### Clarifying Questions

• Should I modify the input array or return a new one?
• Am I allowed to use extra space?
• Can the array contain duplicate characters?
• Can it contain spaces or special characters?

---

# Step 2 — Brute Force

### Idea

I'll create an empty string (or array). Then I'll traverse the input from the last character to the first and append each character to the new string. Finally, I'll return the reversed string.
Algo:
Create an empty array.
Traverse the original array from the last index to the first.
Push every character into the new array.
Copy every element from the new array back into the original array.

Why the last step?
Because the problem asks us to modify the original array instead of returning a new one.

### Why it works

Traversing the array from the last index to the first naturally produces the characters in reverse order. Copying those characters back into the original array gives the required result.

### Why it is not optimal

This solution requires another array of size n.

The interviewer specifically asks for an in-place solution, so we should avoid using extra space.

# Step 3 — Key Observation

I don't need another array.
The first and last characters simply need to exchange places.
Then the second and second-last characters exchange places.
Repeating this process until the pointers meet reverses the array in-place.

---

# Step 4 — Optimal Solution

Create two pointers.

left starts at index 0.

right starts at the last index.

While left < right:

• Swap s[left] and s[right].
• Increment left.
• Decrement right.

When the pointers meet or cross, every pair has been swapped and the array is reversed.

---

# Step 5 — Dry Run

Input:

["h","e","l","l","o"]

Initially:

left = 0
right = 4

[h, e, l, l, o]
↑ ↑
Iteration 1

Swap:

o e l l h

Move pointers:

left = 1
right = 3

[o, e, l, l, h]
↑ ↑
Iteration 2

Swap:

o l l e h

Move pointers:

left = 2
right = 2

[o, l, l, e, h]
↑

Now,

left == right

The middle element is already in the correct place.
So we stop.

Final answer:

[o, l, l, e, h]
Why do we stop at left < right?
Let's think about an odd-length array:

a b c d e
↑

Eventually,
left == right

Both pointers point to the middle element.
Swapping it with itself changes nothing.
For an even-length array:

a b c d

Eventually,

left = 2
right = 1

The pointers have crossed.
That means every pair has already been swapped.
So the loop condition is:
while (left < right)

---

# Step 6 — Complexity Analysis

**Time Complexity**
//Brute force:
First traversal → O(n)
Copy back → O(n)
Overall:
O(n)
optinal:O(n)

**Space Complexity**
brute force:O(n) since we created another array of size n
optimal:Space: O(1)

---

# Step 7 — Edge Cases

• Single character
• Even-length array
• Odd-length array
• Duplicate characters
• Array containing spaces
• Empty array (if allowed)

---

# Step 8 — Mistakes I Made

• I initially treated the input as a string instead of an array.
• I started the loop at s.length + 1 instead of s.length - 1.
• I used += instead of push() while building the reversed array.
• I forgot that the problem requires modifying the original array instead of returning a new one.

---

# Step 9 — Similar Problems

Valid Palindrome
Reverse Words in a String
Reverse Vowels of a String
Merge Strings Alternately
Reverse Linked List

---

# Step 10 — Interview Explanation

I place one pointer at the beginning of the array and another at the end.

In each iteration, I swap the characters at those positions and move both pointers toward the center.

When the pointers meet or cross, every pair has been swapped exactly once, so the array is completely reversed.

This visits each character at most once, giving O(n) time complexity and O(1) extra space.

# Recognition clues

Use Two Pointers when:

✓ You need to compare or swap elements from opposite ends.
✓ The problem asks for an in-place solution.
✓ The array or string needs to be reversed.
✓ You want O(1) extra space.

## follow up questions

QUESTION : Why is the complexity O(n) and not O(n^2)
Although I'm using two pointers, I'm not traversing the array twice. Both pointers move toward the center, and each element is visited at most once. Since the total number of pointer movements is proportional to the size of the array, the time complexity is O(n).

## Mental Model

Imagine two people standing at opposite ends of a line of cards.

Each time they meet, they exchange the cards they're holding.

Then both take one step toward the center.

When they meet or cross each other, every card has reached its mirror position.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-21 | ✅ | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---
