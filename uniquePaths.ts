function uniquePaths(
  m: number,
  n: number,
  memo: { [key: string]: number } = {}
): number {
  // If either given row number is first or
  // given column number is first
  if (m == 1 || n == 1) {
    memo[`${[m, n]}`] = 1;
  }

  if (`${[m, n]}` in memo) {
    return memo[`${[m, n]}`];
  }

  memo[`${[m, n]}`] = uniquePaths(m - 1, n, memo) + uniquePaths(m, n - 1, memo);

  return memo[`${[m, n]}`];
}
console.log("Solution", uniquePaths(7, 100));
