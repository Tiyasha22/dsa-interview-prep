# 100-Day DSA Plan 🇳🇱

**Goal:** be able to pass the coding rounds at a **product company in the Netherlands**, which means fluent, well-explained mediums, not a race through problem counts.
**Start:** Day 1 = Sun 6 Dec 2026 → Day 100 = Mon 15 Mar 2027. Dates are targets; the **order** is what matters.
**Rule (non-negotiable): 2 problems every day, each in JavaScript and then in Python.** On revision days the 2 problems are re-solves from a blank file, followed by JavaScript practice.
**Time:** 2 hours every morning. (Evenings are for the main program: React first, then Python, GenAI and system design, up to mid-May 2027.)

Every problem uses the template in [`notes.md`](notes.md); every core problem already has its folder with the template pre-filled (name, difficulty, pattern, day, link). Track everything in [`progress.md`](progress.md).

Difficulty: 🟢 Easy · 🟡 Medium · 🔴 Hard · 🔁 = re-solve from a blank file

---

## 1. What Dutch product companies tend to test

> ⚠️ **Assumptions, not verified facts.** This is the commonly reported pattern; check each company's own process (careers page, recruiter, Glassdoor) and log it in `fullstack-interview-prep/career/netherlands-roadmap.md`.

| Round | What it usually looks like | What it means for this plan |
| --- | --- | --- |
| Online / phone screen | 1–2 problems, mostly **mediums**, sometimes on HackerRank/CodeSignal | Mediums are 80% of this plan |
| Coding interview(s) | 1–2 rounds, a medium + follow-ups; **talking through it, clean naming, testing your own code** matter as much as the answer | Step 1 (clarifying questions), Step 5 (dry run) and Step 10 (explanation) are never skipped |
| Practical / pair programming / take-home | Realistic code: a small class or feature, extended step by step | The "design" problems (Min Stack, LRU Cache, Browser History, Time-Based KV, Trie, Search Suggestions, Calculator) |
| System design (senior) | 45–60 min, trade-offs | Covered by the system-design track in `fullstack-interview-prep`, not here |
| Behavioural / values | Weighted heavily: ownership, disagreement, feedback, direct communication | STAR stories in the interview book |

Exceptions: trading firms (Optiver, IMC, Flow Traders and similar) set a much harder DSA bar. They're not the default target; if you choose one, add the hard bonus problems.

---

## 2. Topic priorities: what to go deep on, what can wait

| Tier | Topics | Why | How deep |
| --- | --- | --- | --- |
| **A: Master** | Hashing · Two Pointers · Sliding Window · Stack / Monotonic Stack · Binary Search (incl. on the answer) · Linked List · Trees (DFS/BFS/BST) · Graphs (grid BFS/DFS, topological sort) · Heap / Top-K · Intervals · 1-D & classic 2-D DP · **class-design problems** | Most commonly asked in product-company loops | Solve ✅, re-solve, explain in 3 min, answer follow-ups |
| **B: Solid** | Prefix Sum · Backtracking · Greedy · Trie · Union-Find · Matrix traversal · Dijkstra | Appear regularly, and usually build on Tier A | Solve + one re-solve |
| **C: Light** | Bit manipulation · Math · MST · hard DP | Rare in NL product loops | Recognise the trick; 1–2 problems each, at the end |
| **Skip for now** | Segment / Fenwick trees · KMP / Z-algorithm · bitmask & interval DP | Almost never asked at this level | Not in the plan |

**Your personal focus areas** (from your own Step 8 notes on the first 19 problems):

1. **Hash maps and frequency counting.** Good Pairs 🔴 and Valid Anagram 🔴; in Two Sum and K-Sum Pairs you wrote that you were unsure whether to store the *complement* or the *current number*, and mixed up `map.get(k)` / `map[k]` / `set.add` / `map.set`. → Week 1 is mostly hashing, and hash maps come back in Weeks 2, 3, 6, 12 and 13.
2. **Explaining *why* a greedy step is safe.** Container With Most Water 🔴 and Best Time to Buy and Sell 🔴 both came down to this. → Re-solved on Days 1 and 7, then the Greedy week (Week 10).
3. **Loop mechanics.** `return` inside the loop (Good Pairs, K-Sum Pairs), `sum` calculated outside the loop (Two Sum II), a pointer not updated (Good Pairs). → Use the **pre-run checklist** below on every problem.
4. **Revision has never happened.** No Revision Log has an entry yet. → Revision days are built in, and they count as your 2 problems.

