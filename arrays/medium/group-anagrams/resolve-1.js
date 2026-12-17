// Re-solve 1 (2026-12-16 → 17): blank file, no help ✅

// Version 1: sorted word as the key, O(n · k log k)
var groupAnagramsSorted = function(strs) {
const map=new Map();
for(let word of strs){
    const key=word.split("").sort().join("");
    if(map.has(key)){
        map.get(key).push(word)
    }else{
        map.set(key,[word])
    }
}
return Array.from(map.values())
};

// Version 2: 26-letter count as the key, O(n · k)
var groupAnagrams = function(strs) {
    let group = new Map();

    for (let i = 0; i < strs.length; i++) {
        let count = Array(26).fill(0);

        for (let j = 0; j < strs[i].length; j++) {
            let char = strs[i][j];

            let index = char.charCodeAt(0) - "a".charCodeAt(0);

            count[index]++;
        }

        let key = count.join("#");

        if (group.has(key)) {
            group.get(key).push(strs[i]);
        } else {
            group.set(key, [strs[i]]);
        }
    }

    return Array.from(group.values());
};
