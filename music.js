export class Music{

constructor(){
this.ctx=new (window.AudioContext||window.webkitAudioContext)();
this.interval=null;
}

tone(freq,time,vol=0.03){

const o=this.ctx.createOscillator();
const g=this.ctx.createGain();

o.connect(g);
g.connect(this.ctx.destination);

o.type="sine";
o.frequency.value=freq;

g.gain.value=vol;

o.start();
o.stop(this.ctx.currentTime+time);
}

start(){

if(this.interval) return;

const notes=[220,262,294,330,349,330,294,262];
let i=0;

this.interval=setInterval(()=>{
this.tone(notes[i%notes.length],0.4,0.02);
i++;
},450);
}

stop(){
clearInterval(this.interval);
this.interval=null;
}
}