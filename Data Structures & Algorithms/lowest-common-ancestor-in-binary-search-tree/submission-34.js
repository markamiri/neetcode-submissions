/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {

        if (p.val > root.val  && q.val> root.val ){
            return this.lowestCommonAncestor(root.right, p, q)
        }
        else if (p.val < root.val  && q.val < root.val ){
            return this.lowestCommonAncestor(root.left, p, q)
        }
        else{
            return root
        }


        // if p and q greater than root , look at the right subtree
        // if p and q smaller than root, look at left subtree

        // if p or q equals root , then its just the root
    }
}
