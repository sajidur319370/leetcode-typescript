function combine(n: number, k: number): number[][] {
    const nums:number[] = [];
    const subset:number[] = [];
    let result:number[][] =[];
    let combination:number[][] =[];
    for(let i = 1 ; i<=n; i++){
        nums.push(i)
    }
    subsetRecursion(0,nums,result,subset)
    result.forEach(el =>{
        if(el.length == k){
            combination.push(el);
        }
    })
    return combination;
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
console.log(combine(20,19))