---

## 3. How each morning works (2 hours: 2 problems × JS + Python)

| Chunk | Time | What |
| --- | --- | --- |
| 0. Recall | 5 min | Explain **yesterday's** problems aloud in under a minute each, without looking |
| 1. Understand | 10–15 min | Template Steps 1–2: own-words statement, clarifying questions, brute force |
| 2. Find the insight | 10–20 min | Step 3–4: key observation and the algorithm **in plain English**, before any code |
| 3. Code + test (JS) | 15–20 min | Write it in JavaScript, run the pre-run checklist, dry-run 1 normal + 2 edge cases (Steps 5–7) |
| 4. Python version | 10–15 min | Rewrite the **same** algorithm in Python, learning only the Python this problem needs (see below) |
| 5. Write up | 10 min | Steps 8–10: mistakes (yours only), interview explanation, recognition clues; log status in `progress.md` |

**Pre-run checklist** (from your own recurring bugs):
- Is every `return` in the right place (after the loop, or deliberately inside it)?
- Is everything that depends on the pointers recalculated *inside* the loop?
- Does every loop variable or pointer move in every branch? (Otherwise, infinite loop.)
- Map or Set? `get`/`set`/`has` vs `add`/`has`, and `(map.get(k) || 0) + 1` with the brackets.

**Hints:** 4 levels (nudge → direction → name the pattern → key implementation idea). If you ask for the solution after a genuine attempt, it gets explained line by line, marked 🔴 and re-solved on the next revision day.
**Python (starting from zero):** every problem gets a `.js` and a `.py` file. The algorithm is solved in JavaScript first (your stronger language), so the Python step is only about the *language*: each day Claude teaches just the Python that day's problem needs (e.g. Day 1: `for` loops, strings, `dict`, `len`). You write the rules down in your own words in [`python-notes.md`](python-notes.md). Expect the first ~2 weeks to run past 2 hours while Python is new; that settles once the basics are in. After about Week 4, you can start solving in Python first. Many NL backend/full-stack roles accept or prefer Python. (Python internals such as the GIL, asyncio and packaging are taught in the main program's Python module, not here.)
**Re-solve files** go in the same problem folder (`resolve-1.js`, `resolve-2.js`, …), and each one gets a row in that problem's Revision Log.

---

## 4. Revision system

- **Revision day (every Day 7), 2 hours:**
  1. **2 re-solves** from a blank file in JS + Python, timed (35 min each) and talking aloud. Pick in this order: this week's 🔴 → this week's 🟡 → the oldest problem not touched for 21+ days.
  2. **JavaScript practice (30–40 min):** interview questions on JS concepts (predict-the-output, closures, `this`, the event loop, promises/async, prototypes, array methods, immutability), starting from the open gaps in `fullstack-interview-prep/progress/session-log.md`. Answers go in the interview book.
  3. **10 min:** update `pattern recognition.md` with the week's pattern section.
- **Daily recall (Chunk 0)** keeps yesterday's problems alive at almost no cost.
- **Mastered** = latest re-solve is ✅ + you can explain it in 3 minutes + you can answer 2 follow-ups. Only then is a 🔴/🟡 upgraded.

---

## 5. The schedule

### Week 1 · Review + Hashing + Two Pointers (Days 1–7, Dec 6 – Dec 12)

Fix the weakest base first: HashMap/frequency counting and two-pointer reasoning. Everything later (sliding window, prefix sum, graphs) leans on hash maps.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 1 | Dec 6 | 🔁 Valid Anagram | 🔁 Container With Most Water | `arrays/easy`, `arrays/medium` |
| 2 | Dec 7 | 🟡 Group Anagrams | 🟡 Top K Frequent Elements | `arrays/medium` |
| 3 | Dec 8 | 🟡 Longest Consecutive Sequence | 🟡 Product of Array Except Self | `arrays/medium` |
| 4 | Dec 9 | 🟡 Valid Sudoku | 🟡 Spiral Matrix | `arrays/medium` |
| 5 | Dec 10 | 🟢 Remove Duplicates from Sorted Array | 🟡 Sort Colors | `arrays/easy`, `arrays/medium` |
| 6 | Dec 11 | 🔴 Trapping Rain Water | 🟡 Boats to Save People | `arrays/hard`, `arrays/medium` |
| 7 | Dec 12 | **Revision:** 🔁 Number of Good Pairs + 🟨 JS practice | 🔁 Best Time to Buy and Sell Stock | `arrays/easy` |

