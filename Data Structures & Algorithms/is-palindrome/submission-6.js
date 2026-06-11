class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let filtered = s.toLowerCase().split("")
        for(let i = 0; i < filtered.length; i++) {
            if(!/[a-z0-9]/.test(filtered[i])) {
                filtered.splice(i, 1)
                i-=1
            }
        }
        for(let i = 0; i < filtered.length; i++) {
            if(filtered[i] != filtered[filtered.length-1-i]) return false
        }
        return true
    }
}
