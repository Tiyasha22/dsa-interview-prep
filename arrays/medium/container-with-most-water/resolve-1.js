// Re-solve 1: solved on paper 2026-12-08, typed up 2026-12-09
/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let left=0;
    let right=height.length-1;
    let maxArea=0;
    while(left<right){
        let width= right-left;
        let minHeight= Math.min(height[left],height[right]);
        let area=width*minHeight;
        if(area>maxArea){
            maxArea=area;
        }
        if(height[left]<height[right]){
            left++
        }
        else{
            right--
        }
    }
    return maxArea
};