### Week 2 · Sliding Window (Days 8–14, Dec 13 – Dec 19)

Fixed and variable windows. The question to master: when does the window grow, when does it shrink, and what does it store?

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 8 | Dec 13 | 🔁 Longest Substring Without Repeating Characters | 🟢 Maximum Average Subarray I | `arrays/medium`, `sliding-window/easy` |
| 9 | Dec 14 | 🟡 Minimum Size Subarray Sum | 🟡 Max Consecutive Ones III | `sliding-window/medium` |
| 10 | Dec 15 | 🟡 Longest Repeating Character Replacement | 🟡 Fruit Into Baskets | `sliding-window/medium` |
| 11 | Dec 16 | 🟡 Permutation in String | 🟡 Find All Anagrams in a String | `sliding-window/medium` |
| 12 | Dec 17 | 🟡 Subarray Product Less Than K | 🟢 Contains Duplicate II | `sliding-window/medium`, `sliding-window/easy` |
| 13 | Dec 18 | 🔴 Minimum Window Substring | 🔴 Sliding Window Maximum | `sliding-window/hard` |
| 14 | Dec 19 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 3 · Prefix Sum + Stack (Days 15–21, Dec 20 – Dec 26)

Prefix sum + hash map (the 'have I seen sum − k before?' trick), then the stack basics.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 15 | Dec 20 | 🟢 Find Pivot Index | 🟢 Range Sum Query - Immutable | `prefix-sum/easy` |
| 16 | Dec 21 | 🟡 Subarray Sum Equals K | 🟡 Contiguous Array | `prefix-sum/medium` |
| 17 | Dec 22 | 🟡 Continuous Subarray Sum | 🟡 Subarray Sums Divisible by K | `prefix-sum/medium` |
| 18 | Dec 23 | 🟢 Valid Parentheses | 🟡 Min Stack | `stack/easy`, `stack/medium` |
| 19 | Dec 24 | 🟡 Evaluate Reverse Polish Notation | 🟡 Decode String | `stack/medium` |
| 20 | Dec 25 | 🟡 Asteroid Collision | 🟡 Simplify Path | `stack/medium` |
| 21 | Dec 26 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 4 · Monotonic Stack, Queue & Design (Days 22–28, Dec 27 – Jan 2)

'Next greater/smaller' problems, plus small class-design problems, which product companies like because they look like real code.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 22 | Dec 27 | 🟡 Daily Temperatures | 🟢 Next Greater Element I | `stack/medium`, `stack/easy` |
| 23 | Dec 28 | 🟡 Online Stock Span | 🟡 Remove K Digits | `stack/medium` |
| 24 | Dec 29 | 🟡 Car Fleet | 🔴 Largest Rectangle in Histogram | `stack/medium`, `stack/hard` |
| 25 | Dec 30 | 🟢 Implement Queue using Stacks | 🟡 Design Circular Queue | `queue/easy`, `queue/medium` |
| 26 | Dec 31 | 🟢 Number of Recent Calls | 🟡 Design Browser History | `queue/easy`, `stack/medium` |
| 27 | Jan 1 | 🟡 Remove All Adjacent Duplicates in String II | 🟡 Basic Calculator II | `stack/medium` |
| 28 | Jan 2 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 5 · Binary Search (Days 29–35, Jan 3 – Jan 9)

