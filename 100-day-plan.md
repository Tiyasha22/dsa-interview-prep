# 100-Day DSA Plan 🇳🇱

**Goal:** to become **independently capable of solving unfamiliar medium problems** (and explaining them) in coding interviews at product companies in the Netherlands.
This plan optimises for understanding, retention and pattern recognition, **not** for the number of problems completed. Recognising one pattern across five variations is worth more than five unrelated problems done superficially.

- **Start:** Day 1 = Sun 6 Dec 2026. Dates are **targets**: if a problem needs another session, it carries forward and the dates move with it. The order matters more than the date.
- **Daily budget:** about **90–120 min**, split into as many short sessions as the day allows. No fixed time of day.
- **Per study day:** **one primary problem** + a flexible second slot (Section 1).
- **Tracking:** [`progress.md`](progress.md) (4 columns). Every problem has its own folder with [`notes.md`](notes.md) (the template), its solution and its Revision Log.

---

## 1. How a study day works

**Priority order** (do them in this order; stop when the budget runs out):

1. **Next-day revision (≤ 20 min):** re-solve **yesterday's primary** from a blank file (Section 4).
2. **The primary problem:** the one thing that must get real attention today.
3. **The flexible slot**, only if there's time and energy left. Pick **one**:
   - the day's **pattern partner** (a related problem, listed in the schedule)
   - a **due revision** (the schedule suggests the ~7-day one)
   - a **variation** of the primary (e.g. "what if the input were sorted / streamed / had duplicates?")
   - a **Python translation** of a problem already solved in JavaScript (Section 3)
   - on an easy day, an extra new problem (partner or bonus)

If the primary takes the whole budget, that's a good day, not a day behind. Never do the flexible slot at the expense of understanding the primary.

**The primary problem in four blocks** (each can be its own sitting):

| Block | What happens |
| --- | --- |
| **1. Understand** | Read it carefully · restate it in my own words · input, output, constraints · clarifying questions · work through examples by hand |
| **2. Reason** | Brute force · why it's too slow · the key observation · recognise the pattern (Section 2) · explain the optimal approach out loud **before** coding |
| **3. Implement** | Write the JavaScript solution independently · dry run · test normal and edge cases · time and space complexity |
| **4. Consolidate** | Explain it as in an interview (2–3 min) · record my own mistakes and misconceptions · recognition clues → `pattern recognition.md` · update `progress.md` |

**Pre-run checklist** (from my own recurring bugs): Is every `return` in the right place? Is everything that depends on the pointers recalculated *inside* the loop? Does every pointer move in every branch? Map or Set: `get`/`set`/`has` vs `add`/`has`, and `(map.get(k) || 0) + 1` with the brackets.

**Carry-forward rule:** an unfinished problem continues in the next session from the block where it stopped. Tomorrow's primary waits; nothing is rushed to "finish the day".

---

## 2. Discovering the pattern (how coaching works)

The pattern is **never announced up front**. It gets discovered through questions, **one at a time**:

1. What is the problem asking me to maintain or calculate?
2. What makes the brute force inefficient (what work is repeated)?
3. Is it about a **contiguous range**, a **pair**, a **frequency**, an **ordering**, or a **traversal**?
4. What information do I need to **remember** while processing the input?
5. Which operations happen **repeatedly** (lookup, min/max, insert/remove at the ends, "next greater")?
6. What makes a particular data structure or algorithm suitable for those operations?

**Hints are progressive:** Level 1, a small nudge · Level 2, point to the relevant observation · Level 3, name the general pattern · Level 4, the key implementation idea. The full solution comes only when I ask for it after a genuine attempt; then it's explained line by line, marked 🔴, and gets a next-day re-solve. If I'm stuck, the explanation gets simpler and a concrete example gets walked through by hand.

The same workflow is summarised at the top of [`pattern recognition.md`](pattern%20recognition.md).

---

## 3. JavaScript first, Python gradually

**JavaScript is the primary DSA language.** Every primary problem is solved in JS, following: understand → brute force → identify the pattern → explain in plain English → implement in JS → dry run → edge cases → complexity.

**Python is added gradually, never by doubling the workload.** Translations are only of problems **already understood** in JS, so the Python time goes into the language, not the algorithm.

| Weeks | Python practice |
| --- | --- |
| Week 1 | **Python check-in** on the Day 7 revision day: walk through my existing `.py` files (Running Sum, Richest Customer Wealth, Best Time to Buy and Sell Stock) to find what I already know (`for`/`range`, nested loops, `class Solution`, `+=`) and what's new (`dict`, `set`, sorting, comprehensions) |
| Weeks 1–4 | **1 translation a week** (revision day) |
| Weeks 5–8 | **2 translations a week** (revision day + one flexible slot) |
| Weeks 9–14 | **2–3 a week**; optionally solve an occasional primary in Python first, once that feels natural |

Each translation teaches only the Python that problem needs, compares it side by side with the JS (dict vs `Map`/object, `set` vs `Set`, list vs array, `sorted`/`sort` with `key=` vs comparators, `for x in` / `enumerate` vs index loops) and goes into [`python-notes.md`](python-notes.md) in my own words. Files: a `.py` next to the `.js` in the same problem folder.

---

## 4. Revision system

**Target intervals** (targets, not deadlines): **next day** → **~7 days later** → **21–30 days later**.

