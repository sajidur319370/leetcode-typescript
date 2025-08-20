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
function invertTree(root: TreeNode | null): TreeNode | null {
  invert(root);
  return root;
}
function invert(root: TreeNode | null): void {
  if (!root) {
    return;
  }
  [root.left, root.right] = [root.right, root.left];
  invert(root.left);
  invert(root.right);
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
console.log(invertTree(a));