Classic search, then 'binary search on the answer': the senior-level skill of noticing a hidden monotonic condition.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 29 | Jan 3 | 🟢 Binary Search | 🟢 Search Insert Position | `binary-search/easy` |
| 30 | Jan 4 | 🟢 First Bad Version | 🟡 Find First and Last Position of Element in Sorted Array | `binary-search/easy`, `binary-search/medium` |
| 31 | Jan 5 | 🟡 Search a 2D Matrix | 🟡 Find Peak Element | `binary-search/medium` |
| 32 | Jan 6 | 🟡 Find Minimum in Rotated Sorted Array | 🟡 Search in Rotated Sorted Array | `binary-search/medium` |
| 33 | Jan 7 | 🟡 Koko Eating Bananas | 🟡 Capacity To Ship Packages Within D Days | `binary-search/medium` |
| 34 | Jan 8 | 🟡 Time Based Key-Value Store | 🔴 Split Array Largest Sum | `binary-search/medium`, `binary-search/hard` |
| 35 | Jan 9 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 6 · Linked List (Days 36–42, Jan 10 – Jan 16)

Pointer rewiring with diagrams (your 'arrow rule' applies directly), fast & slow pointers, and LRU Cache, one of the most-asked design problems.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 36 | Jan 10 | 🟢 Reverse Linked List | 🟢 Merge Two Sorted Lists | `linked-list/easy` |
| 37 | Jan 11 | 🟢 Linked List Cycle | 🟢 Middle of the Linked List | `linked-list/easy` |
| 38 | Jan 12 | 🟡 Remove Nth Node From End of List | 🟢 Palindrome Linked List | `linked-list/medium`, `linked-list/easy` |
| 39 | Jan 13 | 🟡 Reorder List | 🟡 Add Two Numbers | `linked-list/medium` |
| 40 | Jan 14 | 🟡 Linked List Cycle II | 🟡 Copy List with Random Pointer | `linked-list/medium` |
| 41 | Jan 15 | 🟡 LRU Cache | 🔴 Reverse Nodes in k-Group | `linked-list/medium`, `linked-list/hard` |
| 42 | Jan 16 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 7 · Binary Trees (Days 43–49, Jan 17 – Jan 23)

Recursion done properly: what does each call return, and what does the parent do with it? DFS, then BFS with a queue.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 43 | Jan 17 | 🟢 Maximum Depth of Binary Tree | 🟢 Invert Binary Tree | `trees/easy` |
| 44 | Jan 18 | 🟢 Same Tree | 🟢 Symmetric Tree | `trees/easy` |
| 45 | Jan 19 | 🟢 Diameter of Binary Tree | 🟢 Balanced Binary Tree | `trees/easy` |
| 46 | Jan 20 | 🟢 Subtree of Another Tree | 🟡 Path Sum II | `trees/easy`, `trees/medium` |
| 47 | Jan 21 | 🟡 Binary Tree Level Order Traversal | 🟡 Binary Tree Right Side View | `trees/medium` |
| 48 | Jan 22 | 🟡 Lowest Common Ancestor of a Binary Tree | 🟡 Count Good Nodes in Binary Tree | `trees/medium` |
| 49 | Jan 23 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 8 · BST, Tree Construction & Trie (Days 50–56, Jan 24 – Jan 30)

BST properties, building and serialising trees, and tries. Search Suggestions is autocomplete, a very 'product' problem.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 50 | Jan 24 | 🟡 Validate Binary Search Tree | 🟡 Kth Smallest Element in a BST | `trees/medium` |
| 51 | Jan 25 | 🟡 Lowest Common Ancestor of a Binary Search Tree | 🟡 Delete Node in a BST | `trees/medium` |
| 52 | Jan 26 | 🟡 Construct Binary Tree from Preorder and Inorder Traversal | 🟡 Binary Tree Zigzag Level Order Traversal | `trees/medium` |
| 53 | Jan 27 | 🔴 Binary Tree Maximum Path Sum | 🔴 Serialize and Deserialize Binary Tree | `trees/hard` |
| 54 | Jan 28 | 🟡 Implement Trie (Prefix Tree) | 🟡 Design Add and Search Words Data Structure | `trie/medium` |
| 55 | Jan 29 | 🟡 Search Suggestions System | 🔴 Word Search II | `trie/medium`, `trie/hard` |
| 56 | Jan 30 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 9 · Heap & Intervals (Days 57–63, Jan 31 – Feb 6)

