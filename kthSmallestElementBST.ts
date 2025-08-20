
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

function kthSmallest(root: TreeNode | null, k: number): number {
  let elementsToSkip: number = k;
  function dfsInorder(node: TreeNode | null): number {
    if (!node) {
      return -1;
    }

    const leftValue = dfsInorder(node.left);
    if (leftValue !== -1) {
      return leftValue;
    }
    elementsToSkip--;
    if (elementsToSkip === 0) {
      return node.val;
    }

    return dfsInorder(node.right);
  }
  return dfsInorder(root);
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
console.log(kthSmallest(a, 3));

