//optimal sol:
var reverseString = function (s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
};

//brute force:
var reverseString = function (s) {
  let reversed = [];

  for (let i = s.length - 1; i >= 0; i--) {
    reversed.push(s[i]);
  }

  for (let i = 0; i < s.length; i++) {
    s[i] = reversed[i];
  }
};
