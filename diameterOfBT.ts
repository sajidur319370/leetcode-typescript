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
let diameter: number = 0;
function diameterOfBinaryTree(root: TreeNode | null): number {
  diameter = 0;
  dfs(root);
  return diameter;
}
function dfs(root: TreeNode | null): number {
  if ( !root )
  {
    return 0;
  }
    let leftHight = dfs( root.left );
    let rightHeight = dfs( root.right );
  diameter = Math.max(diameter,leftHight+rightHeight);
  return Math.max(leftHight, rightHeight) + 1;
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

console.log(diameterOfBinaryTree(a));
