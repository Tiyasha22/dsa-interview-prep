// Optimised version (2026-12-09): 26-letter count as the key, O(n · k)
/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
      let group = {}
for (let i = 0; i < strs.length; i++) {
   let count=Array(26).fill(0);

	for(let j=0;j<strs[i].length;j++){
       
        let char = strs[i][j];
        count[char.charCodeAt(0)-"a".charCodeAt(0)]++
    }
        let key = count.join("#");
        if (group[key]) {
        group[key].push(strs[i]);
} else {
    group[key] = [strs[i]];
}
}
return Object.values(group);

};
