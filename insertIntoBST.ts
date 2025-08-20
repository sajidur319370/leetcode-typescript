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

function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
  const newNode = new TreeNode(val);
  if (!root) {
    return newNode;
  }
  if (val > root.val) {
    root.right = insertIntoBST(root.right, val);
  } else {
    root.left = insertIntoBST(root.left, val);
  }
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
console.log(a);
console.log(insertIntoBST(a, 13));
