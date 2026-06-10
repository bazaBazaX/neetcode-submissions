class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let finish = []

        for(let r = 0; r < nums.length; r++) {
            let theNum = nums[r]
            let theNumIndex = r
            let fin = 1
            for(let i = 0; i < nums.length; i++) {
                if (theNumIndex == i) continue
                fin *= nums[i]
                console.log(fin)
            }
            finish.push(fin)
        }

        return finish
    }
}
