function wordBreak(s: string, wordDict: string[]): boolean {
  const n = s.length;
  const dp: boolean[] = new Array(n + 1).fill(false);
  dp[0] = true;

  for (let i = 0; i <= n; i++) {
    for (let w of wordDict) {
      let start = i - w.length;

      if (
        start >= 0 &&
        dp[start] &&
        s.substring(start, start + w.length) === w
      ) {
        dp[i] = true;
        break;
      }
    }
  }

  return dp[n];
}

console.log(wordBreak("leetcode", ["leet", "code"]));
console.log(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]));
