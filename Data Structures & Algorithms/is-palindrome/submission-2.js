class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let removeSymbols = [" ", ",", ".", ";", "?", "!", "'", ":"]
        s = s.split("")
        let count = 0
        let next = s[count]
        while(next !== undefined) {
            next = s[count]
            if(removeSymbols.includes(next)) {
                s.splice(count, 1)
                continue
            }
            count++
        }
        let i = 0
        let r = s.length - 1
        while(r > i) {
            let first = s[i].toLowerCase();
            let second = s[r].toLowerCase();
            if(first == second) {
                i++;
                r--;
                continue
            }
            return false
        }
        return true
    }
}