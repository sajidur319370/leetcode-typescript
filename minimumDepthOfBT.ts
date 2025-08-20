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

function minDepth(root: TreeNode | null): number {
  if (!root) {
    return 0;
  }
  if (root.left === null) {
    return 1 + minDepth(root.right);
  }
  if (root.right === null) {
    return 1 + minDepth(root.left);
  }
  return 1 + Math.min(minDepth(root.left), minDepth(root.right));
}

const root = new TreeNode(1);
const root1 = new TreeNode(2);
const root2 = new TreeNode(3);
const root3 = new TreeNode(4);
const root4 = new TreeNode(5);
const root5 = new TreeNode(6);
const root6 = new TreeNode(7);
root.left = root1;
root.right = root2;
root1.left = root3;
root2.left = root5;
root2.right = root6;
console.log(minDepth(root));
