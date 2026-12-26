// Re-solve 2 (2026-12-26): blank file, code correct first time
var maxArea = function(height) {
    let left=0;
    let right=height.length-1;
    let maxArea=0;
    while(left<right){
        let width=right-left;
        let area=width*Math.min(height[left],height[right])
        if(area>maxArea){
            maxArea=area
        }
        if(height[left]>height[right]){
            right--
        }
        else{
            left++
        }
    }
    return maxArea
};
