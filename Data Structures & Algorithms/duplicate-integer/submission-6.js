class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for(let i = 0; i < nums.length-1; i++) {
            for(let b = i; b < nums.length-1; b++) {
                if(nums[i] == nums[b+1]) {
                    return true
                }
            }
        }
        return false
    }
}
