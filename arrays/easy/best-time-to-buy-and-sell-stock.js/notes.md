# Problem Name

Best Time to Buy and Sell Stock
**Difficulty:**

**Pattern:**
Array Traversal
Running Minimum
Greedy

**Study Day:**5
**Date:**18th July

---

## Problem Link

https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

## Problem Statement (in my own words)

Given an array where each element represents the stock price on a particular day, determine the maximum profit that can be earned by buying the stock once and selling it once in the future. The stock must be bought before it is sold. If no profit can be made, return 0.

---

# Step 1 — Understanding the Problem

### Inputs

prices = [7,1,5,3,6,4]

### Output: 5

Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.

### Constraints

1 <= prices.length <= 105
0 <= prices[i] <= 104

### Clarifying Questions

• Can I buy and sell only once?
• Must I buy before selling?
• If no profit is possible, should I return 0?
• Can prices contain duplicates?
• Can prices be 0?
• Is the array guaranteed to have at least one element?

---

# Step 2 — Brute Force

### Idea

I'll keep a variable maxProfit = 0. I'll loop over the array. For each day as the buying day, I'll use another loop starting from the next day to try every possible selling day. I'll calculate the profit and keep updating maxProfit.

### Why it works

The brute-force solution checks every possible buying day with every valid selling day after it. Since every possible transaction is considered, the maximum profit will always be found.
Time Complexity:

Outer loop = n

Inner loop = n

Total = O(n²)

Space Complexity:

O(1)

### Why it is not optimal

For every buying day, I repeatedly compare it with all future selling days. This causes many unnecessary comparisons because I only need the cheapest buying price seen so far, not every previous price.

# Step 3 — Key Observation

When considering selling on the current day, I don't need to remember every previous price.

I only need to know the minimum price seen so far because buying at the lowest price always gives the maximum possible profit for today's selling price.

Therefore, while traversing the array once, I maintain:

• minPrice → the cheapest buying price seen so far
• maxProfit → the best profit found so far

---

# Step 4 — Optimal Solution

Initialize minPrice as the first stock price and maxProfit as 0.

Traverse the array from the second day onward.

For each day's price:

1. Update minPrice if today's price is lower than any previous price.
2. Calculate the profit if I sold today.
3. If this profit is greater than maxProfit, update maxProfit.

After traversing the array, return maxProfit.

# Step 5 — Dry Run

Definitely add this.

Day Price minPrice currentProfit maxProfit
0 7 7 0 0
1 1 1 0 0
2 5 1 4 4
3 3 1 2 4
4 6 1 5 5
5 4 1 3 5

Return:

5

---

# Step 6 — Complexity Analysis

**Time Complexity**

The array is traversed once.
Each iteration performs constant work.
O(n)

**Space Complexity**
Only two variables are maintained:
minPrice
maxProfit
O(1)

---

# Step 7 — Edge Cases

• Only one day (profit = 0)
• Prices always decreasing
• Prices always increasing
• All prices are equal
• Minimum price occurs near the end
• Maximum profit occurs immediately after the minimum price

---

# Step 8 — Mistakes I Made

• I initially focused on remembering the highest selling price instead of the minimum buying price.
• I confused currentProfit with maxProfit.
• I thought I needed to compare every previous price instead of maintaining only the minimum price seen so far.

---

# Step 9 — Similar Problems

Maximum Difference Between Increasing Elements
Maximum Subarray (Kadane's Algorithm)
Best Time to Buy and Sell Stock II
Best Time to Buy and Sell Stock with Cooldown
Best Time to Buy and Sell Stock III

---

# Step 10 — Interview Explanation

I keep track of two things while traversing the array once. First, the minimum stock price I've seen so far, which represents the best possible buying day. Second, the maximum profit I've seen so far. For each day's price, I calculate the profit I'd make if I sold on that day using the minimum buying price seen earlier. If that profit is larger than the current maximum, I update it. Then I check if today's price is a new minimum for future transactions. Since I visit each price exactly once, the algorithm runs in O(n) time and uses O(1) extra space.

# Recognition clues

Use this pattern when:

✓ You need the maximum difference between two elements.
✓ The order of elements matters.
✓ One value must appear before another.
✓ You're asked for the best profit, maximum gain, or maximum difference.
✓ You can solve the problem by keeping track of the best value seen so far.

## follow up questions

• What if I could buy and sell multiple times?
• What if I had to pay a transaction fee?
• What if there was a cooldown day after selling?
• What if I could complete at most two transactions?

## Mental Model

Don't think of it as:
"When should I buy and when should I sell?"
Think of it as walking through the array asking two questions every day:
Have I found a cheaper buying price?
If yes, remember it.
If I sold today, would I make more profit than ever before?
If yes, update the maximum profit.

## psuedo code

minPrice = first price
maxProfit = 0

for every remaining price

    if today's price < minPrice
        update minPrice

    currentProfit = today's price - minPrice

    if currentProfit > maxProfit
        update maxProfit

return maxProfit

# Revision Log

| Revision | Date | Status | Notes |
| -------- | ---- | ------ | ----- |
| First solve | 2026-07-15 | 🔴 | moved from progress.md on 2026-12-06 |
| 1        |      |        |       |
| 2        |      |        |       |
| 3        |      |        |       |

---

## Pattern Learned

Running Minimum

While traversing an array, maintain the smallest value seen so far so future elements can use it to compute the best possible answer.

The key insight is that every future element only needs the best previous candidate, not all previous elements.

## IMPT:

ask:

"What information from the past do I actually need to remember?"
If the answer is just one value (minimum, maximum, running sum, frequency, etc.), maintain that value while traversing the array once.
