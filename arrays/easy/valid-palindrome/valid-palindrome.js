//brute force 1
/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
  let cleaned = "";

  // Build a new string containing only lowercase letters and digits
  for (let ch of s.toLowerCase()) {
    if ((ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9")) {
      cleaned += ch;
    }
  }

  let reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
};
//brute force using regex

var isPalindrome = function (s) {
  let cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");

  let reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
};
//optimal solution
var isPalindrome = function (s) {
  s = s.toLowerCase();
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    if (!s[left].match(/[a-z0-9]/i)) {
      ++left;
    } else if (!s[right].match(/[a-z0-9]/i)) {
      --right;
    } else if (s[left] === s[right]) {
      ++left;
      --right;
    } else {
      return false;
    }
  }
  return true;
};