- **Next day:** step 1 of every study day (re-solve yesterday's primary).
- **~7 days:** the schedule suggests it in the flexible slot (same weekday, one week later).
- **21–30 days:** on the weekly revision day; the schedule lists the candidates.

**Priority when there are more revisions than time:**

1. Problems where I needed the **full solution** (🔴)
2. Problems where I needed **hints** (🟡)
3. Problems with significant **implementation mistakes**
4. Problems solved independently but that I **can't explain confidently**
5. **Older problems** not revisited for a long time

**Every revision is a genuine attempt from a blank file** (`resolve-1.js`, `resolve-2.js`, … in the problem's folder), without looking at the original solution first. During the revision I'm asked to explain: the pattern · the clues that revealed it · the key observation · why the algorithm works · time and space complexity · the edge cases that could break it. Each attempt becomes a row in the problem's Revision Log, and `progress.md` gets the new status and date.

**Mastery:** a problem is mastered only when I (1) solve it from a blank file, (2) without hints or the original solution, (3) explain the reasoning clearly, (4) explain the complexity, and (5) handle at least two relevant follow-up questions. Understanding or copying a solution is **not** mastery. (Checklist at the bottom of every `notes.md`.)

**Weekly revision day (Days 7, 14, 21 …), within the same 90–120 min budget:**

1. **Re-solves** from a blank file: the ones the schedule suggests plus this week's 🔴/🟡, picked by the priority list above. As many as fit; quality over count.
2. **Python translation** (Section 3).
3. **JavaScript practice (~30 min):** interview questions on JS concepts (closures, `this`, the event loop, promises/async, prototypes, array methods, immutability), starting from the open gaps in `fullstack-interview-prep/progress/session-log.md`.
4. **10 min:** add or update the week's section in `pattern recognition.md`.

---

## 5. Topic priorities

| Tier | Topics | Why | How deep |
| --- | --- | --- | --- |
| **A: Master** | Hashing · Two Pointers · Sliding Window · Stack / Monotonic Stack · Binary Search (incl. on the answer) · Linked List · Trees (DFS/BFS/BST) · Graphs (grid BFS/DFS, topological sort) · Heap / Top-K · Intervals · 1-D & classic 2-D DP · **class-design problems** | The core of most product-company coding rounds (assumption, see Section 6) | Mastery definition above |
| **B: Solid** | Prefix Sum · Backtracking · Greedy · Trie · Union-Find · Matrix traversal · Dijkstra | Appear regularly; build on Tier A | Solve + revisions |
| **C: Light** | Bit manipulation · Math · MST · hard DP | Rarer at this level | Recognise the trick |
| **Not in the plan** | Segment / Fenwick trees · KMP / Z-algorithm · bitmask & interval DP | Very rarely asked at this level | — |

**My personal focus areas** (from my own Step 8 notes on the first 19 problems): **hash maps and frequency counting** (Good Pairs 🔴, Valid Anagram 🔴; storing the complement vs the current number; `Map`/`Set` syntax) · **explaining why a greedy step is safe** (Container 🔴, Best Time 🔴) · **loop mechanics** (`return` inside the loop, values not recalculated inside the loop) · **revision has never happened** (no Revision Log entries before Day 1).

---

## 6. Netherlands interviews: keep it realistic

> ⚠️ **The table below is an assumption** (commonly reported patterns), not verified fact. It guides priorities; it doesn't predict any specific company.

| Round | What is commonly reported | What this plan does about it |
| --- | --- | --- |
| Screen | 1–2 problems, mostly mediums | The primary problems are mostly mediums |
| Coding interview(s) | A medium + follow-ups; communication, clean code and self-testing weigh heavily | Blocks 1–4 are never skipped; every solution gets a dry run, edge cases and an interview explanation |
| Practical / pair programming / take-home | Realistic code: a small class or feature, extended step by step | The class-design problems (Min Stack, Design Circular Queue, Browser History, Calculator, LRU Cache, Time-Based KV, Trie, Search Suggestions, Median Finder) |
| System design / behavioural | Separate tracks | `fullstack-interview-prep` |

Trading firms (e.g. Optiver, IMC) are commonly reported to set a much harder DSA bar; that's a different preparation.

**When a specific company becomes relevant:**

1. Check the company's **current** recruitment information (careers page, the recruiter's description of the process).
2. Verify the expected interview format with the recruiter.
3. Keep **official information** separate from **reported experiences** (Glassdoor, blogs), and label which is which in `fullstack-interview-prep/career/netherlands-roadmap.md`.
4. Adapt the mock interviews to that role and format.

**What every session trains, whatever the company:** clean, readable code · clear communication · clarifying questions · reasoning before implementation · testing and edge cases · time and space complexity · follow-up questions · explaining trade-offs. **Not** raw LeetCode speed.

---

## 7. The schedule

Each study day: **Primary** (required) · **Flexible slot** (pick one, optional). The next-day revision of yesterday's primary is implied every day and not repeated in the table. Difficulty is plain text; status emojis belong only to `progress.md`.

### Pattern blocks (from 2026-12-17, the user's decision)

**Why:** one pattern at a time gives time to settle into it and understand it deeply, instead of jumping between patterns every day. Progression: **Two Pointers → Hashing → Sliding Window → Prefix Sum**.

**A block is 7 days:**

| Day | Activity |
| --- | --- |
| 1 | Learn the pattern, solve Easy 1 |
| 2 | Solve Easy 2, revise Easy 1 |
| 3 | Solve Medium 1 |
| 4 | Solve Medium 2 |
| 5 | Solve Medium 3 / revisit difficult questions |
| 6 | **Step-up:** one level up from, or a twist on, a problem already solved in the block (not a specialised Hard) |
| 7 | Re-solve without notes + **one previously unseen question, pattern not given** + pattern wrap-up |

**Day 7, the unseen question:** this is how "knowing how to solve a problem" becomes "recognising how to solve it". Answer, in order: (1) What information does the problem give me? (2) What is the brute-force approach? (3) What makes it inefficient? (4) Which pattern could optimise it? (5) Why does that pattern work? Then the **pattern wrap-up**, in my own words: what kinds of questions it solves, its recognition clues, other places it's used (added to `pattern recognition.md`).

**Expectations:**
- **Six problems a week is a target, not a deadline.** A Medium may take two days at first; the block just stretches.
- **Build logic, no unnecessary questions:** every problem is there because it teaches a step of the pattern. Being independently fluent in the common Easy and Medium problems matters more than Hards; Day 6 is a step-up that reuses the block's idea, not a specialised Hard.
- **First milestone, 23 Dec:** solve 2 Easy and at least 2 Medium Two Pointers problems independently, then revisit them without notes.
- Older due re-solves (3Sum, Good Pairs, Longest Substring, Running Sum) go on the Day 7s.
- First Missing Positive moves to a future **Array Indexing / Cyclic Sort** block; Majority Element stays optional (Bonus). Max Points on a Line, Sliding Window Maximum and other specialised Hards are out of the blocks.

| Block | Day | Date | Task | Folder |
| --- | --- | --- | --- | --- |
| Two Pointers | 1 | Thu 17 Dec | Learn the pattern · Easy 1: Remove Duplicates from Sorted Array (Easy) | `arrays/easy/remove-duplicates-from-sorted-array` |
| Two Pointers | 2 | Fri 18 Dec | Easy 2: Squares of a Sorted Array (Easy) · *Revise Easy 1: Remove Duplicates from Sorted Array* | `arrays/easy/squares-of-a-sorted-array` |
| Two Pointers | 3 | Sat 19 Dec | Medium 1: Sort Colors (Medium) | `arrays/medium/sort-colors` |
| Two Pointers | 4 | Sun 20 Dec | Medium 2: Boats to Save People (Medium) | `arrays/medium/boats-to-save-people` |
| Two Pointers | 5 | Mon 21 Dec | Medium 3: Container With Most Water (Medium) · *Revisit difficult questions* | `arrays/medium/container-with-most-water` |
| Two Pointers | 6 | Tue 22 Dec | Step-up: Trapping Rain Water (Hard) · *builds on Container With Most Water* | `arrays/hard/trapping-rain-water` |
| Two Pointers | 7 | Wed 23 Dec | **Unseen question, pattern not given (answer the 5 questions) + re-solve without notes** · *Pattern wrap-up · also due: 3Sum (hinted) · MILESTONE: 2 Easy + 2 Medium solved independently, then re-solved without notes* | — |
| Hashing | 1 | Thu 24 Dec | Learn the pattern · Easy 1: Two Sum (Easy) | `arrays/easy/two-sum` |
| Hashing | 2 | Fri 25 Dec | Easy 2: Isomorphic Strings (Easy) · *Revise Easy 1: Two Sum* | `strings/easy/isomorphic-strings` |
| Hashing | 3 | Sat 26 Dec | Medium 1: Group Anagrams (Medium) | `arrays/medium/group-anagrams` |
| Hashing | 4 | Sun 27 Dec | Medium 2: Longest Consecutive Sequence (Medium) | `arrays/medium/longest-consecutive-sequence` |
| Hashing | 5 | Mon 28 Dec | Medium 3: Top K Frequent Elements (Medium) · *Revisit difficult questions · understand the hash-map part separately from the heap / bucket part* | `arrays/medium/top-k-frequent-elements` |
| Hashing | 6 | Tue 29 Dec | Step-up: 4Sum II (Medium) · *builds on Two Sum* | `arrays/medium/4sum-ii` |
| Hashing | 7 | Wed 30 Dec | **Unseen question, pattern not given (answer the 5 questions) + re-solve without notes** · *Pattern wrap-up · also due: Number of Good Pairs (needed the solution)* | — |
| Sliding Window | 1 | Thu 31 Dec | Learn the pattern · Easy 1: Maximum Average Subarray I (Easy) | `sliding-window/easy/maximum-average-subarray-i` |
| Sliding Window | 2 | Fri 01 Jan | Easy 2: Contains Duplicate II (Easy) · *Revise Easy 1: Maximum Average Subarray I* | `sliding-window/easy/contains-duplicate-ii` |
| Sliding Window | 3 | Sat 02 Jan | Medium 1: Minimum Size Subarray Sum (Medium) | `sliding-window/medium/minimum-size-subarray-sum` |
| Sliding Window | 4 | Sun 03 Jan | Medium 2: Longest Repeating Character Replacement (Medium) | `sliding-window/medium/longest-repeating-character-replacement` |
| Sliding Window | 5 | Mon 04 Jan | Medium 3: Permutation in String (Medium) · *Revisit difficult questions* | `sliding-window/medium/permutation-in-string` |
| Sliding Window | 6 | Tue 05 Jan | Step-up: Minimum Window Substring (Hard) · *builds on Permutation in String* | `sliding-window/hard/minimum-window-substring` |
| Sliding Window | 7 | Wed 06 Jan | **Unseen question, pattern not given (answer the 5 questions) + re-solve without notes** · *Pattern wrap-up · also due: Longest Substring Without Repeating Characters (hinted)* | — |
| Prefix Sum | 1 | Thu 07 Jan | Learn the pattern · Easy 1: Find Pivot Index (Easy) | `prefix-sum/easy/find-pivot-index` |
| Prefix Sum | 2 | Fri 08 Jan | Easy 2: Range Sum Query - Immutable (Easy) · *Revise Easy 1: Find Pivot Index* | `prefix-sum/easy/range-sum-query-immutable` |
| Prefix Sum | 3 | Sat 09 Jan | Medium 1: Product of Array Except Self (Medium) | `arrays/medium/product-of-array-except-self` |
| Prefix Sum | 4 | Sun 10 Jan | Medium 2: Subarray Sum Equals K (Medium) | `prefix-sum/medium/subarray-sum-equals-k` |
| Prefix Sum | 5 | Mon 11 Jan | Medium 3: Subarray Sums Divisible by K (Medium) · *Revisit difficult questions* | `prefix-sum/medium/subarray-sums-divisible-by-k` |
| Prefix Sum | 6 | Tue 12 Jan | Step-up: Contiguous Array (Medium) · *builds on Subarray Sum Equals K* | `prefix-sum/medium/contiguous-array` |
| Prefix Sum | 7 | Wed 13 Jan | **Unseen question, pattern not given (answer the 5 questions) + re-solve without notes** · *Pattern wrap-up · also due: Running Sum (hinted)* | — |

The weekly tables below still list every problem (nothing removed). For Weeks 1–5 they're superseded by the blocks above; problems not in a block (e.g. Valid Sudoku, Spiral Matrix, the other sliding-window and prefix-sum partners) stay optional partners. **From 14 Jan**, the remaining weeks (Stack onward) are turned into blocks the same way at the 13 Jan review.

### Week 1 · Review + Hashing + Two Pointers (Days 1–7, Dec 6 – Dec 12)

Fix the weakest base first: HashMap/frequency counting and two-pointer reasoning. Everything later (sliding window, prefix sum, graphs) leans on hash maps.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 1 | Dec 6 | **Review day:** re-solve Valid Anagram + Container With Most Water from a blank file; review every pattern so far ([`revision/day-01-review.md`](revision/day-01-review.md)) | Easy · Medium | — | `arrays/easy`, `arrays/medium` |
| 2 | Dec 7 | Group Anagrams | Medium | Partner: Top K Frequent Elements (Medium) | `arrays/medium` |
| 3 | Dec 8 | Longest Consecutive Sequence | Medium | Partner: Product of Array Except Self (Medium) | `arrays/medium` |
| 4 | Dec 9 | Valid Sudoku | Medium | Partner: Spiral Matrix (Medium) | `arrays/medium` |
| 5 | Dec 10 | Sort Colors | Medium | Partner: Remove Duplicates from Sorted Array (Easy) | `arrays/medium` |
| 6 | Dec 11 | Trapping Rain Water | Hard | Partner: Boats to Save People (Medium) | `arrays/hard` |
| 7 | Dec 12 | **Revision day** | — | Re-solve **Number of Good Pairs** + **Best Time to Buy and Sell Stock** (both needed the solution) · **Python check-in** · + this week's 🔴/🟡 · JS practice | each problem's own folder |

### Week 2 · Sliding Window (Days 8–14, Dec 13 – Dec 19)

Fixed and variable windows. The question to master: when does the window grow, when does it shrink, and what does it store?

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 8 | Dec 13 | Maximum Average Subarray I | Easy | **Recommended:** re-solve Longest Substring Without Repeating Characters and finish its notes | `sliding-window/easy` |
| 9 | Dec 14 | Minimum Size Subarray Sum | Medium | Partner: Max Consecutive Ones III (Medium) · or 7-day revision: Group Anagrams | `sliding-window/medium` |
| 10 | Dec 15 | Longest Repeating Character Replacement | Medium | Partner: Fruit Into Baskets (Medium) · or 7-day revision: Longest Consecutive Sequence | `sliding-window/medium` |
| 11 | Dec 16 | Permutation in String | Medium | Partner: Find All Anagrams in a String (Medium) · or 7-day revision: Valid Sudoku | `sliding-window/medium` |
| 12 | Dec 17 | Subarray Product Less Than K | Medium | Partner: Contains Duplicate II (Easy) · or 7-day revision: Sort Colors | `sliding-window/medium` |
| 13 | Dec 18 | Minimum Window Substring | Hard | Partner: Sliding Window Maximum (Hard) · or 7-day revision: Trapping Rain Water | `sliding-window/hard` |
| 14 | Dec 19 | **Revision day** | — | Re-solve from before the plan: 3Sum (🟡), Two Sum II (🟡) · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 3 · Prefix Sum + Stack (Days 15–21, Dec 20 – Dec 26)

Prefix sum + hash map (the 'have I seen sum − k before?' trick), then the stack basics.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 15 | Dec 20 | Find Pivot Index | Easy | Partner: Range Sum Query - Immutable (Easy) · or 7-day revision: Maximum Average Subarray I | `prefix-sum/easy` |
| 16 | Dec 21 | Subarray Sum Equals K | Medium | Partner: Contiguous Array (Medium) · or 7-day revision: Minimum Size Subarray Sum | `prefix-sum/medium` |
| 17 | Dec 22 | Continuous Subarray Sum | Medium | Partner: Subarray Sums Divisible by K (Medium) · or 7-day revision: Longest Repeating Character Replacement | `prefix-sum/medium` |
| 18 | Dec 23 | Valid Parentheses | Easy | Partner: Evaluate Reverse Polish Notation (Medium) · or 7-day revision: Permutation in String | `stack/easy` |
| 19 | Dec 24 | Min Stack | Medium | Partner: Simplify Path (Medium) · or 7-day revision: Subarray Product Less Than K | `stack/medium` |
| 20 | Dec 25 | Decode String | Medium | Partner: Asteroid Collision (Medium) · or 7-day revision: Minimum Window Substring | `stack/medium` |
| 21 | Dec 26 | **Revision day** | — | Re-solve from before the plan: Contains Duplicate (🟡), Valid Palindrome (🟡), Running Sum of 1D Array (🟡) · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 4 · Monotonic Stack, Queue & Design (Days 22–28, Dec 27 – Jan 2)

'Next greater/smaller' problems, plus small class-design problems, which product companies like because they look like real code.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 22 | Dec 27 | Daily Temperatures | Medium | Partner: Next Greater Element I (Easy) · or 7-day revision: Find Pivot Index | `stack/medium` |
| 23 | Dec 28 | Online Stock Span | Medium | Partner: Remove K Digits (Medium) · or 7-day revision: Subarray Sum Equals K | `stack/medium` |
| 24 | Dec 29 | Largest Rectangle in Histogram | Hard | Partner: Car Fleet (Medium) · or 7-day revision: Continuous Subarray Sum | `stack/hard` |
| 25 | Dec 30 | Design Circular Queue | Medium | Partner: Implement Queue using Stacks (Easy) · or 7-day revision: Valid Parentheses | `queue/medium` |
| 26 | Dec 31 | Design Browser History | Medium | Partner: Number of Recent Calls (Easy) · or 7-day revision: Min Stack | `stack/medium` |
| 27 | Jan 1 | Basic Calculator II | Medium | Partner: Remove All Adjacent Duplicates in String II (Medium) · or 7-day revision: Decode String | `stack/medium` |
| 28 | Jan 2 | **Revision day** | — | 21–30-day candidates: Group Anagrams, Longest Consecutive Sequence, Valid Sudoku, Sort Colors, Trapping Rain Water · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 5 · Binary Search (Days 29–35, Jan 3 – Jan 9)

Classic search, then 'binary search on the answer': the senior-level skill of noticing a hidden monotonic condition.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 29 | Jan 3 | Binary Search | Easy | Partner: Search Insert Position (Easy) · or 7-day revision: Daily Temperatures | `binary-search/easy` |
| 30 | Jan 4 | Find First and Last Position of Element in Sorted Array | Medium | Partner: First Bad Version (Easy) · or 7-day revision: Online Stock Span | `binary-search/medium` |
| 31 | Jan 5 | Search a 2D Matrix | Medium | Partner: Find Peak Element (Medium) · or 7-day revision: Largest Rectangle in Histogram | `binary-search/medium` |
| 32 | Jan 6 | Search in Rotated Sorted Array | Medium | Partner: Find Minimum in Rotated Sorted Array (Medium) · or 7-day revision: Design Circular Queue | `binary-search/medium` |
| 33 | Jan 7 | Koko Eating Bananas | Medium | Partner: Capacity To Ship Packages Within D Days (Medium) · or 7-day revision: Design Browser History | `binary-search/medium` |
| 34 | Jan 8 | Time Based Key-Value Store | Medium | Partner: Split Array Largest Sum (Hard) · or 7-day revision: Basic Calculator II | `binary-search/medium` |
| 35 | Jan 9 | **Revision day** | — | 21–30-day candidates: Sort Colors, Trapping Rain Water, Maximum Average Subarray I, Minimum Size Subarray Sum, Longest Repeating Character Replacement, Permutation in String, Subarray Product Less Than K, Minimum Window Substring · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 6 · Linked List (Days 36–42, Jan 10 – Jan 16)

Pointer rewiring with diagrams (your 'arrow rule' applies directly), fast & slow pointers, and LRU Cache, one of the most-asked design problems.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 36 | Jan 10 | Reverse Linked List | Easy | Partner: Merge Two Sorted Lists (Easy) · or 7-day revision: Binary Search | `linked-list/easy` |
| 37 | Jan 11 | Linked List Cycle | Easy | Partner: Middle of the Linked List (Easy) · or 7-day revision: Find First and Last Position of Element in Sorted Array | `linked-list/easy` |
| 38 | Jan 12 | Remove Nth Node From End of List | Medium | Partner: Palindrome Linked List (Easy) · or 7-day revision: Search a 2D Matrix | `linked-list/medium` |
| 39 | Jan 13 | Reorder List | Medium | Partner: Add Two Numbers (Medium) · or 7-day revision: Search in Rotated Sorted Array | `linked-list/medium` |
| 40 | Jan 14 | Copy List with Random Pointer | Medium | Partner: Linked List Cycle II (Medium) · or 7-day revision: Koko Eating Bananas | `linked-list/medium` |
| 41 | Jan 15 | LRU Cache | Medium | Partner: Reverse Nodes in k-Group (Hard) · or 7-day revision: Time Based Key-Value Store | `linked-list/medium` |
| 42 | Jan 16 | **Revision day** | — | 21–30-day candidates: Subarray Product Less Than K, Minimum Window Substring, Find Pivot Index, Subarray Sum Equals K, Continuous Subarray Sum, Valid Parentheses, Min Stack, Decode String · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 7 · Binary Trees (Days 43–49, Jan 17 – Jan 23)

Recursion done properly: what does each call return, and what does the parent do with it? DFS, then BFS with a queue.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 43 | Jan 17 | Maximum Depth of Binary Tree | Easy | Partner: Invert Binary Tree (Easy) · or 7-day revision: Reverse Linked List | `trees/easy` |
| 44 | Jan 18 | Same Tree | Easy | Partner: Symmetric Tree (Easy) · or 7-day revision: Linked List Cycle | `trees/easy` |
| 45 | Jan 19 | Diameter of Binary Tree | Easy | Partner: Balanced Binary Tree (Easy) · or 7-day revision: Remove Nth Node From End of List | `trees/easy` |
| 46 | Jan 20 | Path Sum II | Medium | Partner: Subtree of Another Tree (Easy) · or 7-day revision: Reorder List | `trees/medium` |
| 47 | Jan 21 | Binary Tree Level Order Traversal | Medium | Partner: Binary Tree Right Side View (Medium) · or 7-day revision: Copy List with Random Pointer | `trees/medium` |
| 48 | Jan 22 | Lowest Common Ancestor of a Binary Tree | Medium | Partner: Count Good Nodes in Binary Tree (Medium) · or 7-day revision: LRU Cache | `trees/medium` |
| 49 | Jan 23 | **Revision day** | — | 21–30-day candidates: Min Stack, Decode String, Daily Temperatures, Online Stock Span, Largest Rectangle in Histogram, Design Circular Queue, Design Browser History, Basic Calculator II · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 8 · BST, Tree Construction & Trie (Days 50–56, Jan 24 – Jan 30)

BST properties, building and serialising trees, and tries. Search Suggestions is autocomplete, a very 'product' problem.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 50 | Jan 24 | Validate Binary Search Tree | Medium | Partner: Kth Smallest Element in a BST (Medium) · or 7-day revision: Maximum Depth of Binary Tree | `trees/medium` |
| 51 | Jan 25 | Lowest Common Ancestor of a Binary Search Tree | Medium | Partner: Delete Node in a BST (Medium) · or 7-day revision: Same Tree | `trees/medium` |
| 52 | Jan 26 | Construct Binary Tree from Preorder and Inorder Traversal | Medium | Partner: Binary Tree Zigzag Level Order Traversal (Medium) · or 7-day revision: Diameter of Binary Tree | `trees/medium` |
| 53 | Jan 27 | Serialize and Deserialize Binary Tree | Hard | Partner: Binary Tree Maximum Path Sum (Hard) · or 7-day revision: Path Sum II | `trees/hard` |
| 54 | Jan 28 | Implement Trie (Prefix Tree) | Medium | Partner: Design Add and Search Words Data Structure (Medium) · or 7-day revision: Binary Tree Level Order Traversal | `trie/medium` |
| 55 | Jan 29 | Search Suggestions System | Medium | Partner: Word Search II (Hard) · or 7-day revision: Lowest Common Ancestor of a Binary Tree | `trie/medium` |
| 56 | Jan 30 | **Revision day** | — | 21–30-day candidates: Design Browser History, Basic Calculator II, Binary Search, Find First and Last Position of Element in Sorted Array, Search a 2D Matrix, Search in Rotated Sorted Array, Koko Eating Bananas, Time Based Key-Value Store · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 9 · Heap & Intervals (Days 57–63, Jan 31 – Feb 6)

JavaScript has no built-in heap: write a MinHeap class once (Day 57) and reuse it. Intervals = sort first, then sweep.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 57 | Jan 31 | Kth Largest Element in a Stream | Easy | Partner: Last Stone Weight (Easy) · or 7-day revision: Validate Binary Search Tree | `heap/easy` |
| 58 | Feb 1 | Kth Largest Element in an Array | Medium | Partner: K Closest Points to Origin (Medium) · or 7-day revision: Lowest Common Ancestor of a Binary Search Tree | `heap/medium` |
| 59 | Feb 2 | Task Scheduler | Medium | Partner: Top K Frequent Words (Medium) · or 7-day revision: Construct Binary Tree from Preorder and Inorder Traversal | `heap/medium` |
| 60 | Feb 3 | Find Median from Data Stream | Hard | Partner: Merge k Sorted Lists (Hard) · or 7-day revision: Serialize and Deserialize Binary Tree | `heap/hard` |
| 61 | Feb 4 | Merge Intervals | Medium | Partner: Insert Interval (Medium) · or 7-day revision: Implement Trie (Prefix Tree) | `intervals/medium` |
| 62 | Feb 5 | Non-overlapping Intervals | Medium | Partner: Minimum Number of Arrows to Burst Balloons (Medium) · or 7-day revision: Search Suggestions System | `intervals/medium` |
| 63 | Feb 6 | **Revision day** | — | 21–30-day candidates: Koko Eating Bananas, Time Based Key-Value Store, Reverse Linked List, Linked List Cycle, Remove Nth Node From End of List, Reorder List, Copy List with Random Pointer, LRU Cache · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 10 · Greedy & Backtracking (Days 64–70, Feb 7 – Feb 13)

Greedy: prove the local choice is safe (your Best Time / Container gap). Backtracking: choose → explore → un-choose.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 64 | Feb 7 | Maximum Subarray | Medium | Partner: Jump Game (Medium) · or 7-day revision: Kth Largest Element in a Stream | `greedy/medium` |
| 65 | Feb 8 | Gas Station | Medium | Partner: Jump Game II (Medium) · or 7-day revision: Kth Largest Element in an Array | `greedy/medium` |
| 66 | Feb 9 | Partition Labels | Medium | Partner: Hand of Straights (Medium) · or 7-day revision: Task Scheduler | `greedy/medium` |
| 67 | Feb 10 | Subsets | Medium | Partner: Combination Sum (Medium) · or 7-day revision: Find Median from Data Stream | `backtracking/medium` |
| 68 | Feb 11 | Permutations | Medium | Partner: Subsets II (Medium) · or 7-day revision: Merge Intervals | `backtracking/medium` |
| 69 | Feb 12 | Word Search | Medium | Partner: Letter Combinations of a Phone Number (Medium) · or 7-day revision: Non-overlapping Intervals | `backtracking/medium` |
| 70 | Feb 13 | **Revision day** | — | 21–30-day candidates: Copy List with Random Pointer, LRU Cache, Maximum Depth of Binary Tree, Same Tree, Diameter of Binary Tree, Path Sum II, Binary Tree Level Order Traversal, Lowest Common Ancestor of a Binary Tree · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 11 · Backtracking (finish) + Graphs I (Days 71–77, Feb 14 – Feb 20)

Grids are graphs. BFS for shortest steps, DFS for 'explore everything connected'.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 71 | Feb 14 | Generate Parentheses | Medium | Partner: Combination Sum II (Medium) · or 7-day revision: Maximum Subarray | `backtracking/medium` |
| 72 | Feb 15 | Palindrome Partitioning | Medium | Partner: N-Queens (Hard) · or 7-day revision: Gas Station | `backtracking/medium` |
| 73 | Feb 16 | Number of Islands | Medium | Partner: Max Area of Island (Medium) · or 7-day revision: Partition Labels | `graphs/medium` |
| 74 | Feb 17 | Rotting Oranges | Medium | Partner: Clone Graph (Medium) · or 7-day revision: Subsets | `graphs/medium` |
| 75 | Feb 18 | Pacific Atlantic Water Flow | Medium | Partner: Surrounded Regions (Medium) · or 7-day revision: Permutations | `graphs/medium` |
| 76 | Feb 19 | Shortest Path in Binary Matrix | Medium | Partner: 01 Matrix (Medium) · or 7-day revision: Word Search | `graphs/medium` |
| 77 | Feb 20 | **Revision day** | — | 21–30-day candidates: Binary Tree Level Order Traversal, Lowest Common Ancestor of a Binary Tree, Validate Binary Search Tree, Lowest Common Ancestor of a Binary Search Tree, Construct Binary Tree from Preorder and Inorder Traversal, Serialize and Deserialize Binary Tree, Implement Trie (Prefix Tree), Search Suggestions System · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 12 · Graphs II (Days 78–84, Feb 21 – Feb 27)

Dependencies (topological sort), union-find, and weighted shortest paths (Dijkstra).

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 78 | Feb 21 | Course Schedule | Medium | Partner: Course Schedule II (Medium) · or 7-day revision: Generate Parentheses | `graphs/medium` |
| 79 | Feb 22 | Number of Provinces | Medium | Partner: Redundant Connection (Medium) · or 7-day revision: Palindrome Partitioning | `graphs/medium` |
| 80 | Feb 23 | Accounts Merge | Medium | Partner: Is Graph Bipartite? (Medium) · or 7-day revision: Number of Islands | `graphs/medium` |
| 81 | Feb 24 | Word Ladder | Hard | Partner: Evaluate Division (Medium) · or 7-day revision: Rotting Oranges | `graphs/hard` |
| 82 | Feb 25 | Network Delay Time | Medium | Partner: Cheapest Flights Within K Stops (Medium) · or 7-day revision: Pacific Atlantic Water Flow | `graphs/medium` |
| 83 | Feb 26 | Path With Minimum Effort | Medium | Partner: Min Cost to Connect All Points (Medium) · or 7-day revision: Shortest Path in Binary Matrix | `graphs/medium` |
| 84 | Feb 27 | **Revision day** | — | 21–30-day candidates: Implement Trie (Prefix Tree), Search Suggestions System, Kth Largest Element in a Stream, Kth Largest Element in an Array, Task Scheduler, Find Median from Data Stream, Merge Intervals, Non-overlapping Intervals · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 13 · Dynamic Programming I (Days 85–91, Feb 28 – Mar 6)

Always three ways: recursion → memoisation → tabulation. Name the state in one sentence before coding.

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 85 | Feb 28 | Climbing Stairs | Easy | Partner: Min Cost Climbing Stairs (Easy) · or 7-day revision: Course Schedule | `dp/easy` |
| 86 | Mar 1 | House Robber | Medium | Partner: House Robber II (Medium) · or 7-day revision: Number of Provinces | `dp/medium` |
| 87 | Mar 2 | Coin Change | Medium | Partner: Decode Ways (Medium) · or 7-day revision: Accounts Merge | `dp/medium` |
| 88 | Mar 3 | Word Break | Medium | Partner: Longest Increasing Subsequence (Medium) · or 7-day revision: Word Ladder | `dp/medium` |
| 89 | Mar 4 | Partition Equal Subset Sum | Medium | Partner: Maximum Product Subarray (Medium) · or 7-day revision: Network Delay Time | `dp/medium` |
| 90 | Mar 5 | Unique Paths | Medium | Partner: Minimum Path Sum (Medium) · or 7-day revision: Path With Minimum Effort | `dp/medium` |
| 91 | Mar 6 | **Revision day** | — | 21–30-day candidates: Merge Intervals, Non-overlapping Intervals, Maximum Subarray, Gas Station, Partition Labels, Subsets, Permutations, Word Search · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Week 14 · Dynamic Programming II + Bits (Days 92–98, Mar 7 – Mar 13)

Two-string DP and state machines, then a light pass over bit tricks (rare in NL loops, so kept small).

| Day | Date | Primary | Difficulty | Flexible slot (pick one) | Folder |
| --: | --- | --- | --- | --- | --- |
| 92 | Mar 7 | Longest Common Subsequence | Medium | Partner: Edit Distance (Medium) · or 7-day revision: Climbing Stairs | `dp/medium` |
| 93 | Mar 8 | Longest Palindromic Substring | Medium | Partner: Palindromic Substrings (Medium) · or 7-day revision: House Robber | `dp/medium` |
| 94 | Mar 9 | Coin Change II | Medium | Partner: Target Sum (Medium) · or 7-day revision: Coin Change | `dp/medium` |
| 95 | Mar 10 | Best Time to Buy and Sell Stock II | Medium | Partner: Best Time to Buy and Sell Stock with Cooldown (Medium) · or 7-day revision: Word Break | `dp/medium` |
| 96 | Mar 11 | Single Number | Easy | Partner: Missing Number (Easy) · or 7-day revision: Partition Equal Subset Sum | `bits-math/easy` |
| 97 | Mar 12 | Pow(x, n) | Medium | Partner: Counting Bits (Easy) · or 7-day revision: Unique Paths | `bits-math/medium` |
| 98 | Mar 13 | **Revision day** | — | 21–30-day candidates: Permutations, Word Search, Generate Parentheses, Palindrome Partitioning, Number of Islands, Rotting Oranges, Pacific Atlantic Water Flow, Shortest Path in Binary Matrix · + this week's 🔴/🟡 · JS practice · Python translation | each problem's own folder |

### Days 99–100 · Final mock interviews (Mar 14 – Mar 15)

| Day | Date | Task |
| --: | --- | --- |
| 99 | Mar 14 | **Mock interview:** 2 unseen mediums (if appropriate for the target roles), about 45 min each, in JavaScript. Realistic conditions: clarifying questions · explain the approach before coding · clean code · dry run and edge-case tests · complexity · follow-up questions · talking throughout |
| 100 | Mar 15 | **Post-mock review + maintenance plan:** which patterns I recognised quickly · which I failed to recognise · implementation mistakes · communication gaps · topics that need another revision. Re-solve the weakest one from a blank file, then write the maintenance plan for after Day 100 (based on these results, e.g. 1 problem a day: unseen mediums from weak patterns + scheduled revisions + 1 mock a week) |

---

## 8. Counts (audited 2026-12-06)

| Item | Count |
| --- | --: |
| Days in the plan | 100 |
| Weekly revision days (Days 7, 14 … 98) | 14 |
| Final mock days (Days 99–100) | 2 |
| Study days | 84 |
| … of which Day 1 is a review day (re-solves only, no new problem) | 1 |
| **Study days with a new primary problem** | **83** |
| **Primary problems (required core)** | **83** |
| Pattern partners (scheduled, optional, flexible slot) | 82 |
| Solved before the plan | 19 |
| Bonus problems (optional, no folders yet) | 52 |
| **Total problem inventory** (19 + 83 + 82 + 52) | **236** |

**What changed from the earlier "184 core" count:** 184 was 19 solved + 165 scheduled problems at *two new problems a day*. With **one primary a day**, the same 165 scheduled problems are now 83 **primaries** (required) and 82 **pattern partners** (optional, done in the flexible slot when time allows). **No problem was removed**: the inventory is unchanged, and so is the bonus list. The required core is therefore **102** (19 + 83). Partners that aren't done by Day 100 feed the maintenance plan.

**Pattern blocks (2026-12-17):** 3 new problems added (see `progress.md`, "Added for pattern blocks"); Squares of a Sorted Array moved from Bonus into a block. The counts above are from before this change.

Re-solves (Day 1, Day 8's recommended slot, revision days, next-day and 7-day revisions) are **never** counted as new problems.

---

## 9. If a day breaks

- Do the smallest honest unit: Block 1 or 2 of the current primary, or the next-day revision alone. Pick up the rest next session (carry-forward rule).
- Don't let two days in a row pass with nothing (same rule as `CONSISTENCY.md`).
- If the schedule drifts by more than a week, skip **pattern partners**, never primaries or revisions.
