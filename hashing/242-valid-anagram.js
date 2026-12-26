const s = "anagram";
const t = "nagaram";

function isAnagram(s, t) {
    if (s.length !== t.length) return false;

    const count = new Map();

    for (const char of s) {
        count.set(char, (count.get(char) || 0) + 1)
    }

    for (const char of t) {
        if(!count.get(char)) return false;
        count.set(char, count.get(char) - 1)
    }

    return true;
}

const result = isAnagram(s, t);
console.log(result); // Output: true