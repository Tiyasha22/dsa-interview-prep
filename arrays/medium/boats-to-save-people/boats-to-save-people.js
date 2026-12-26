// First solve (2026-12-26): own code; forgot the sort at first and added it; then refactored the shared steps
/**
 * @param {number[]} people
 * @param {number} limit
 * @return {number}
 */
var numRescueBoats = function(people, limit) {
    people.sort((a,b)=>a-b)
    let left=0;
    let right=people.length-1;
    let boat=0;
    while(left<=right){
        if(people[left]+people[right]<=limit){
            left++;
        }
       right--;
            boat++
    }
    return boat
};
