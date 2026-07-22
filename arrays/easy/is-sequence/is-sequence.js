var isSubsequence = function (s, t) {
  let i = (j = 0);
  while (i < s.length && j < t.length) {
    if (s[i] == t[j]) {
      i++;
      j++;
    } else j++;
  }
  if (i == s.length) return true;
  else return false;
};

//brute force
var isSubsequence = function (s, t) {
  let start = 0;

  for (let i = 0; i < s.length; i++) {
    let found = false;

    for (let j = start; j < t.length; j++) {
      if (s[i] === t[j]) {
        found = true;
        start = j + 1; // Next search starts after this match
        break;
      }
    }

    if (!found) {
      return false;
    }
  }

  return true;
};
