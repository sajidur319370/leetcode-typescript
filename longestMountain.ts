function longestMountain(arr: number[]): number[] {
  let all_mountain: number[] = [];

  let max_len = 0;
  let lb = 0;
  let rb = 0;
  let n = arr.length;
  if (n < 3) {
    return [];
  }
  for (let i = 1; i < n - 1; i++) {
    let mount: number[] = [];
    if (arr[i - 1] < arr[i] && arr[i + 1] < arr[i]) {
      lb = rb = i;
      mount.push(arr[i]);

      while (lb >= 0 && arr[lb - 1] < arr[lb]) {
        mount.push(arr[lb - 1]);
        lb--;
      }

      while (rb <= n - 1 && arr[rb + 1] < arr[rb]) {
        mount.push(arr[rb + 1]);
        rb++;
      }
    }

    if (mount.length > max_len) {
      max_len = mount.length;
      all_mountain = mount;
    }
  }
  return all_mountain;
}

console.log(longestMountain([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]));
console.log(longestMountain([2, 1, 4, 7, 5, 3, 2, 5]));
console.log(longestMountain([6, 3, 5, 6, -1, 0, 1, 2, 3, 4, 2, 1, 0, 5, 7, 8]));
console.log(longestMountain([2, 2, 2]));
console.log("============================");
console.log(longestMountain([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
/* console.log(
  longestMountain([
    0, 2, 0, 0, 2, 0, 2, 1, 1, 0, 2, 1, 0, 0, 1, 0, 2, 1, 2, 0, 1, 1, 0, 2, 2,
    1, 2, 2, 0, 0, 0, 1, 0, 2, 0, 0, 1, 2, 0, 1, 0, 2, 0, 2, 0, 0, 0, 0, 2, 1,
    0, 0, 0, 0, 1, 0, 2, 1, 2, 2, 1, 0, 0, 1, 0, 2, 0, 0, 0, 2, 1, 0, 1, 2, 1,
    0, 1, 0, 2, 1, 0, 2, 0, 2, 1, 1, 2, 0, 1, 0, 1, 1, 1, 1, 2, 1, 2, 2, 2, 0,
  ])
);
console.log(
  longestMountain([
    0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0,
    0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1,
    0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0,
    0, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1,
  ])
); */
