var moveZeroes = function (nums) {
  let write = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] != 0) {
      nums[write] = nums[i];
      write++;
    }
  }
  for (let i = write; i < nums.length; i++) {
    nums[i] = 0;
  }
};

//approach 2:
var moveZeroes = function (nums) {
  let write = 0;

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      // Swap the current non-zero element with the element at write
      [nums[write], nums[read]] = [nums[read], nums[write]];

      // The next non-zero should go after this one
      write++;
    }
  }
};
