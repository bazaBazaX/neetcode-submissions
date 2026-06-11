class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let b = numbers.length-1
        for(let i = 0; i < numbers.length; i++) {
            if((numbers[i] + numbers[b]) == target) {
                return [i+1, b+1]
            } else {
                if((numbers[i] + numbers[b]) > target) {
                    b--;
                    i--;
                } else {
                    continue
                }
            }
        }
    }
}
