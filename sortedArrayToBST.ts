class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

function sortedArrayToBST(nums: number[]): TreeNode | null {
  const n = nums.length;
  if (n == 0) {
    return null;
  }
  const mid = Math.floor(n / 2);
  const root = {
    val: nums[mid],
    left: sortedArrayToBST(nums.slice(0, mid)),
    right: sortedArrayToBST(nums.slice(mid + 1)),
  };

  return root;
}

const a = new TreeNode(1);
const a1 = new TreeNode(2);
const a2 = new TreeNode(3);
const a3 = new TreeNode(4);
const a4 = new TreeNode(5);
const a5 = new TreeNode(6);
const a6 = new TreeNode(7);
a.left = a1;
a.right = a2;
a1.left = a3;
a1.right = a4;
a2.left = a5;
a2.right = a6;
// console.log(a);
console.log(sortedArrayToBST([-10, -8, -3, 0, 2, 5, 8]));
