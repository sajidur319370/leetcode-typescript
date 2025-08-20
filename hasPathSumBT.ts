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

function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
  if (!root) {
    return false;
  }
  if (!root.left && !root.right) {
    return targetSum - root.val === 0;
  }

  return (
    hasPathSum(root.left, targetSum - root.val) ||
    hasPathSum(root.right, targetSum - root.val)
  );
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
console.log(a);

const b = new TreeNode(1);
const b1 = new TreeNode(2);
const b2 = new TreeNode(3);
const b3 = new TreeNode(4);
const b4 = new TreeNode(5);
const b5 = new TreeNode(6);
const b6 = new TreeNode(7);
b.left = b1;
b.right = b2;
b1.left = b3;
b2.left = b5;
b2.right = b6;
console.log(b);

console.log(hasPathSum(a,8));
