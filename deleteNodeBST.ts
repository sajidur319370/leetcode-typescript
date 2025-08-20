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

function deleteNode(root: TreeNode | null, key: number): TreeNode | null {
  // base case.
  if (root === null) {
    return root;
  }
  if (key < root.val) {
    // The key to be deleted is in the left subtree.
    root.left = deleteNode(root.left, key);
  } else if (key > root.val) {
    // The key to be deleted is in the right subtree.
    root.right = deleteNode(root.right, key);
  } else {
    // When the node to be deleted is found
    if (root.left === null && root.right === null) {
      // Case 1: Node has no children
      root = null;
    } else if (root.left === null || root.right === null) {
      // Case 2: Node has one child, replace the node with its child.
      root = root.left || root.right;
    } else {
      if (root.right.left === null) {
        //Case 3: If the immediate right child has no left child, promote the right child.
        root.right.left = root.left;
        root = root.right;
      }else {
        // If right child has a left child and left child has a right child.find inorder predecessor.
        let minPredecessor = root.right;
        while (minPredecessor.left && minPredecessor.left.left) {
          minPredecessor = minPredecessor.left;
        }
        // Replace the root's value with the in-order predecessor's value.
        const minValue = minPredecessor.left.val;
        root.val = minValue;
        // Delete the inorder predecessor.
        minPredecessor.left = deleteNode(minPredecessor.left, minValue);
      }
    }
  }
  return root;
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
console.log(deleteNode(a, 6));
