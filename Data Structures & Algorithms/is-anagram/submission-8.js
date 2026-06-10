class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if (s.length !== t.length) return false

        s = s.split("")
        t = t.split("")
        s = s.sort();
        t = t.sort();

        console.log(s)
        console.log(t)

        for(let i = 0; i < s.length; i++) {
            if (s[i] !== t[i]) {
                return false
            }
        }
        return true
    }
}
