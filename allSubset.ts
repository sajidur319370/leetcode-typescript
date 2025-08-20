// bake your code here
function subsets(nums: number[]): number[][] {
    let result:number[][] =[];
    const subset:number[] = [];
    subsetRecursion(0,nums,result,subset)
    return result
};
function subsetRecursion(i:number, nums:number[], result:number[][], subset:number[]) {
    
    // add subset at end of array
    if (i === nums.length) {
        result.push([...subset]);
        return;
    }
    
    // include the current value and 
    // recursively find all subsets
    subset.push(nums[i]);
    subsetRecursion(i + 1, nums, result, subset);
    
    // exclude the current value and 
    // recursively find all subsets
    subset.pop();
    subsetRecursion(i + 1, nums, result, subset);
}
console.log(subsets([1,2,3]))