(() => {
function count(input, right, down) {
    const rows=input.trim().split(/\r?\n/);
    let trees=0, x=0;
    for(let y=down;y<rows.length;y+=down) {
        x+=right;
        if(rows[y][x%rows[y].length]==='#') trees++;
    }
    return trees;
}
registerSolver(2020,3,1,input=>count(input,3,1));
registerSolver(2020,3,2,input=>[[1,1],[3,1],[5,1],[7,1],[1,2]].reduce((product,[x,y])=>product*count(input,x,y),1));
})();
