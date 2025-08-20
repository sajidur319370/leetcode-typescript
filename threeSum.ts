function threeSum(nums: number[]): number[][] {
  let result: number[][] = [];
  let n = nums.length;

  nums.sort((a, b) => a - b);

  for (let i = 0; i < n; i++) {
    // Skip duplicates for i
    if (i > 0 && nums[i] === nums[i - 1]) {
      continue;
    }

    // Two pointer technique
    let j = i + 1,
      k = n - 1;
    while (j < k) {
      let sum = nums[i] + nums[j] + nums[k];
      if (sum === 0) {
        result.push([nums[i], nums[j], nums[k]]);
        j++;
        k--;

        // Skip duplicates for j and k
        while (j < n && nums[j] === nums[j - 1]) {
          j++;
        }
        while (k > j && nums[k] === nums[k + 1]) {
          k--;
        }
      } else if (sum < 0) {
        j++;
      } else {
        k--;
      }
    }
  }

  return result;
}
console.log(threeSum([-1, 0, 1, 2, -1, -4, -2, -3, 3, 0, 4]));
const output = [
  [-4, 0, 4],
  [-4, 1, 3],
  [-3, -1, 4],
  [-3, 0, 3],
  [-3, 1, 2],
  [-2, -1, 3],
  [-2, 0, 2],
  [-1, -1, 2],
  [-1, 0, 1],
];
console.log(output);