JavaScript has no built-in heap: write a MinHeap class once (Day 57) and reuse it. Intervals = sort first, then sweep.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 57 | Jan 31 | 🟢 Kth Largest Element in a Stream | 🟢 Last Stone Weight | `heap/easy` |
| 58 | Feb 1 | 🟡 Kth Largest Element in an Array | 🟡 K Closest Points to Origin | `heap/medium` |
| 59 | Feb 2 | 🟡 Task Scheduler | 🟡 Top K Frequent Words | `heap/medium` |
| 60 | Feb 3 | 🔴 Find Median from Data Stream | 🔴 Merge k Sorted Lists | `heap/hard` |
| 61 | Feb 4 | 🟡 Merge Intervals | 🟡 Insert Interval | `intervals/medium` |
| 62 | Feb 5 | 🟡 Non-overlapping Intervals | 🟡 Minimum Number of Arrows to Burst Balloons | `intervals/medium` |
| 63 | Feb 6 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 10 · Greedy & Backtracking (Days 64–70, Feb 7 – Feb 13)

Greedy: prove the local choice is safe (your Best Time / Container gap). Backtracking: choose → explore → un-choose.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 64 | Feb 7 | 🟡 Maximum Subarray | 🟡 Jump Game | `greedy/medium` |
| 65 | Feb 8 | 🟡 Jump Game II | 🟡 Gas Station | `greedy/medium` |
| 66 | Feb 9 | 🟡 Partition Labels | 🟡 Hand of Straights | `greedy/medium` |
| 67 | Feb 10 | 🟡 Subsets | 🟡 Combination Sum | `backtracking/medium` |
| 68 | Feb 11 | 🟡 Permutations | 🟡 Subsets II | `backtracking/medium` |
| 69 | Feb 12 | 🟡 Letter Combinations of a Phone Number | 🟡 Word Search | `backtracking/medium` |
| 70 | Feb 13 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 11 · Backtracking (finish) + Graphs I (Days 71–77, Feb 14 – Feb 20)

Grids are graphs. BFS for shortest steps, DFS for 'explore everything connected'.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 71 | Feb 14 | 🟡 Combination Sum II | 🟡 Generate Parentheses | `backtracking/medium` |
| 72 | Feb 15 | 🟡 Palindrome Partitioning | 🔴 N-Queens | `backtracking/medium`, `backtracking/hard` |
| 73 | Feb 16 | 🟡 Number of Islands | 🟡 Max Area of Island | `graphs/medium` |
| 74 | Feb 17 | 🟡 Clone Graph | 🟡 Rotting Oranges | `graphs/medium` |
| 75 | Feb 18 | 🟡 Pacific Atlantic Water Flow | 🟡 Surrounded Regions | `graphs/medium` |
| 76 | Feb 19 | 🟡 01 Matrix | 🟡 Shortest Path in Binary Matrix | `graphs/medium` |
| 77 | Feb 20 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 12 · Graphs II (Days 78–84, Feb 21 – Feb 27)

Dependencies (topological sort), union-find, and weighted shortest paths (Dijkstra).

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 78 | Feb 21 | 🟡 Course Schedule | 🟡 Course Schedule II | `graphs/medium` |
| 79 | Feb 22 | 🟡 Number of Provinces | 🟡 Redundant Connection | `graphs/medium` |
| 80 | Feb 23 | 🟡 Accounts Merge | 🟡 Is Graph Bipartite? | `graphs/medium` |
| 81 | Feb 24 | 🔴 Word Ladder | 🟡 Evaluate Division | `graphs/hard`, `graphs/medium` |
| 82 | Feb 25 | 🟡 Network Delay Time | 🟡 Cheapest Flights Within K Stops | `graphs/medium` |
| 83 | Feb 26 | 🟡 Path With Minimum Effort | 🟡 Min Cost to Connect All Points | `graphs/medium` |
| 84 | Feb 27 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 13 · Dynamic Programming I (Days 85–91, Feb 28 – Mar 6)

Always three ways: recursion → memoisation → tabulation. Name the state in one sentence before coding.

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 85 | Feb 28 | 🟢 Climbing Stairs | 🟢 Min Cost Climbing Stairs | `dp/easy` |
| 86 | Mar 1 | 🟡 House Robber | 🟡 House Robber II | `dp/medium` |
| 87 | Mar 2 | 🟡 Coin Change | 🟡 Decode Ways | `dp/medium` |
| 88 | Mar 3 | 🟡 Word Break | 🟡 Longest Increasing Subsequence | `dp/medium` |
| 89 | Mar 4 | 🟡 Maximum Product Subarray | 🟡 Partition Equal Subset Sum | `dp/medium` |
| 90 | Mar 5 | 🟡 Unique Paths | 🟡 Minimum Path Sum | `dp/medium` |
| 91 | Mar 6 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Week 14 · Dynamic Programming II + Bits (Days 92–98, Mar 7 – Mar 13)

