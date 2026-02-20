import { ctx, canvas } from "./engine.js";

export class World {

    constructor(){

        this.offset = 0;

        /* ===== STARS ===== */
        this.stars=[];
        for(let i=0;i<140;i++){
            this.stars.push({
                x:Math.random()*canvas.width,
                y:Math.random()*220,
                s:Math.random()*2,
                sp:Math.random()*0.6+0.2,
                tw:Math.random()*Math.PI*2
            });
        }

        /* ===== PLANET ===== */
        this.planetX = canvas.width + 200;

        /* ===== ALIEN CITY ===== */
        this.alienBuildings=[];
        for(let i=0;i<18;i++){
            this.alienBuildings.push({
                x:i*80,
                h:40+Math.random()*90
            });
        }

        /* crystals positions */
        this.crystals=[];
        for(let i=0;i<25;i++){
            this.crystals.push({
                x:Math.random()*canvas.width
            });
        }
    }

    draw(speed){

        // pixel perfect rendering
        ctx.imageSmoothingEnabled = false;

        /* ===== SKY ===== */

        let g = ctx.createLinearGradient(0,0,0,320);
        g.addColorStop(0,"#2a1155");
        g.addColorStop(1,"#050010");
        ctx.fillStyle=g;
        ctx.fillRect(0,0,canvas.width,320);

        /* ===== PLANET ===== */

        this.planetX -= speed*0.2;
        if(this.planetX < -200) this.planetX = canvas.width+200;

        let px=this.planetX;
        let py=100;

        // base
        ctx.fillStyle="#3b0b73";
        ctx.beginPath();
        ctx.arc(px,py,80,0,Math.PI*2);
        ctx.fill();

        // shadow
        ctx.fillStyle="#1a003d";
        ctx.beginPath();
        ctx.arc(px-20,py+10,70,0,Math.PI*2);
        ctx.fill();

        // highlight
        ctx.fillStyle="#7c3aed";
        ctx.beginPath();
        ctx.arc(px+25,py-25,35,0,Math.PI*2);
        ctx.fill();

        // glow aura
        ctx.fillStyle="rgba(124,58,237,0.15)";
        ctx.beginPath();
        ctx.arc(px,py,110,0,Math.PI*2);
        ctx.fill();

        /* ===== ALIEN CITY (PARALLAX) ===== */

        this.alienBuildings.forEach(b=>{

            b.x -= speed*0.3;
            if(b.x<-80) b.x=canvas.width+80;

            let baseY=240-b.h;

            // tower body
            ctx.fillStyle="#1b0f3b";
            ctx.fillRect(Math.floor(b.x),baseY,50,b.h);

            // glowing windows
            ctx.fillStyle="#7c3aed";
            for(let y=0;y<b.h;y+=14){
                if(Math.random()>0.5)
                ctx.fillRect(Math.floor(b.x+12),baseY+y+6,6,6);
            }

            // antenna
            ctx.fillStyle="#22d3ee";
            ctx.fillRect(Math.floor(b.x+24),baseY-12,2,12);
            ctx.fillRect(Math.floor(b.x+20),baseY-14,10,2);
        });

        /* ===== STARS ===== */

        this.stars.forEach(s=>{
            s.x -= s.sp + speed*0.08;
            s.tw += 0.05;

            if(s.x<0){
                s.x=canvas.width;
                s.y=Math.random()*220;
            }

            let alpha=0.5+Math.sin(s.tw)*0.5;
            ctx.fillStyle=`rgba(255,255,255,${alpha})`;
            ctx.fillRect(Math.floor(s.x),Math.floor(s.y),s.s,s.s);
        });

        /* ===== ALIEN RUNES ===== */

        if(Math.random()>0.985){

            let rx=Math.random()*canvas.width;
            let ry=40+Math.random()*120;

            ctx.globalAlpha=0.2;
            ctx.strokeStyle="#22d3ee";
            ctx.lineWidth=2;

            ctx.beginPath();
            ctx.arc(rx,ry,10,0,Math.PI*2);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(rx-10,ry);
            ctx.lineTo(rx+10,ry);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(rx,ry-10);
            ctx.lineTo(rx,ry+10);
            ctx.stroke();

            ctx.globalAlpha=1;
        }

        this.drawGround(speed);
    }

    drawGround(speed){

        this.offset -= speed;

        for(let i=-2;i<40;i++){

            let x=Math.floor(i*32+(this.offset%32));

            // grass
            ctx.fillStyle="#7CFC00";
            ctx.fillRect(x,240,32,8);

            ctx.fillStyle="#3bd47f";
            ctx.fillRect(x+4,240,24,4);

            // dirt
            ctx.fillStyle="#8b5a2b";
            ctx.fillRect(x,248,32,24);

            ctx.fillStyle="#5a3b1e";
            ctx.fillRect(x+6,260,6,6);
            ctx.fillRect(x+18,255,6,6);
        }

        /* ===== CRYSTALS ===== */

        this.crystals.forEach(c=>{

            c.x -= speed;
            if(c.x<-20) c.x=canvas.width+Math.random()*200;

            let cy=238;

            ctx.fillStyle="#7c3aed";
            ctx.beginPath();
            ctx.moveTo(Math.floor(c.x),cy);
            ctx.lineTo(Math.floor(c.x+6),cy-12);
            ctx.lineTo(Math.floor(c.x+12),cy);
            ctx.fill();

            ctx.fillStyle="#a78bfa";
            ctx.fillRect(Math.floor(c.x+5),cy-8,2,6);
        });
    }
}