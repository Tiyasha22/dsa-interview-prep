# Problem Name

valid anagrams leetcode-242

**Difficulty:**
Easy

**Pattern:**
Hash Map
Frequency Counting
String

**Study Day:**4
**Date:**
14th July

---

## Problem Link

https://leetcode.com/problems/valid-anagram/

## Problem Statement (in my own words)

Given two strings s and t, determine whether they are anagrams.
Two strings are anagrams if they contain exactly the same characters with exactly the same frequencies, regardless of their order.

# Step 1 — Understanding the Problem

### Inputs

Input: s = "anagram", t = "nagaram"
s = "rat", t = "car"

### Outputs

true
false

### Constraints

1 <= s.length, t.length <= 5 \* 104
s and t consist of lowercase English letters.

### Clarifying Questions

• Are the strings case-sensitive?
• Are they guaranteed to contain only lowercase English letters?
• Can they contain spaces or special characters?
• Can either string be empty?

---

# Step 2 — Brute Force

### Idea

sort them alphabetically and check if they are equal

### Why it works

Sorting rearranges both strings alphabetically.
If the sorted strings are identical, then they contain the same characters with the same frequencies.
Otherwise, they are not anagrams.

### Why it is not optimal

brute force:
time complexity is O(nlogn)
space complexity O(n) because string is immutable in JS. we HAVE TO create a new copy of the string to perform any operation.
optimal solution :
time complexity :O(n) + O(n) = O(2n) =O(n) and spce complexity is O(1) :Because the map stores characters, not the entire string.

# Step 3 — Key Observation

Instead of sorting, ask yourself:

What actually makes two strings anagrams?
Is it:
the same order? or
the same characters appearing the same number of times?

Sorting is unnecessary.
The order of characters doesn't matter.
Only the frequency of each character matters.
A HashMap allows me to store and compare character frequencies in one traversal.

---

# Step 4 — Optimal Solution

First, if the two strings have different lengths, they cannot be anagrams, so I return false.
I build a frequency map for the second string, storing how many times each character appears.
Then I iterate through the first string.
For each character:
If the character doesn't exist in the map or its frequency is already 0, I return false.
Otherwise, I decrement its frequency because I've matched one occurrence.
If I finish processing the entire string without returning false, then every character has been matched exactly once, so I return true.

---

# Step 5 — Dry Run

Walk through one example step by step.
s = "aab"
t = "aba"
{
a : 2
b : 1
}
Read 'a'
{
a : 1
b : 1
}
Read 'b'

{
a : 1
b : 0
}

Read 'a'

{
a : 0
b : 0
}

Return true
This reinforces the idea of using up characters.

# Step 6 — Complexity Analysis

**Time Complexity**
Building the frequency map requires one traversal of s.

Checking characters in t requires another traversal.

O(n) + O(n)

= O(n)
**Space Complexity**
The HashMap stores one entry for each distinct character.

For lowercase English letters, there can be at most 26 keys.

Therefore,

O(1)

## (In the general case, with an unrestricted character set, the auxiliary space is O(k), where k is the number of distinct characters.)

# Step 7 — Edge Cases

• Strings of different lengths
• Single-character strings
• Same characters in different order
• Repeated characters
• Completely different characters
• Empty strings (if allowed)

---

# Step 8 — Mistakes I Made

• I initially thought of comparing characters directly instead of their frequencies.

• I wasn't comfortable with HashMaps and frequency counting.

• I was confused about how map[s[i]] works in JavaScript.

• I initially thought map.get(indexOf(complement)) style access was needed, before understanding that the map already stores the index.

---

# Step 9 — Similar Problems

List related questions or variations.
• Find All Anagrams in a String
• Group Anagrams
• Ransom Note
• Isomorphic Strings
• Valid Palindrome

---

# Step 10 — Interview Explanation

"Since the order of characters doesn't matter, I only care about how many times each character appears. I first count the frequency of every character in one string. Then I traverse the second string and consume one occurrence of each character by decrementing its count. If a character is missing or its frequency becomes exhausted, the strings cannot be anagrams. If every character is matched successfully, the strings are anagrams."

# Recognition clues

Choose a HashMap when the problem asks:

✓ Same frequency?
✓ Count occurrences?
✓ Compare counts?
✓ Character frequency?
✓ Word frequency?
✓ Does order not matter?
✓ Need to consume or match elements?

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-14 | 🔴 | moved from progress.md on 2026-12-06 |
| 1 (Day 1 review) | 2026-12-06 | ✅ | Blank file, no hints. Plan in my words: "use a map, count s up, count t down, check zeros". Code: length check + early `return false` when a count is missing/0. Explained why no final zero-check is needed: "same length, so no count can be left over". Brute force: sort, O(n log n). |
| 2 (pen and paper) | 2026-12-08 | ✅ | Re-solved on paper, away from the laptop, no hints. |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

When two inputs need to contain the same elements with the same frequencies:

1. Count the frequency of one input.
2. Traverse the second input.
3. Decrease the frequency.
4. If a required element is missing or exhausted, return false.
5. If every element is matched exactly once, return true.

Think of the frequency map as a bag of available characters. Every character in the second string removes one character from the bag. If you ever try to remove a character that isn't available, the strings are not anagrams.
