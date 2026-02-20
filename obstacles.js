import { ctx } from "./engine.js";
import { drawSprite } from "./pixelart.js";

/* ===== COLOR PALETTE ===== */
const palette=[
"#0a0a12", // outline
"#2b0b0b", // dark red
"#7f1d1d", // bear red
"#dc2626", // bright red
"#9ca3af", // metal
"#e5e7eb"  // light metal
];

/* ===== BEAR FLAG ===== */
const bearFlag=[
[-1,-1,4,-1,-1],
[-1,-1,4,-1,-1],
[-1,-1,4,-1,-1],
[-1,-1,4,-1,-1],
[-1,-1,4,-1,-1],
[-1,2,2,2,2],
[-1,3,3,3,-1],
[-1,2,2,2,2]
];

/* ===== CRASH CANDLE ===== */
const crashCandle=[
[-1,3,3,-1],
[-1,3,3,-1],
[-1,3,3,-1],
[-1,3,3,-1],
[-1,3,3,-1],
[-1,3,3,-1],
[-1,2,2,-1],
[-1,1,1,-1]
];

/* ===== FUD DRONE ===== */
const drone=[
[-1,4,4,4,-1],
[4,5,5,5,4],
[4,5,0,5,4],
[-1,4,4,4,-1]
];

export class Obstacles{

constructor(){
    this.list=[];
    this.frame=0;
}

/* ===== COLLISION CHECK ===== */

checkCollision(player,o){

    const p = player.getHitbox();

    // micșorăm hitbox-ul obstacolelor (era mult prea mare)
    const ox = o.x + 6;
    const owidth = o.w - 12;
    const oy = o.y + 6;
    const oheight = o.h - 12;

    return (
        p.x < ox + owidth &&
        p.x + p.w > ox &&
        p.y < oy + oheight &&
        p.y + p.h > oy
    );
}

/* ===== UPDATE ===== */

update(player,speed,onHit){

    this.frame++;

    /* SPAWN */
    if(this.frame%110===0){

        let r=Math.random();

        if(r<0.4){
            this.list.push({x:960,y:210,type:"flag",w:20,h:32});
        }
        else if(r<0.75){
            this.list.push({x:960,y:200,type:"candle",w:16,h:32});
        }
        else{
            this.list.push({x:960,y:150,type:"drone",t:0,w:28,h:16});
        }
    }

    /* MOVE + COLLISION */
    this.list.forEach(o=>{

        o.x-=speed;

        // drone movement
        if(o.type==="drone"){
            o.t+=0.08;
            o.y+=Math.sin(o.t)*1.5;
        }

        // collision
       if(this.checkCollision(player,o)){
    onHit();
}
    });

    // cleanup
    this.list=this.list.filter(o=>o.x>-80);
}

/* ===== DRAW ===== */

draw(){

    this.list.forEach(o=>{

        if(o.type==="flag"){
            drawSprite(ctx,bearFlag,palette,o.x,o.y,6);
        }

        if(o.type==="candle"){
            drawSprite(ctx,bearFlag,palette,o.x,o.y,6);
        }

        if(o.type==="drone"){
            drawSprite(ctx,bearFlag,palette,o.x,o.y,6);
        }
    });
}
}