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

function levelOrder(root: TreeNode | null): number[][] {
  if (root === null) {
    return [];
  }

  let traverseArray: number[][] = [];
  let queue: TreeNode[] | null = [root];

  while (queue.length > 0) {
    const level: number = queue.length;
    let orderArray: number[] = [];
    for (let i = 0; i < level; i++) {
      let element = queue.shift();
      if (element) {
        orderArray.push(element.val);
        if (element.left) {
          queue.push(element.left);
        }
        if (element.right) {
          queue.push(element.right);
        }
      }
    }
    traverseArray.push(orderArray);
  }

  return traverseArray;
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
console.log(levelOrder(root));
