
const NUM_SLICES = 4;
const CIRCLE_DIAMETER=200;
const FRAMES_PER_CYCLE=100;
const FRAMES_ON = 100;
const FRAMES_OFF = 2;
const TICKS_DEGREES=1;

let degreesPerSlice;
let frameCount;
let secondsHand;
let timeOff;
let timeOn;
let displayOn;


function setup(){

  createCanvas(1500, 2000);
  angleMode(DEGREES)
  rectMode(CENTER)
  frameCount = 0; 
  secondsHand=0;
  timeOff=0;
  timeOn=0;
  displayOn=true;
  framesOff=0;
}


function draw(){
  background(220);
  noFill();
  degreesPerSlice=360/NUM_SLICES;

  ellipse(100,100,CIRCLE_DIAMETER,CIRCLE_DIAMETER);
  stroke("black");
  strokeWeight(2);
  translate(100,100);
  
  if (displayOn) {
    console.log("Framecount >= secondsHand" + secondsHand + ".");
    rotate(secondsHand);
    line(0,0,CIRCLE_DIAMETER/2,0);
  }
  console.log("frameCount " + frameCount + ", FRAMES=" + FRAMES_PER_CYCLE + ".") 
  
  if (displayOn) {
    if (frameCount >= FRAMES_PER_CYCLE) {
      secondsHand+=TICKS_DEGREES;
      displayOn = false;
      frameCount=0;
    }
  } else {
    if (framesOff >= FRAMES_OFF) {
      displayOn = true;
      framesOff = 0;
    } else {
      framesOff ++;
    }
  }
  
  frameCount++;
  timeOn++;

  if (secondsHand >= 360) {
      secondsHand = 0;
  }

}