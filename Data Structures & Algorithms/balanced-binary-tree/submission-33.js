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
     * @return {boolean}
     */
    isBalanced(root) {
        if (!root){
            return true
        }
        let flag= true

        const dfs = (root) =>{
            if(!root){
                return 0
            }

            let left = dfs(root.left)
            let right = dfs(root.right)

            if (Math.abs(left -right)>1){
                flag = false
                return -1 
            }

            return Math.max(left,right) +1
        }
        dfs(root)

        return flag


    }
}
