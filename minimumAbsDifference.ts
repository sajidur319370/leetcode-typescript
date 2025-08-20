function minimumAbsDifference(arr: number[]): number[][] {
  // Sort the input array in non-decreasing order
  arr.sort((a, b) => a - b);

  let minDifference = Number.MAX_SAFE_INTEGER;

  const n = arr.length;

  for (let i = 0; i < n - 1; ++i) {
    minDifference = Math.min(minDifference, arr[i + 1] - arr[i]);
  }

  const result: number[][] = [];

  for (let i = 0; i < n - 1; ++i) {
    if (arr[i + 1] - arr[i] === minDifference) {
      result.push([arr[i], arr[i + 1]]);
    }
  }

  return result;
}

console.log(minimumAbsDifference([1, 2, 3, 1, 2, 3]));
console.log(minimumAbsDifference([3, 8, -10, 23, 19, -4, -14, 27]));
