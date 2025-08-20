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

function balanceBST(root: TreeNode | null): TreeNode | null {
  let nums: number[] = [];
  function dfs(node: TreeNode | null) {
    if (!node) {
      return;
    }
    dfs(node.left);
    nums.push(node.val);
    dfs(node.right);
  }
  dfs(root);
  function makeBST(arr: number[]): TreeNode | null {
    const n = arr.length;
    const middle = Math.floor(n / 2);
    if (n === 0) {
      return null;
    }
    const root = {
      val: arr[middle],
      left: makeBST(arr.slice(0, middle)),
      right: makeBST(arr.slice(middle + 1)),
    };

    return root;
  }
  return makeBST(nums);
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
console.log(balanceBST(a));
