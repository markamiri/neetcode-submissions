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
        // post order because we have to evaluate the child before the parent 

        // base case 

        if (!root){
            return 0
        }
        let height = 0 

        const dfs = (root)=>{
            if (!root){
                return 0
            }
            let left = dfs(root.left)
            let right = dfs(root.right)
            height = Math.max(height, Math.max(left, right)+1) 
            return Math.max (left, right)+1
        }
        dfs(root)
        return height
        

    }
}
