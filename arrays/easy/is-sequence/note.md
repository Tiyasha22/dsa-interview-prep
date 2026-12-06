# Problem Name

LeetCode 392 — Is Subsequence
**Difficulty:**
easy

**Pattern:**
Two Pointers
String

**Study Day:**11
**Date:**
22nd july

---

## Problem Link

## http://leetcode.com/problems/is-subsequence/description/

## Problem Statement (in my own words)

Given two strings s and t, determine whether s is a subsequence of t.
A subsequence is formed by deleting some (or no) characters from t without changing the order of the remaining characters.

---

# Step 1 — Understanding the Problem

### Inputs and Output

Example 1:

Input: s = "abc", t = "ahbgdc"
Output: true
Example 2:

Input: s = "axc", t = "ahbgdc"
Output: false

### Constraints

0 <= s.length <= 100
0 <= t.length <= 104
s and t consist only of lowercase English letters.

### Clarifying Questions

• Is an empty string considered a subsequence?
• Are the strings case-sensitive?
• Can I use extra space if needed?
• Can the strings contain characters other than lowercase letters?

---

# Step 2 — Brute Force

### Idea

Start from the first character of s.

For every character in s, scan through t from the current position until the character is found.

If a character is found, continue searching for the next character of s starting after that position.

If any character cannot be found before reaching the end of t, return false.

If every character in s is matched, return true.

### Why it works

It checks every character of s in order and ensures that each one appears later in t while preserving the relative order.

### Why it is not optimal

For every character in s, we may scan a large portion of t again.
Although this still works within the given constraints, we can solve the problem more cleanly using two pointers that traverse both strings only once.

# Step 3 — Key Observation

I don't need to compare every character with every other character.
I only need to keep track of the next character I'm looking for in s while scanning through t exactly once.
Whenever I find a match, I move to the next character in s.
This naturally leads to using two pointers.

---

# Step 4 — Optimal Solution

Create two pointers:
i for s
j for t
While neither pointer has reached the end of its string:
If s[i] == t[j], we've matched one character:
Move both pointers.
Otherwise:
Move only j to keep searching in t.
After the loop:
If i == s.length, return true.
Otherwise, return false.

---

# Step 5 — Dry Run

s = "abc"
t = "ahbgdc"
i = 0, j = 0
a == a → i=1, j=1
b != h → j=2
b == b → i=2, j=3
c != g → j=4
c != d → j=5
c == c → i=3, j=6
i == s.length ✅
return true

---

# Step 6 — Complexity Analysis

**Time Complexity**
O(m + n)

m = s.length
n = t.length
**Space Complexity**
O(1)

---

# Step 7 — Edge Cases

• s is an empty string.
• t is an empty string.
• Both strings are empty.
• s is longer than t.
• Every character matches.
• No characters match.
• Repeated characters.

---

# Step 8 — Mistakes I Made

• I initially thought a subsequence only required the same characters.
• I later realized the relative order of the characters must also be preserved.
• I first considered using a HashMap before recognizing that a HashMap cannot preserve ordering information.

---

# Step 9 — Similar Problems

• Valid Palindrome
• Backspace String Compare
• Long Pressed Name
• Delete Operation for Two Strings
• Minimum Window Subsequence

---

# Step 10 — Interview Explanation

I use two pointers.
The first pointer traverses s, and the second pointer traverses t.
Whenever the current characters match, I move both pointers because I've successfully matched one character from s.
If they don't match, I move only the pointer in t because I still need to find the current character of s.
If I reach the end of s, it means every character has been matched in the correct order, so s is a subsequence of t.
Otherwise, I return false.

# Recognition clues

Use Two Pointers when:

✓ One sequence must appear inside another.
✓ The relative order of elements matters.
✓ You're scanning two sorted sequences or two strings simultaneously.
✓ The problem mentions "subsequence", "in order", or "preserve order".

## follow up questions

Suppose there are billions of different s strings, and t stays the same.Would your current algorithm still be the best?

The answer is no.
In that scenario, we preprocess t (using a HashMap of character → sorted indices) and then use binary search for each query.

## Mental Model

Think of t as a book and s as a shopping list.
Your finger (j) scans through the book from left to right.
Your shopping list pointer (i) only moves when you find the item you're looking for.
You never go backwards in the book.
If you finish the shopping list, you're done.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-22 | ✅ | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---
