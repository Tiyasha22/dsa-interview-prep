# Problem Name

rich-customer-wealth :leetcode 1672
**Difficulty:**
easy

**Pattern:**
2D Array
Nested Loops
Traversal
Running Aggregation
Maximum

**Study Day:**3
**Date:**
13th july

---

## Problem Link

https://leetcode.com/problems/richest-customer-wealth/description/

## Problem Statement (in my own words)

Given a 2D array where each row represents a customer's bank accounts, compute each customer's total wealth and return the maximum wealth among all customers.

# Step 1 — Understanding the Problem

### Inputs

accounts = [[1,2,3],[3,2,1]]

### Outputs

6
Explanation:
1st customer has wealth = 1 + 2 + 3 = 6
2nd customer has wealth = 3 + 2 + 1 = 6
Both customers are considered the richest with a wealth of 6 each, so return 6.

### Constraints

m == accounts.length
n == accounts[i].length
1 <= m, n <= 50
1 <= accounts[i][j] <= 100

### Clarifying Questions

If this were an interview, what questions would I ask before coding?
Should I return the maximum wealth, or the index of the richest customer?

---

# Step 2 — Brute Force

### Idea

I'll iterate through each customer's accounts using an outer loop. For every customer, I'll use an inner loop to calculate their total wealth by summing all their account balances. After calculating that customer's wealth, I'll compare it with the maximum wealth seen so far and update it if necessary. Once I've processed all customers, I'll return the maximum wealth.

### Why it works

Each customer's wealth is independent of the others.The algorithm computes the total wealth for one customer at a time and immediately compares it with the maximum wealth seen so far.Since every customer is processed exactly once, the final maximum wealth is guaranteed to be correct.

### Why it is not optimal

The brute-force approach is already optimal.
Every bank account must be visited at least once to determine the richest customer, so O(m × n) is the best possible time complexity.

---

# Step 3 — Key Observation

## Each customer's wealth can be computed independently.There is no repeated computation to optimize.Instead of storing every customer's wealth, update the maximum immediately after computing each customer's total wealth.

# Step 4 — Optimal Solution

For this question, the brute force solution appears to be the optimal solution as well

---

# Step 5 — Dry Run

Walk through one example step by step.

## Dry Run

### Input

```text
accounts = [
    [1, 5],
    [7, 3],
    [3, 5]
]
```

### Initial State

```text
maxWealth = 0
```

---

### Customer 0

```text
wealth = 0

wealth += 1  → 1
wealth += 5  → 6

maxWealth = max(0, 6) = 6
```

---

### Customer 1

```text
wealth = 0

wealth += 7  → 7
wealth += 3  → 10

maxWealth = max(6, 10) = 10
```

---

### Customer 2

```text
wealth = 0

wealth += 3  → 3
wealth += 5  → 8

maxWealth = max(10, 8) = 10
```

---

### Final Answer

```text
return 10
```

### Summary Table

| Customer | Account Balances | Total Wealth | maxWealth |
| -------- | ---------------- | -----------: | --------: |
| 0        | [1, 5]           |            6 |         6 |
| 1        | [7, 3]           |           10 |        10 |
| 2        | [3, 5]           |            8 |        10 |

### Loop Invariant

After processing each customer, `maxWealth` stores the maximum wealth among all customers processed so far.

---

# Step 6 — Complexity Analysis

**Time Complexity**
The outer loop iterates over every customer, and the inner loop iterates over every account for that customer. Since every account balance is visited exactly once, the time complexity is O(m × n), where m is the number of customers and n is the number of accounts per customer.
**Space Complexity**
O(1)

Only two extra variables are used:

- wealth
- maxWealth

No additional arrays or data structures are created.

---

# Step 7 — Edge Cases

• One customer
• One bank account
• All customers have the same wealth
• One customer has significantly more wealth than others

---

# Step 8 — Mistakes I Made

• I immediately thought of maintaining maxWealth but forgot I first needed to compute each customer's total wealth.

• I initially struggled to define the inner loop because I wasn't thinking in terms of traversing one row at a time.

• I learned that a 2D array is simply an array where each element is itself another array.

---

# Step 9 — Similar Problems

✓ Running Sum of 1D Array
✓ Matrix Diagonal Sum
✓ Find Numbers with Even Number of Digits
✓ Maximum Average Subarray I (future)
✓ Image Smoother (future)

---

# Step 10 — Interview Explanation

I use an outer loop to iterate through each customer. For every customer, I initialize wealth to 0 and use an inner loop to sum all of their bank balances. Once I have the customer's total wealth, I compare it with the maximum wealth seen so far and update maxWealth if necessary. After processing all customers, I return maxWealth."

## Follow up:

"Can we avoid the inner loop?"
-No,Because to know one customer's wealth, you have to add all of their bank balances.

---

## Recognition cues:

• Input is a 2D array.
• Need to process each row independently.
• Need to compute an aggregate value (sum).
• Need to keep track of the maximum.
• No information from previous rows is required.

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-13 | ✅ | moved from progress.md on 2026-12-06 |
| 1        | 19.7 |        |       |
| 2        |      |        |       |
| 3        |      |        |       |
