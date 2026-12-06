# Problem Name

LeetCode 125 — Valid Palindrome II

**Difficulty:**
Easy

**Pattern:**

Two Pointers
Greedy
String

**Study Day:**
12
**Date:**
23rd July

---

## Problem Link

---

## Problem Statement (in my own words)

Given a string s, determine whether it can become a palindrome after deleting at most one character. Return true if it's possible; otherwise, return false.

The important phrase is "at most one", which means:

Delete 0 characters ✅
Delete 1 character ✅
Delete 2 or more characters ❌

# Step 1 — Understanding the Problem

### Inputs and Output

Example 1:

Input: s = "aba"
Output: true
Example 2:

Input: s = "abca"
Output: true
Explanation: You could delete the character 'c'.
Example 3:

Input: s = "abc"
Output: false

### Constraints

1 <= s.length <= 105
s consists of lowercase English letters.

### Clarifying Questions

• Can I delete at most one character or exactly one?
• Are uppercase and lowercase letters treated differently?
• Will the string contain only lowercase English letters?
• Should I modify the original string?

---

# Step 2 — Brute Force

### Idea

Try deleting every character in the string one by one.

For each deletion:
• Create a new string without that character.
• Check whether the new string is a palindrome.

If any of those strings is a palindrome, return true.

If none are palindromes, return false.

Also remember that the original string itself might already be a palindrome.

### Why it works

If deleting one character can make the string a palindrome, then one of the n possible deletions will produce a valid palindrome.

Checking every possibility guarantees that we won't miss the correct answer.

### Why it is not optimal

We create a new string for every possible deletion.

For each new string, we check whether it is a palindrome.

This results in repeatedly scanning almost the entire string.

Time Complexity: O(n²)
Space Complexity: O(n)

---

# Step 3 — Key Observation

I don't need to try deleting every character.

While comparing characters from both ends, all characters before the first mismatch have already been verified.

If one deletion can fix the string, it must be one of the two mismatched characters.

So at the first mismatch, I only need to check:

• Skip the left character.
• Skip the right character.

## If either remaining substring is a palindrome, the answer is true.

# Step 4 — Optimal Solution

Start with two pointers:

left at the beginning.
right at the end.

While left < right:

• If the characters match, move both pointers inward.

• If they don't match, try the only two possible deletions: - Check whether the substring after skipping the left character is a palindrome. - Check whether the substring after skipping the right character is a palindrome.

If either check returns true, return true.

If neither works, return false.

If the entire string is traversed without any mismatch, return true.

---

# Step 5 — Dry Run

s = "abca"
left = 0
right = 3

a == a
move both

left = 1
right = 2

b != c

Try deleting b:

check "aca"
✓ palindrome

Return true

# Step 6 — Complexity Analysis

**Time Complexity**
O(n)
**Space Complexity**
O(1)

---

# Step 7 — Edge Cases

• String is already a palindrome.
• String becomes a palindrome after deleting one character.
• Cannot become a palindrome even after one deletion.
• Two-character string.
• Single-character string.
• Repeated characters.

---

# Step 8 — Mistakes I Made

• I initially thought deleting the left mismatched character would always work.
• I later realized I must try both possibilities.
• I wasn't sure how to use a helper function.
• I forgot to return true after finishing the main loop.

---

# Step 9 — Similar Problems

• Valid Palindrome
• Reverse String
• Valid Palindrome III
• Longest Palindromic Substring
• Palindrome Number

---

# Step 10 — Interview Explanation

I use two pointers starting from both ends of the string.
As long as the characters match, I move both pointers inward.
At the first mismatch, I know that if one deletion can make the string a palindrome, the deleted character must be one of the two mismatched characters.
So I check both possibilities using a helper function that verifies whether a substring is a palindrome.
If either check succeeds, I return true.
Otherwise, I return false.

# Recognition clues

Use Two Pointers when:

✓ Comparing characters from both ends.
✓ Checking whether a string is a palindrome.
✓ You're allowed to remove or skip a small number of characters.
✓ You want O(1) extra space.

## follow up questions

## Mental Model

Imagine two people reading a word from opposite ends.
As long as they read the same letter, they continue walking toward each other.
When they disagree for the first time, they each get one chance to say,
"Let's pretend my letter wasn't there."
If either choice lets them continue matching all the way to the middle, the string can become a palindrome.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-23 | ✅ | moved from progress.md on 2026-12-06 |
