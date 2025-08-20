// bake your code here
function uniquePathsWithObstacles(obstacleGrid: number[][]): number {
    let row = obstacleGrid.length;
    let col = obstacleGrid[0].length;
    
    let dp = Array(col).fill(0);
    // if no obstacle
    if(obstacleGrid[0][0] === 0){
        dp[0] = 1;
    }else{
        dp[0] = 0
    }
    
    for(let i = 0 ; i < row; i++){
         for(let j = 0 ; j< col; j++){
             // if obstacle
             if(obstacleGrid[i][j] === 1){
                 dp[j] = 0
             }else if( j> 0){
                 dp[j]+=dp[j-1];
             }
         }
    }
    
    return dp[col-1];
};


console.log(uniquePathsWithObstacles([ [ 0, 0,1, 0 ], [  1, 0,0,0 ], [ 0, 0, 0,0 ] ,[0,0,0,0]]));