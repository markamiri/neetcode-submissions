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
     * @return {number}
     */
    maxDepth(root) {

        // base case 
        if (!root){
            return 0 
        }
        let depth = 0
        const dfs = (root) => {
            if (!root) return 0;

            const left = dfs(root.left);
            const right = dfs(root.right);

            return Math.max(left,right)+1;
        }
        depth = dfs(root)
        return depth
    }
}
