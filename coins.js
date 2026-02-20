import { ctx } from "./engine.js";
import { drawSprite } from "./pixelart.js";

const palette=[
"#000000",
"#facc15",
"#fde047",
"#fff7ae"
];

const coinFrames=[

[
[-1,1,1,-1],
[1,2,2,1],
[1,2,2,1],
[-1,1,1,-1]
],

[
[-1,-1,1,-1],
[-1,2,2,-1],
[-1,2,2,-1],
[-1,-1,1,-1]
],

[
[-1,1,1,-1],
[1,3,3,1],
[1,3,3,1],
[-1,1,1,-1]
]

];

export class Coins{

constructor(){
this.list=[];
this.frame=0;
}

update(player,speed,onCollect){

this.frame++;

if(this.frame%90===0){
this.list.push({x:960,y:180,anim:0});
}

this.list.forEach((c,i)=>{

c.x-=speed;
c.anim+=0.15;

let frame=Math.floor(c.anim)%coinFrames.length;

if(Math.abs(c.x-player.x)<20 && Math.abs(c.y-player.y)<30){
onCollect();
this.list.splice(i,1);
}
});

this.list=this.list.filter(c=>c.x>-20);
}

draw(){
this.list.forEach(c=>{
let frame=Math.floor(c.anim)%coinFrames.length;
drawSprite(ctx,coinFrames[frame],palette,c.x,c.y,4);
});
}
}