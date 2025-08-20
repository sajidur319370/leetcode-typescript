function containsNearbyDuplicate(nums: number[], k: number): boolean {
  const indexMap: Map<number, number> = new Map();

  for (let index = 0; index < nums.length; ++index) {
    if (indexMap.has(nums[index]) && index - indexMap.get(nums[index])! <= k) {
      return true;
    }
    indexMap.set(nums[index], index);
  }
  return false;
}
