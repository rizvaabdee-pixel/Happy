/* =========================================
   GALAXY ENGINE
========================================= */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let w;
let h;

let stars = [];

const STAR_COUNT = 500;

function resize(){

w = canvas.width = window.innerWidth;

h = canvas.height = window.innerHeight;

}

window.addEventListener("resize",resize);

resize();

/* =========================================
   STAR CLASS
========================================= */

class Star{

constructor(){

this.reset(true);

}

reset(first=false){

this.x=Math.random()*w;
this.y=Math.random()*h;

this.radius=Math.random()*2+0.3;

this.alpha=Math.random();

this.speed=(Math.random()*0.08)+0.02;

this.twinkle=(Math.random()*0.02)+0.005;

this.direction=Math.random()>0.5?1:-1;

if(!first){

this.y=-10;

}

}

update(){

this.y+=this.speed;

this.alpha+=this.twinkle*this.direction;

if(this.alpha>=1){

this.direction=-1;

}

if(this.alpha<=0.2){

this.direction=1;

}

if(this.y>h+5){

this.reset();

}

}

draw(){

ctx.beginPath();

ctx.arc(

this.x,

this.y,

this.radius,

0,

Math.PI*2

);

ctx.fillStyle=

`rgba(255,255,255,${this.alpha})`;

ctx.shadowBlur=15;

ctx.shadowColor="#7df9ff";

ctx.fill();

}

}

/* =========================================
   CREATE STARS
========================================= */

function createStars(){

stars=[];

for(

let i=0;

i<STAR_COUNT;

i++

){

stars.push(

new Star()

);

}

}

createStars();

/* =========================================
   BACKGROUND
========================================= */

function drawBackground(){

const gradient=

ctx.createLinearGradient(

0,

0,

0,

h

);

gradient.addColorStop(

0,

"#02040c"

);

gradient.addColorStop(

0.5,

"#050b20"

);

gradient.addColorStop(

1,

"#000000"

);

ctx.fillStyle=gradient;

ctx.fillRect(

0,

0,

w,

h

);

}

/* =========================================
   STAR LOOP
========================================= */

function drawStars(){

for(

const star

of stars

){

star.update();

star.draw();

}

}

/* =========================================
   MILKY WAY
========================================= */

function drawMilkyWay(){

ctx.save();

ctx.globalAlpha=0.08;

const g=

ctx.createLinearGradient(

0,

0,

w,

h

);

g.addColorStop(

0,

"#7df9ff"

);

g.addColorStop(

0.5,

"#7d5cff"

);

g.addColorStop(

1,

"#ffffff"

);

ctx.strokeStyle=g;

ctx.lineWidth=180;

ctx.beginPath();

ctx.moveTo(

-200,

h*0.75

);

ctx.quadraticCurveTo(

w*0.4,

h*0.15,

w+250,

h*0.45

);

ctx.stroke();

ctx.restore();

}

/* =========================================
   ANIMATION LOOP
========================================= */

function animate(){

ctx.clearRect(

0,

0,

w,

h

);

drawBackground();

drawMilkyWay();

drawStars();

requestAnimationFrame(

animate

);

}

animate();

/* =========================================
   LOADER
========================================= */

const loading =
document.getElementById("loading");

const intro =
document.getElementById("intro");

window.addEventListener("load",()=>{

setTimeout(()=>{

loading.classList.add("hide");

},1800);

});

/* =========================================
   AUDIO
========================================= */

const music =
document.getElementById("music");

function startMusic() {
    music.currentTime = 34;
    music.play();
}

document.body.addEventListener("click", () => {
    startMusic();
    showNextLine();
}, { once: true });

//setTimeout(startMusic,1800);

/* =========================================
   STOP MUSIC
========================================= */

music.addEventListener(

"timeupdate",

()=>{

if(music.currentTime>=63){

music.pause();

fadeEnding();

}

}

);

/* =========================================
   TEXT SYSTEM
========================================= */

const lyric =
document.getElementById("lyrics");

const subtitle =
document.getElementById("subtitle");

const title =
document.getElementById("title");

const lines = [
    "I would never fall in love again until I found her",
    "I said, I would never fall unless its you I fall into",
    "I was lost within the darkness, but then I found her",
    "I found you"
  ];

let current=0;

const delays = [
    8300, // Baris 1
    7900, // Baris 2
    6100, // Baris 3
    12000 // Baris 4 (biarkan sampai lagu selesai)
];

function showNextLine(){

    if(current >= lines.length){
        return;
    }

    lyric.classList.remove("show");

    setTimeout(() => {

        lyric.textContent = lines[current];

        lyric.classList.add("show");

        const delay = delays[current];

        current++;

        if(current < lines.length){
            setTimeout(showNextLine, delay);
        }

    }, 400);

}

//setTimeout(

//showNextLine,

//2500

//);

/* =========================================
   TITLE EFFECT
========================================= */

setTimeout(()=>{

title.style.transform=

"scale(1.05)";

title.style.transition=

"2s";

},3000);

setTimeout(()=>{

subtitle.style.opacity=".75";

},3500);

/* =========================================
   ENDING
========================================= */

function fadeEnding(){

const fade=

document.getElementById("fade");

fade.classList.add("show");

setTimeout(()=>{

lyric.textContent=

"Forever begins with you.";

title.style.opacity=0;

subtitle.style.opacity=0;

fade.classList.remove("show");

},1800);

}