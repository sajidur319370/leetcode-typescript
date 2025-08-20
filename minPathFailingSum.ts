// bake your code here
function minFallingPathSum(matrix: number[][]): number {
    let sum = 0;
    const row = matrix.length;
    const col = matrix[0].length;

    let dp = Array.from({ length: row }, () => new Array(col).fill(0));
    for(let i = 0; i<col; i++ ){
        dp[0][i] = matrix[0][i];
    }

    for(let j = 1; j<row; j++ ){
       for(let k = 0; k<col; k++ ){
        
        const a = (k > 0)? dp[j-1][k-1]:Number.POSITIVE_INFINITY;
        const b =  dp[j-1][k];
        const c = (k < row-1)? dp[j-1][k+1]:Number.POSITIVE_INFINITY;

        dp[j][k] = matrix[j][k]+Math.min(a,Math.min(b,c));
      }
    }
   
    sum = Math.min(...dp[row-1]);
    

    return sum;

};

  console.log(minFallingPathSum([[2,1,3],[6,5,4],[7,8,9]]));
  console.log(minFallingPathSum([[-19,57],[-40,-5]]));
