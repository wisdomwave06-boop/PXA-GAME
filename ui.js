import { ctx } from "./engine.js";

export class UI{
    drawStart(){
        ctx.fillStyle="white";
        ctx.font="30px monospace";
        ctx.fillText("PIXALIEN RUNNER",280,120);
        ctx.font="18px monospace";
        ctx.fillText("Press SPACE to Start",330,170);
    }

    drawHUD(score){
        ctx.fillStyle="#9ff";
        ctx.font="16px monospace";
        ctx.fillText("PXA "+score,820,30);
    }

    drawGameOver(score){
        ctx.fillStyle="white";
        ctx.font="28px monospace";
        ctx.fillText("GAME OVER",380,120);
        ctx.font="20px monospace";
        ctx.fillText("Score: "+score,420,160);
        ctx.fillText("Press R to Restart",350,200);
    }
}