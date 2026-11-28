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
        // post order 
        
        // base case 
        if (!root){
            return 0 
        }

        const dfs = (root) =>{
            if (!root){
                return 0 
            }

            let left =dfs(root.left)
            let right = dfs(root.right)

            return Math.max(left,right) + 1
        }
        return dfs(root)


    }
}
