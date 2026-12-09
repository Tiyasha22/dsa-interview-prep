// First solve: 2026-12-09 (looked up Object.values vs Object.keys)
/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    let group={}
    for(let i=0;i<strs.length;i++){
        let key=strs[i].split("").sort().join("");
        if(group[key]){
            group[key].push(strs[i])
        }
        else{
            group[key]=[strs[i]]
        }
    }
    return Object.values(group)
};
