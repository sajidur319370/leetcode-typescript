// bake your code here
function maximalSquare(matrix: string[][]): number {
    let ans = 0;
    const row = matrix.length;
    const col = matrix[0].length;

    let dp = Array.from({length:row+1}, () => Array(col+1).fill(0));
    for(let i = row-1; i >=0 ; i--){
      for(let  j = col-1; j>= 0 ; j--){
        if(matrix[i][j] === "0"){
          dp[i][j] = 0;
          continue;
        }
        dp[i][j] = 1 + Math.min(dp[i][j+1],dp[i+1][j],dp[i+1][j+1]);
        ans = Math.max(ans, dp[i][j]);
      }
    }
    return ans*ans;
};


console.log(maximalSquare([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]));