// Revise (2026-12-20): written on my own; bugs fixed myself (nums[position] → result[position], < → <=)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let left=0;
    let right=nums.length-1;
    let position=nums.length-1;
    let result=Array(nums.length).fill(0);
    while(left<=right){
        if(nums[left]*nums[left]>nums[right]*nums[right]){
            result[position]=nums[left]*nums[left];
            left++;
        }
        else{
            result[position]=nums[right]*nums[right];
            right--;
        }
        position--;

    }
    return result;
};
