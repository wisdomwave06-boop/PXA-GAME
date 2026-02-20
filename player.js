import { ctx } from "./engine.js";
import { drawSprite } from "./pixelart.js";

/* ===== PALETTE ===== */
const palette=[
"#0a0a12", // outline
"#1e1b4b", // armor dark
"#6d28d9", // armor
"#a78bfa", // skin
"#7c3aed", // mid skin
"#22d3ee", // eyes glow
"#c4b5fd"  // highlight
];

/* ===== HEAD ===== */
const head=[
[-1,0,0,0,0,0,0,-1],
[0,4,3,3,3,3,4,0],
[0,3,3,3,3,3,3,0],
[0,3,5,3,3,5,3,0],
[0,3,3,3,3,3,3,0],
[-1,0,4,4,4,4,0,-1]
];

/* ===== BODY ===== */
const body=[
[-1,2,2,2,-1],
[2,1,1,1,2],
[2,1,1,1,2],
[2,2,2,2,2]
];

/* ===== ARM ===== */
const arm=[
[1,1],
[1,1],
[1,1]
];

/* ===== LEG ===== */
const leg=[
[1,1],
[1,1],
[1,1],
[1,1]
];

export class Player{

constructor(){

    this.x=120;
    this.y=200;
    this.vy=0;
    this.jump=false;
    this.gravity=0.7;

    // animation
    this.runCycle=0;
    this.breath=0;

    // IMPORTANT: real collision box
    this.hitbox={
        w:26,
        h:38
    };
}

/* ===== PHYSICS ===== */

update(){

    this.y+=this.vy;
    this.vy+=this.gravity;

    if(this.y>=200){
        this.y=200;
        this.vy=0;
        this.jump=false;
    }

    this.runCycle+=0.25;
    this.breath+=0.05;
}

handleInput(e){
    if(e.code==="Space" && !this.jump){
        this.vy=-13;
        this.jump=true;
    }
}

/* ===== COLLISION BOX ===== */

/* ===== COLLISION BOX ===== */

getHitbox(){
    return{
        x: this.x - 12,
        y: this.y - 34,
        w: 24,
        h: 30
    };
}

/* ===== DRAW ===== */

draw(){

    let bob=Math.sin(this.breath)*2;
    let legSwing=Math.sin(this.runCycle)*6;
    let armSwing=Math.sin(this.runCycle)*5;

    /* SHADOW */
    ctx.fillStyle="rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(this.x,this.y+30,18,5,0,0,Math.PI*2);
    ctx.fill();

    /* LEGS */
    drawSprite(ctx,leg,palette,this.x-12,this.y-20+legSwing*0.3,4);
    drawSprite(ctx,leg,palette,this.x+4,this.y-20-legSwing*0.3,4);

    /* BODY */
    drawSprite(ctx,body,palette,this.x-10,this.y-40+bob,4);

    /* ARMS */
    drawSprite(ctx,arm,palette,this.x-18,this.y-38+armSwing*0.3+bob,4);
    drawSprite(ctx,arm,palette,this.x+10,this.y-38-armSwing*0.3+bob,4);

    /* HEAD */
    drawSprite(ctx,head,palette,this.x-16,this.y-64+bob,4);

    /* EYE GLOW */
    ctx.globalAlpha=0.35;
    ctx.fillStyle="#22d3ee";
    ctx.beginPath();
    ctx.arc(this.x-6,this.y-50+bob,6,0,Math.PI*2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(this.x+6,this.y-50+bob,6,0,Math.PI*2);
    ctx.fill();
    ctx.globalAlpha=1;
}
}