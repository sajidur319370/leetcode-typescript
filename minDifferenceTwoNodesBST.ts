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

function getMinimumDifference(root: TreeNode | null): number {
  let ans = Number.POSITIVE_INFINITY;
  let pre = Number.NEGATIVE_INFINITY;
  function dfs(node: TreeNode | null) {
    if (!node) {
      return;
    }
    dfs(node.left);
    ans = Math.min(ans, node.val - pre);
    pre = node.val;
    dfs(node.right);
  }
  dfs(root);
  return ans;
}

const a = new TreeNode(4);
const a1 = new TreeNode(2);
const a2 = new TreeNode(6);
const a3 = new TreeNode(1);
const a4 = new TreeNode(3);
const a5 = new TreeNode(5);
const a6 = new TreeNode(8);
a.left = a1;
a.right = a2;
a1.left = a3;
a1.right = a4;
a2.left = a5;
a2.right = a6;
// console.log(a);
console.log(getMinimumDifference(a));
