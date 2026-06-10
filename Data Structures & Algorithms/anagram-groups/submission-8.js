class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let used = []
        let sorted = strs.map(str => str.split("").sort())
        let anagrams = []
        for(let b = 0; b < strs.length; b++) {
            if(used.includes(strs[b])) continue
            let anagram = [strs[b]]
            used.push(strs[b])
            for(let i = b+1; i < strs.length; i++) {
                if(sorted[i].join("") == sorted[b].join("")) {
                    anagram.push(strs[i])
                    used.push(strs[i])
                }
            }
            anagrams.push(anagram)
        }
        return anagrams
    }
}
