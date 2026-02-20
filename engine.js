import { GameState } from "./state.js";
import { Player } from "./player.js";
import { World } from "./world.js";
import { Obstacles } from "./obstacles.js";
import { Coins } from "./coins.js";
import { PowerUps } from "./powerups.js";
import { Particles } from "./particles.js";
import { AudioSystem } from "./audio.js";
import { UI } from "./ui.js";
import { Music } from "./music.js";
import { zones } from "./zones.js";

export const canvas=document.getElementById("game");
export const ctx=canvas.getContext("2d");

canvas.width=960;
canvas.height=320;

/* ===== STATE ===== */

let state=GameState.START;
let score=0;
let speed=5;
let checkpoint=0;
let freezeTimer=0;
let shake=0;
let zone=0;

let highscore=localStorage.getItem("pxa_high");
if(!highscore) highscore=0;
highscore=Number(highscore);

/* ===== SYSTEMS ===== */

const audio=new AudioSystem();
const music=new Music();
const world=new World();
const player=new Player();
const obstacles=new Obstacles();
const coins=new Coins();
const powerups=new PowerUps();
const particles=new Particles();
const ui=new UI();

/* ===== GAME OVER ===== */

function gameOver(){

    if(state!==GameState.PLAY) return;

    state = GameState.OVER;

    // protecție audio (foarte important)
    try{
        if(music && music.stop) music.stop();
    }catch(e){}

    try{
        if(audio && audio.hit) audio.hit();
    }catch(e){}

    // fără music.gameOver (asta îți rupea jocul)

    shake = 30;
}

/* ===== LEVEL UP ===== */

function levelUpEffect(){
    freezeTimer=30;
    particles.explode(canvas.width/2,150);
    zone++;
}

/* ===== UPDATE ===== */

function update(){

    if(state!==GameState.PLAY) return;

    if(freezeTimer>0){
        freezeTimer--;
        return;
    }

    speed=5+score*0.04;

    player.update();

    obstacles.update(player,speed,gameOver);

    coins.update(player,speed,()=>{
        score+=5;
        audio.coin();
    });

    powerups.update(player,speed);
    try{
    particles.update();
}catch(e){}

    // checkpoints
    if(score>=checkpoint+100){
        checkpoint+=100;
        levelUpEffect();
    }

    if(score>highscore){
        highscore=score;
    }
}

/* ===== DRAW ===== */

function draw(){

    // reset transform (OBLIGATORIU pentru shake corect)
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);

    /* ===== SCREEN SHAKE ===== */
    if(shake>0){
        shake--;
        ctx.translate(
            Math.random()*10-5,
            Math.random()*10-5
        );
    }

    /* ===== WORLD ===== */
    // lumea se mișcă doar când joci
    if(state===GameState.PLAY){
        world.draw(speed);
    }else{
        // la game over rămâne statică
        world.draw(0);
    }

    /* ===== START SCREEN ===== */
    if(state===GameState.START){
        ui.drawStart();
        return;
    }

    /* ===== GAMEPLAY ===== */
    player.draw();
    obstacles.draw();
    coins.draw();
    powerups.draw(player);
    particles.draw();

    if(state===GameState.PLAY){
        ui.drawHUD(score,highscore);
    }

    /* ===== GAME OVER SCREEN ===== */
    if(state===GameState.OVER){

        // overlay cinematic
        ctx.fillStyle="rgba(0,0,0,0.6)";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        // titlu
        ctx.fillStyle="#22d3ee";
        ctx.font="48px monospace";
        ctx.fillText("SIGNAL LOST",300,140);

        // instructiuni
        ctx.font="22px monospace";
        ctx.fillText("Press R to reboot",350,190);

        // scoruri
        ctx.fillText("Score: "+score,400,230);
        ctx.fillText("Highscore: "+highscore,360,260);
    }
}

/* ===== LOOP ===== */

function loop(){
    try{
        update();
        draw();
    }catch(err){
        console.error("GAME LOOP ERROR:",err);
    }
    requestAnimationFrame(loop);
}

/* ===== INPUT ===== */

document.addEventListener("keydown",e=>{

    if(state===GameState.START && e.code==="Space"){
        state=GameState.PLAY;
        score=0;
        checkpoint=0;
        freezeTimer=0;
        shake=0;
        music.start();
    }

    else if(state===GameState.PLAY){
        player.handleInput(e);
    }

    else if(state===GameState.OVER && e.code==="KeyR"){
        location.reload();
    }
});

loop();