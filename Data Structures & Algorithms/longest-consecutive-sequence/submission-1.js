class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if(nums.length === 0) return 0

        nums.sort((a, b) => a - b)
        let finish = 1
        let tempFinish = 1

        console.log(nums)

        for(let i = 0; i < nums.length; i++) {
            if(nums[i] === nums[i - 1] + 1) {
                tempFinish++
            } else if(nums[i - 1] == nums[i]) {
                continue
            } else {
                finish = Math.max(tempFinish, finish)
                tempFinish = 1
            }
        }
        return Math.max(finish, tempFinish)
    }
}
