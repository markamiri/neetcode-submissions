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
    isSametree(p,q){
        const dfs = (p,q)=> {
            if (!p && q||p&& !q){
                return false
              }
            if (!p && !q){
                return true
            }

            if (p.val !== q.val){
                return false
            }
            
            return dfs(p.left,q.left)&& dfs(p.right, q.right)
        }
        return dfs(p,q)
    }

    isSubtree(root, subRoot) {
        if (!root && subRoot){
            return false
        }
        if(root &&!subRoot || !root&& !subRoot){
            return true
        }

        const dfs = (root, subRoot)=>{
            if (!root){
                return false
            }
            if (this.isSametree(root,subRoot)){
                return true 
            }

            return dfs(root.left, subRoot)||dfs(root.right, subRoot)
           
        }

        return dfs(root, subRoot)

    }
}
