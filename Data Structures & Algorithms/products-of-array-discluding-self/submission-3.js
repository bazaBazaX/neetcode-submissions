class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let len = nums.length
        let output = []
        for(let i in nums) {
            let result = 1
            for(let b in nums) {
                if(b == i) continue
                result = nums[b] * result
            }
            output.push(result);
        }
        return output
    }
}
