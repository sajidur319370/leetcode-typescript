function permute(nums: number[]): number[][] {
    let start = 0;
    let end = nums.length;
    let result:number[][] = []
    return backTrack(nums,start,end,result);
};
function backTrack(nums: number[], start:number , end:number,res:number[][]):number[][]{
  
    if(start === end){
      res.push([...nums])
      return;
    }else{
        
    for (let i = start; i<end; i++){
        
        [nums[start], nums[i] ]= [nums[i],nums[start]];
        backTrack(nums,start+1,end,res);
        [nums[start], nums[i]] = [nums[i],nums[start]];
        }
    }
   
   return res; 
}


console.log(permute([1,2,3]));