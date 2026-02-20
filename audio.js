export class AudioSystem{
    constructor(){
        this.ctx=new (window.AudioContext||window.webkitAudioContext)();
    }

    beep(freq,time=0.1){
        const o=this.ctx.createOscillator();
        const g=this.ctx.createGain();

        o.connect(g);
        g.connect(this.ctx.destination);

        o.frequency.value=freq;
        o.start();
        g.gain.exponentialRampToValueAtTime(
            0.0001,
            this.ctx.currentTime+time
        );
        o.stop(this.ctx.currentTime+time);
    }

    coin(){this.beep(900,0.1);}
    hit(){this.beep(120,0.3);}
}