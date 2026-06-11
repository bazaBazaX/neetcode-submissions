class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let newNums = [...new Set(nums)]
        let groups = []
        for(let num of newNums) {
            let group = []
            for(let i = 0; i < nums.length; i++) {
                if(num == nums[i]) group.push(nums[i])
            }
            groups.push(group)
        }
        groups.sort((a, b) => b.length - a.length)
        let output = []
        for(let i = 0; i < k; i++) {
            output.push(groups[i][0])
        }
        return output
    }
}
