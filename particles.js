import { ctx } from "./engine.js";

export class Particles{

constructor(){
    this.list=[];
}

explode(x,y){

    for(let i=0;i<25;i++){
        this.list.push({
            x:x,
            y:y,
            vx:(Math.random()-0.5)*6,
            vy:(Math.random()-0.5)*6,
            life:40
        });
    }
}

update(){
    this.list.forEach(p=>{
        p.x+=p.vx;
        p.y+=p.vy;
        p.vy+=0.2;
        p.life--;
    });

    this.list=this.list.filter(p=>p.life>0);
}

draw(){
    this.list.forEach(p=>{
        ctx.fillStyle="#22d3ee";
        ctx.fillRect(p.x,p.y,3,3);
    });
}
}