Two-string DP and state machines, then a light pass over bit tricks (rare in NL loops, so kept small).

| Day | Date | Problem 1 | Problem 2 | Folder |
| --: | --- | --- | --- | --- |
| 92 | Mar 7 | 🟡 Longest Common Subsequence | 🟡 Edit Distance | `dp/medium` |
| 93 | Mar 8 | 🟡 Longest Palindromic Substring | 🟡 Palindromic Substrings | `dp/medium` |
| 94 | Mar 9 | 🟡 Coin Change II | 🟡 Target Sum | `dp/medium` |
| 95 | Mar 10 | 🟡 Best Time to Buy and Sell Stock II | 🟡 Best Time to Buy and Sell Stock with Cooldown | `dp/medium` |
| 96 | Mar 11 | 🟢 Single Number | 🟢 Missing Number | `bits-math/easy` |
| 97 | Mar 12 | 🟢 Counting Bits | 🟡 Pow(x, n) | `bits-math/easy`, `bits-math/medium` |
| 98 | Mar 13 | **Revision:** 🔁 re-solve #1 + 🟨 JS practice | 🔁 re-solve #2 | (each problem's own folder) |

### Days 99–100 · Final mocks (Mar 14 – Mar 15)

| Day | Date | Task |
| --: | --- | --- |
| 99 | Mar 14 | **Netherlands-style mock:** 2 unseen mediums, 45 min each: clarify, talk aloud, write clean code, test it yourself, discuss trade-offs |
| 100 | Mar 15 | **Final review:** re-solve the 2 🔴 you fear most + read all of `pattern recognition.md` + decide the maintenance plan (1 problem/day + weekly unseen medium) |

---

## 6. If a day breaks

- The 2 problems **move to the next day**; topics are never skipped, because later weeks build on earlier ones.
- Never let two days in a row slip (same rule as `CONSISTENCY.md`). On a bad day, do the smallest honest unit: Chunks 0–2 for one problem, and finish tomorrow.
- If you fall behind by more than 3 days, cut from the **end** of a week (the 🔴 Hard), not from the start.

---

## 7. Beyond DSA: what else wins an NL offer (tracked in `fullstack-interview-prep`)

DSA gets you through the coding rounds; it isn't enough on its own. These live in the main program, and are listed here so nothing gets forgotten:

| Area | Where it's tracked |
| --- | --- |
| System design (senior rounds) | `system-design/README.md` |
| Behavioural STAR stories: ownership, disagreement, feedback, failure (direct, concise style) | `interview/interview-book.md` |
| AI Knowledge Base deep dive + CV defence | `interview/resume-defense.md` |
| Visa: Highly Skilled Migrant route + **IND recognised-sponsor register** (check each company *before* applying) | `career/netherlands-roadmap.md`: tasks R1–R3 |
| CV in a European format, LinkedIn set to NL + "open to relocation" | `career/netherlands-roadmap.md` |
| Target-company list, each verified against the sponsor register | `career/netherlands-roadmap.md` |

---

## 8. Why 184 core problems, not 200

100 days × 2 = 200 slots, but not all of them are new problems:

| Slots | Used for |
| --: | --- |
| 165 | **New problems** |
| 28 | 14 revision days × 2 re-solves |
| 3 | Re-solves on normal days (Day 1: Valid Anagram + Container; Day 8: Longest Substring) |
| 4 | Days 99–100: final mocks |
| **200** | |

165 new + the 19 you'd already solved = **184 core problems**. The old 200-problem list was a wish list with no revision built in; it would have meant learning without consolidating. Of its 181 unsolved problems, 136 are in the core plan, 29 more-relevant ones were added (e.g. LRU-style design problems, Search Suggestions, Basic Calculator II, Dijkstra), and **all 45 others are in the Bonus list** at the bottom of [`progress.md`](progress.md). Nothing was thrown away. Pick bonus problems only after the day's 2 are done.
