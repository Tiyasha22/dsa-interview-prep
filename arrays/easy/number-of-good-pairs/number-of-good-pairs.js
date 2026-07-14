// brute-force
var numIdenticalPairs = function (nums) {
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        count++;
      }
    }
  }

  return count;
};
//hashmap:
/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function (nums) {
  let frequency = {};
  let count = 0;

  for (let num of nums) {
    if (frequency[num]) {
      count += frequency[num];
    }

    frequency[num] = (frequency[num] || 0) + 1;
  }

  return count;
};
