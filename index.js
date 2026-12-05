var inorderTraversal = function(root) {
    let ans=[];
    var inorder= function(root){
    if(root===null){
        return;
    }
    inorder(root.left);
    ans.push(root.val);
    inorder(root.right);
}
    inorder(root);
    return ans;
};
