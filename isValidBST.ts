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

function isValidBST(root: TreeNode | null): boolean {
  return isBST(root, Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
}
function isBST(
  root: TreeNode | null,
  rangeMin: number,
  rangeMax: number
): boolean {
  if (root == null) return true;

  if (root.val <= rangeMin || root.val >= rangeMax) {
    return false;
  }
  return (
    isBST(root.left, rangeMin, root.val) &&
    isBST(root.right, root.val, rangeMax)
  );
}
