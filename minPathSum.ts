function minPathSum(
  grid: number[][],
  R: number = grid.length - 1,
  C: number = grid[0].length - 1,
  memo: { [key: string]: number } = {}
): number {
  if (`${R}${C}` in memo) {
    return memo[`${R}${C}`];
  }
  if (R < 0 || C < 0) {
    return Number.POSITIVE_INFINITY;
  } else if (R === 0 && C == 0) {
    memo[`${R}${C}`] = grid[R][C];
  } else {
    memo[`${R}${C}`] =
      grid[R][C] +
      Math.min(minPathSum(grid, R, C - 1), minPathSum(grid, R - 1, C));
  }
  return memo[`${R}${C}`];
}
console.log(minPathSum([[5]]));
console.log(minPathSum([[5], [6], [7]]));
console.log(minPathSum([[5, 6, 7]]));
console.log(
  minPathSum([
    [1, 2],
    [4, 5],
  ])
);
console.log(
  minPathSum([
    [1, 2, 30],
    [20, 3, 5],
  ])
);
console.log(
  minPathSum([
    [1, 30, 2],
    [20, 40, 3],
    [10, 4, 5],
  ])
);
