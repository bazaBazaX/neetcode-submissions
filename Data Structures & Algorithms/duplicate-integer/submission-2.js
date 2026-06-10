class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hasBeen = []

        for (let r of nums) {
            if (hasBeen.includes(r)) {
                return true
            }
            hasBeen.push(r)
        }
        return false
    }
}
