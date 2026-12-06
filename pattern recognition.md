# How to discover a pattern (the coaching workflow)

The pattern is never announced up front. Before naming it, answer these **one at a time**:

1. What is the problem asking me to maintain or calculate?
2. What makes the brute force inefficient (what work is repeated)?
3. Is it about a **contiguous range**, a **pair**, a **frequency**, an **ordering**, or a **traversal**?
4. What information do I need to **remember** while processing the input?
5. Which operations happen **repeatedly** (lookup, min/max, insert/remove at the ends, "next greater")?
6. What makes a particular data structure or algorithm suitable for those operations?

**Hints, if needed:** 1 small nudge → 2 the relevant observation → 3 the general pattern → 4 the key implementation idea. The full solution comes only on request after a genuine attempt.

**After each problem:** add its clues, mental model and questions to the pattern's section below, in my own words. A new pattern gets a new section (Recognition Clues · Problems Solved · Mental Models · Questions to Ask).

---

# Two Pointers

## Recognition Clues

| Clue in the problem              | Think...                    |
| -------------------------------- | --------------------------- |
| Compare both ends                | Two pointers                |
| Reverse in-place                 | Two pointers                |
| Palindrome                       | Two pointers                |
| Sorted array, find pair          | Two pointers                |
| Sorted array + target sum        | Two pointers                |
| Find triplets with target sum    | Sort + Two pointers         |
| Merge two sequences              | Two pointers                |
| Move elements in-place           | Read + Write pointers       |
| Subsequence                      | Read pointer + Scan pointer |
| Remove/skip at most k characters | Two pointers                |
| Keep O(1) extra space            | Two pointers may help       |

## Problems Solved

✅ Valid Palindrome
✅ Reverse String
✅ Merge Strings Alternately
✅ Move Zeroes
✅ Is Subsequence
✅ Valid Palindrome II
🟡 Two Sum II
🔴 Container With Most Water
🟢 3Sum

## Mental Models

- Two people walking toward each other.
- Read from both ends.
- One pointer scans, the other waits for a match.
- Read pointer + Write pointer → Move Zeroes.
- If the array is sorted, use the order to decide which pointer moves.
- **3Sum:** Fix one number → turn the remaining problem into Two Sum.
- **Container:** Move the shorter wall because it limits the area.
- **Two Sum II:** Small sum → move left; large sum → move right.

## Questions to Ask

□ Can I solve this from both ends?
□ Is the array/string sorted?
□ Does sorting give me useful information?
□ Do I need to preserve order?
□ Can one pointer read while another writes?
□ Can I avoid extra space?
□ Is there a fixed element + a remaining pair?
□ Does one pointer movement let me eliminate possibilities?

---

# HashMap

## Recognition Clues

| Clue in the problem                                    | Think...          |
| ------------------------------------------------------ | ----------------- |
| Need fast lookup                                       | HashMap           |
| Find complement                                        | HashMap           |
| Count frequency                                        | Frequency Map     |
| Detect duplicates                                      | HashSet / HashMap |
| Check if an element already exists                     | HashSet / HashMap |
| Group by value                                         | HashMap           |
| Character frequency                                    | Frequency Map     |
| Anagrams                                               | Frequency Map     |
| Store previously seen values                           | HashMap           |
| Each element can be used only once + duplicates matter | Frequency Map     |

## Problems Solved

🟢 Two Sum
🟢 Valid Anagram
🟢 Contains Duplicate
🔴 Number of Good Pairs
🟢 Max Number of K-Sum Pairs

## Mental Models

- **"Have I seen this before?"**
- **"What information should I remember?"**
- Key → Information.
- Trade space for faster lookup.
- **Complement:** `target - current`.
- **Frequency:** Key → Number of times seen.
- **K-Sum Pairs:** Current number asks, _"Is my complement waiting?"_
- When a pair is used, decrease the complement's frequency so the same occurrence cannot be reused.

## Questions to Ask

□ Do I need O(1) lookup?
□ Am I looking for complements?
□ Do I need frequencies?
□ Have I seen this element before?
□ Do duplicates matter?
□ Can I store information instead of searching repeatedly?
□ Does each element have to be used only once?
□ Do I need to remember something about previously seen elements?

---

# New Pattern — Sliding Window

## Recognition Clues

| Clue in the problem                       | Think...                     |
| ----------------------------------------- | ---------------------------- |
| Contiguous substring                      | Sliding Window               |
| Contiguous subarray                       | Sliding Window               |
| Longest substring satisfying a condition  | Sliding Window               |
| Shortest substring satisfying a condition | Sliding Window               |
| Maximum/minimum over a contiguous range   | Sliding Window               |
| "Without repeating"                       | Sliding Window + Set/HashMap |
| "At most K"                               | Sliding Window               |
| "At least K"                              | Sliding Window               |
| Expand and shrink a valid range           | Sliding Window               |

## Questions to Ask

□ Does the problem involve a **contiguous** section?
□ Am I looking for the longest/shortest valid range?
□ Can I expand the right side and shrink the left side?
□ What condition makes my window valid or invalid?
□ What information do I need to maintain inside the window?
