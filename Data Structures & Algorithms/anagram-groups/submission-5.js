class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let used = []
        let finish = []
        for(let i = 0; i < strs.length; i++) {
            let finishGroup = []
            let leadItemIndex = i
            let leadItem = strs[i]
            let leadItemSorted = leadItem.split("").sort().join("")

            if (used.includes(leadItemSorted) == true) continue

            for(let r of strs) {
                let theSortedItem = r.split("").sort().join("")

                if (theSortedItem == leadItemSorted) {
                    finishGroup.push(r)
                    console.log("added")
                }
            }
            used.push(leadItemSorted)
            finish.push(finishGroup)
        }
        return finish
    }
}
