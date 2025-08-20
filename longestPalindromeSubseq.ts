function longestPalindromeSubseq(s: string): number {
  const n: number = s.length;
  const dp = Array.from({ length: n }, () => Array(n).fill(0));

  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; i < n; j++) {
      if (i === j) {
        dp[i][j] = 1;
        continue;
      }
      if (s[i] === s[j]) {
        if (i + 1 === j) {
          dp[i][j] = 2;
        }
        dp[i][j] = dp[i + 1][j - 1] + 2;
      } else {
        dp[i][j] = Math.max(dp[i][j - 1], dp[i + 1][j]);
      }
    }
  }

  return dp[0][n - 1];
}

console.log(longestPalindromeSubseq("bbabcbcab"));
