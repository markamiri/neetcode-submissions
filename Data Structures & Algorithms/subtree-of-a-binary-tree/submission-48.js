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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {

        if (!subRoot){
            return true 
        }
        if (!root){
            return false 
        }

        // pre order dfs 
        let flag = false 

        const sameTree = (root, subRoot) => {
            if (!root && !subRoot){
                return true
            }

            if (!root && subRoot ||root && !subRoot ){
                return false
            }
            if (root.val !== subRoot.val){
                return false
            }
            return sameTree(root.left, subRoot.left) && sameTree(root.right, subRoot.right)
        }

        const dfs = (root, subRoot) => {
            if (!root){
                return false
            }
           
            if (root.val === subRoot.val && sameTree(root, subRoot)){
                return true
            }
            return dfs(root.right, subRoot) || dfs(root.left, subRoot)
        }

        
        return dfs(root, subRoot)
    }
}


