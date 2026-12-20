// First solve (2026-12-20): on my own; fixed myself: started i at 0, had the assignment reversed
/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
let x=0;
for(let i=1;i<nums.length;i++){
    if(nums[i]!==nums[x]){
        x=x+1;
        nums[x]=nums[i]
    }
}
return x+1
};
