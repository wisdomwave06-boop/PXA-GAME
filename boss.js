import { ctx } from "./engine.js";

export class Boss{
    constructor(){
        this.active=false;
        this.x=960;
    }

    update(score){
        if(score>50) this.active=true;
        if(!this.active) return;

        this.x-=1.5;
    }

    draw(){
        if(!this.active) return;

        ctx.fillStyle="darkred";
        ctx.fillRect(this.x,170,100,80);
    }
}