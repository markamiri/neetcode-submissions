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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        if (p && !q){
            return false
        }
        else if (!p && q){
            return false 
        }

        else if (!p && !q){
            return true 
        }
        else if (p.val!== q.val){
            return false 
        }

        const dfs = (p,q)=>{
            if (!p && q|| !q && p){
                return false 
            }
            else if (!q && !p){
                return true
            }
            else if (p.val !== q.val){
                return false
            }

            return dfs(p.left,q.left) && dfs(p.right, q.right)
        }

        return dfs(p,q)

    }
}
