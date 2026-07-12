## What is an array?

array is a collection of elements stored in contiguous memory locations.

Think of an array like numbered lockers:

If I know locker 7, I can go directly to it.
I don't need to check lockers 1–6 first.

That's why arrays are excellent when you need fast index-based access.

Key takeaway:

Use arrays when you need to access elements quickly by their position.

## Why are insertions expensive?

When you insert an element in the middle of an array, every element after that position has to shift one place to the right.That shifting makes insertion O(n).

Exception: Appending to the end of a dynamic array (like JavaScript's push) is typically amortized O(1).

## When should I NOT use an array?

Avoid arrays when:

1. Frequent insertions/deletions in the middle

Example:

Music playlist where songs are constantly inserted between others.

A linked list may be a better fit.
. Fast lookups by key are needed

Instead of searching an array every time:

Find user with id = 42

Use a HashMap for average O(1) lookup. 3. The size changes dramatically and you need efficient insertions/removals

Depending on the language and use case, another data structure (linked list, deque, etc.) may be more appropriate.

4. You don't care about ordering but need fast membership tests

Example:

Is 27 present?

A HashSet is usually a better choice.

## When should I think of arrays? /Recognition clues

✔ contiguous memory
✔ index access
✔ in-place modification
✔ traversal
✔ prefix computation

## Common mistakes

- Off-by-one errors
- Going out of bounds
- Forgetting edge cases
- Modifying the array while iterating incorrectly

## Time Complexities

Access: O(1)
Search: O(n)
Insert (end): O(1) amortized
Insert (middle): O(n)
Delete: O(n)
Traversal: O(n)

## Common Patterns

- Traversal
- Simulation
- In-place modification
- Prefix Sum
- Two Pointers
- Sliding Window
- Binary Search (sorted arrays)

## Useful Tricks

- Draw indices before writing code.
- Dry run the algorithm on a small example (3–5 elements).
- Understand the relationship between indices before coding. Ask questions like:
  Is i related to i+1?
  Is the answer based on nums[i]?
  Is it based on nums[nums[i]]?
  Can I calculate the destination index directly?

Many array problems are really index mapping problems.

- Start with the brute force solution, then optimize.
- Ask if the problem can be solved **in-place** before creating a new array.
- Check for off-by-one errors (`<` vs `<=`). i < n vs i <=n
- Maintain a loop invariant (what is guaranteed to be true after each iteration?).
- Before using nested loops, ask if a single traversal is sufficient.
- Read the constraints first—they often hint at the expected complexity.
- Use meaningful variable names (`left`, `right`, `readIndex`, `writeIndex`) while learning.
- Think in terms of **patterns**, not specific problems.
- Explain the solution in plain English before writing code.
