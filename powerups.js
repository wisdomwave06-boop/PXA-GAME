import { ctx } from "./engine.js";
import { drawSprite } from "./pixelart.js";

/* shield palette */
const palette = [
"#0a0a12",
"#22d3ee",
"#67e8f9",
"#a5f3fc"
];

/* shield pickup sprite */
const shieldSprite = [
[-1,1,1,1,-1],
[1,2,2,2,1],
[1,2,3,2,1],
[1,2,2,2,1],
[-1,1,1,1,-1]
];

export class PowerUps{

constructor(){
    this.list=[];
    this.frame=0;
    this.shield=false;
    this.timer=0;
}

update(player,speed){

    this.frame++;

    // spawn
    if(this.frame%500===0){
        this.list.push({
            x:960,
            baseY:180,
            float:Math.random()*Math.PI*2,
            spin:0
        });
    }

    this.list.forEach((p,i)=>{

        p.x-=speed;
        p.float+=0.06;
        p.spin+=0.08;

        // levitation
        p.y=p.baseY + Math.sin(p.float)*8;

        // collision
        if(Math.abs(p.x-player.x)<22 && Math.abs(p.y-player.y)<32){
            this.shield=true;
            this.timer=360;
            this.list.splice(i,1);
        }

    });

    // shield timer
    if(this.shield){
        this.timer--;
        if(this.timer<=0) this.shield=false;
    }
}

draw(player){

    /* DRAW PICKUPS */
    this.list.forEach(p=>{

        // sparkle
        ctx.globalAlpha=0.35;
        ctx.fillStyle="#a5f3fc";
        ctx.fillRect(p.x+8,p.y-6,2,2);
        ctx.fillRect(p.x+18,p.y+4,2,2);
        ctx.fillRect(p.x+4,p.y+12,2,2);
        ctx.globalAlpha=1;

        // rotating sprite (fake rotation via bob)
        const bob=Math.sin(p.spin)*2;

        drawSprite(ctx,shieldSprite,palette,p.x,p.y+bob,4);
    });

    /* DRAW ACTIVE SHIELD */

    if(this.shield){

        const t = performance.now()*0.005;
        const pulse = Math.sin(t)*4;

        // OUTER ENERGY
        ctx.globalAlpha=0.15;
        ctx.fillStyle="#22d3ee";
        ctx.beginPath();
        ctx.arc(player.x,player.y,34+pulse,0,Math.PI*2);
        ctx.fill();

        // MID FIELD
        ctx.globalAlpha=0.25;
        ctx.fillStyle="#67e8f9";
        ctx.beginPath();
        ctx.arc(player.x,player.y,26+pulse*0.6,0,Math.PI*2);
        ctx.fill();

        // CORE RING
        ctx.globalAlpha=0.7;
        ctx.strokeStyle="#a5f3fc";
        ctx.lineWidth=2;
        ctx.beginPath();
        ctx.arc(player.x,player.y,20+pulse*0.4,0,Math.PI*2);
        ctx.stroke();

        ctx.globalAlpha=1;
    }
}
}