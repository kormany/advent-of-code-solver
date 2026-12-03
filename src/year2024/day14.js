(() => {
    function solve(input, part) {
        const robots=input.trim().split(/\r?\n/).map(line=>line.match(/-?\d+/g).map(Number));
        const width=101,height=103;
        const mod=(a,b)=>((a%b)+b)%b;
        const positions=t=>robots.map(([x,y,vx,vy])=>[mod(x+vx*t,width),mod(y+vy*t,height)]);
        if(part===1) {
            const counts=[0,0,0,0];
            for(const [x,y] of positions(100)) if(x!==50&&y!==51) counts[(x>50?1:0)+(y>51?2:0)]++;
            return counts.reduce((a,b)=>a*b,1);
        }
        // The picture is expected to form a compact cluster during one full period.
        let bestTime=0,bestArea=Infinity;
        for(let t=0;t<width*height;t++) {
            const points=positions(t), xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
            const area=(Math.max(...xs)-Math.min(...xs)+1)*(Math.max(...ys)-Math.min(...ys)+1);
            if(area<bestArea) {bestArea=area;bestTime=t;}
        }
        return bestTime;
    }

    registerSolver(2024, 14, 1, function(input) {
        return solve(input, 1);
    });
    registerSolver(2024, 14, 2, function(input) {
        return solve(input, 2);
    });
})();
