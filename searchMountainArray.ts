function findInMountainArray(target: number, mountainArr: number[]): number {
  let n = mountainArr.length;
  let lb = 0;
  let rb = n - 1;
  let peekIndex: number = 0;

  while (lb < rb) {
    let mid = Math.floor((rb + lb) / 2);

    if (mountainArr[mid] < mountainArr[mid + 1]) {
      lb = mid + 1;
    } else {
      rb = mid;
    }
    peekIndex = lb;
  }

  let Left_low = 0;
  let left_high = peekIndex;
  let right_low = peekIndex + 1;
  let right_high = n - 1;

  let searchIndex = -1;

  if (searchIndex === -1) {
    while (left_high >= Left_low) {
      let result = Left_low + Math.floor((left_high - Left_low) / 2);
      if (mountainArr[result] == target) {
        searchIndex = result;
      }
      if (mountainArr[result] > target) {
        left_high = result - 1;
      } else {
        Left_low = result + 1;
      }
    }
  }
  if (searchIndex === -1) {
    while (right_low <= right_high) {
      let result = right_low + Math.floor((right_high - right_low) / 2);
      if (mountainArr[result] == target) {
        searchIndex = result;
      }
      if (mountainArr[result] < target) {
        right_high = result - 1;
      } else {
        right_low = result + 1;
      }
    }
  }

  return searchIndex;
}
console.log(findInMountainArray(1, [1, 5, 2]));
console.log(findInMountainArray(5, [1, 5, 2]));
console.log(findInMountainArray(2, [1, 5, 2]));

console.log(findInMountainArray(3, [1, 4, 5, 6, 7, 5, 3, 2]));
console.log(findInMountainArray(4, [1, 2, 3, 4, 5, 9, 3, 1]));
