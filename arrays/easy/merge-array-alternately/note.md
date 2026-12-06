# Problem Name

1768. Merge Strings Alternately

**Difficulty:**
Easy

**Pattern:**
Two Pointers
String Traversal
**Study Day:**

**Date:**
21st July

---

## Problem Link

https://leetcode.com/problems/merge-strings-alternately/description/

## Problem Statement (in my own words)

Given two strings,Create a new string by taking one character from the first string, then one from the second string, alternating between them.
If one string is longer than the other, append the remaining characters at the end.

---

# Step 1 — Understanding the Problem

### Inputs and Output

Example 1:

Input: word1 = "abc", word2 = "pqr"
Output: "apbqcr"
Explanation: The merged string will be merged as so:
word1: a b c
word2: p q r
merged: a p b q c r
Example 2:

Input: word1 = "ab", word2 = "pqrs"
Output: "apbqrs"
Explanation: Notice that as word2 is longer, "rs" is appended to the end.
word1: a b
word2: p q r s
merged: a p b q r s
Example 3:

Input: word1 = "abcd", word2 = "pq"
Output: "apbqcd"
Explanation: Notice that as word1 is longer, "cd" is appended to the end.
word1: a b c d
word2: p q
merged: a p b q c d

### Constraints

1 <= word1.length, word2.length <= 100
word1 and word2 consist of lowercase English letters.

### Clarifying Questions

If this were an interview, what questions would I ask before coding?

---

# Step 2 — Brute Force

### Idea

I'll create an empty string (or array).

Then I'll iterate from index 0 until both strings are exhausted.

During each iteration, I'll append one character from word1 (if it exists), then one character from word2 (if it exists).

Finally, I'll return the merged string.

Why it works
By visiting the same index in both strings during each iteration, the characters are added in alternating order. If one st

### Why it works

By visiting the same index in both strings during each iteration, the characters are added in alternating order. If one string finishes first, the remaining characters from the longer string are appended.

### Why it is not optimal

There is no significantly better approach.

Every character must appear in the output, so every character has to be visited at least once.

This solution is already optimal.

# Step 3 — Key Observation

Instead of processing one string completely before the other, I can process both strings simultaneously using the same index.

For each position:

• Add the character from word1 if it exists.
• Add the character from word2 if it exists.
This naturally produces the required alternating order while correctly handling strings of different lengths.

# Step 4 — Optimal Solution

Create an empty string called merged and initialize an index i = 0.

While at least one of the strings still has characters left:

• If i is a valid index in word1, append word1[i] to merged.
• If i is a valid index in word2, append word2[i] to merged.
• Increment i.

When both strings have been completely traversed, return merged.

# Step 5 — Dry Run

word1 = a b
word2 = p q r s

i=0 → ap
i=1 → apbq
i=2 → apbqr
i=3 → apbqrs

# Step 6 — Complexity Analysis

**Time Complexity**
O(n)
We iterate once using a single index i. In each iteration, we perform at most two constant-time operations (one check for word1 and one for word2). Since i goes from 0 to the length of the longer string, the total time is proportional to the total number of characters.
O(max(m, n))

where:

m = word1.length
n = word2.length

Since every character from both strings is appended exactly once, you'll also commonly see it written as:

O(m + n)
**Space Complexity**
The merged string (or array) stores all characters from both strings.

So:

O(m + n)

where:

m = word1.length
n = word2.length

---

# Step 7 — Edge Cases

• Both strings have the same length.
• word1 is longer than word2.
• word2 is longer than word1.
• One string has only one character.
• Both strings have one character.
• Strings contain repeated characters.

---

# Step 8 — Mistakes I Made

• I initially thought of using two separate loops, but that wouldn't alternate the characters.
• I incremented the index twice in one iteration, causing characters to be skipped.
• I initially forgot to handle the remaining characters after one string ended.
• I wasn't sure whether to use a string or an array for the result.

---

# Step 9 — Similar Problems

Merge Sorted Array
Reverse String
Reverse Words in a String
Reverse Vowels of a String
Merge Two Sorted Lists

---

# Step 10 — Interview Explanation

I use one index to traverse both strings simultaneously.

At each iteration, I append the current character from word1 if the index is valid, then append the current character from word2 if the index is valid.

I continue until both strings are fully traversed.

This ensures that characters are merged alternately while naturally handling strings of different lengths.

Since every character is processed exactly once, the algorithm runs in O(m + n) time and uses O(m + n) space for the output.

# Recognition clues

Use this pattern when:

✓ You need to traverse two sequences simultaneously.
✓ The output depends on corresponding positions in both inputs.
✓ One input may finish before the other.
✓ You need to merge two sequences while preserving the order within each.

## follow up questions

## Mental Model

Imagine two queues of people standing side by side.

You invite one person from the first queue, then one from the second queue.

If one queue becomes empty, you simply invite everyone remaining from the other queue.

The order within each queue is never disturbed.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-21 | ✅ | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---
