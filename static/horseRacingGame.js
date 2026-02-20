let myCircle;
let finishDict={}
raceResults=[];
allTimeResults=[];


let colorHue1 = 0;
let colorHue2 = 0;
let colorHue3 = 0;

size1 = 50;
size2 = 50;
size3 = 50;
size4 = 50;
size5 = 50;

let latestRowY;
var speed = 0;

let colorsList = {1:[60, 250, 100], 2:[60, 20, 10], 3:[160, 22, 100], 4:[200, 20, 180], 5: [72, 128, 250]}

function keyPressed() {
  if (key == 's') {
    saveGif('animation.gif',3);
  }
}


function setup(){

  createCanvas(1500, 2000);
  myCircle = new p5.Vector(200, 100);
  myCircle2 = new p5.Vector(200, 150);
  myCircle3 = new p5.Vector(200, 200);
  myCircle4 = new p5.Vector(200, 250);
  myCircle5 = new p5.Vector(200, 300);
}

function getRandomRoll() {
  let x = random(0, 100);
  if (x < 40) {
    return 40
  } else if (x < 90) {
    return 10
  } else {
    return 40
  }

}

function draw(){
  frameRate(360);
  colorHue1+=1;
  background(50);

  fill(200, 200, 200);
  strokeWeight(2);
  stroke("black")

  p = 1;
  if ((raceResults.length) == 5 & (frameCount % 350 === 0)) {
    allTimeResults.push(raceResults);
    raceResults=[];
    myCircle.x=100;
    myCircle2.x=100;
    myCircle3.x=100;
    myCircle4.x=100;
    myCircle5.x=100;
  }


  // print history rows
  p = 0
  for (row in allTimeResults) {
      text("Race #" + p + "==> " + allTimeResults[p], 200, 800 + (p * 15) );
      
      let q=1;
      for (circ of allTimeResults[p]) {
        fill(colorsList[circ])
        circle(1000+(q*30),50+(p*30),30)
        q++;
      }
      p++;
  }

  //after 10 games, then freeze.
  if (p==10) {
     noLoop();
  } else {
    //Grey Circles
    fill (50,50,50)
    setLineDash([5, 5]);
    circle(1000+(30),50+(p*30),30)
    circle(1000+(60),50+(p*30),30)
    circle(1000+(90),50+(p*30),30)
    circle(1000+(120),50+(p*30),30)
    circle(1000+(150),50+(p*30),30)
    setLineDash([]);

  latestRowY = 50 + (p*30);
  }
  

// Draw circles as they progress down the line
  if (myCircle.x < 880) {
    fill(60, 250, 100);
       rect(100,75,myCircle.x-100,50)
       circle(myCircle.x, myCircle.y, size1);
  } else {
    if ( !(raceResults.includes(1))) {
      raceResults.push(1);  
    }
    // draw regular dot and trail...
    fill(60, 250, 100);
    rect(100,75,780,50)
    circle(880,myCircle.y,size1);

    // draw the historical dot
    circle(1000 + (raceResults.indexOf(1) + 1)*30,latestRowY,30);

  }

  if (myCircle2.x < 880) {
    fill(60, 20, 10);
    rect(100,125,myCircle2.x-100,50)
    circle(myCircle2.x, myCircle2.y, size2);
  } else { 
    if ( !(raceResults.includes(2))) {
      raceResults.push(2);  
    }
    fill(60, 20, 10);
    rect(100,125,780,50)
    circle(880,myCircle2.y,size1);
    circle(1000 + (raceResults.indexOf(2) + 1)*30,latestRowY,30);

  }

  if (myCircle3.x < 880) {
    fill(160, 22, 100);
    rect(100,175,myCircle3.x-100,50)
    circle(myCircle3.x, myCircle3.y, size3);
  } else { 
    if ( !(raceResults.includes(3))) {
      raceResults.push(3);  
    }
    fill(160, 22, 100);
    rect(100,175,780,50)
    circle(880,myCircle3.y,size3);
    circle(1000 + (raceResults.indexOf(3) + 1)*30,latestRowY,30);

  }

  if (myCircle4.x < 880) {
    fill(200, 20, 180);
    rect(100,225,myCircle4.x-100,50)
    circle(myCircle4.x, myCircle4.y, size4);
  } else { 
    if ( !(raceResults.includes(4))) {
      raceResults.push(4);  
    }
    fill(200, 20, 180);
    rect(100,225,780,50)
    circle(880,myCircle4.y,size4);
    circle(1000 + (raceResults.indexOf(4) + 1)*30,latestRowY,30);
  }

  if (myCircle5.x < 880) {
    fill(72, 128, 250);
    rect(100,275,myCircle5.x-100,50)
    circle(myCircle5.x, myCircle5.y, size5);
  } else { 
    if ( !(raceResults.includes(5))) {
      raceResults.push(5);  
    }
    fill(72, 128, 250);
    rect(100,275,780,50)
    circle(880,myCircle5.y,size5);
    circle(1000 + (raceResults.indexOf(5) + 1)*30,latestRowY,30);
  }



  if ( (myCircle.x < 880) & (frameCount % 10 === 0)) {
      myCircle.x+=getRandomRoll();
    }

  if ( (myCircle2.x < 880) & (frameCount % 10 === 0)) {
    myCircle2.x+=getRandomRoll();
    }

  if ( (myCircle3.x < 880) & (frameCount % 10 === 0)) {
      myCircle3.x+=getRandomRoll();
    }

  if ( (myCircle4.x < 880) & (frameCount % 10 === 0)) {
        myCircle4.x+=getRandomRoll();
    }

  if ( (myCircle5.x < 880) & (frameCount % 10 === 0)) {
          myCircle5.x+=getRandomRoll();
    }

      


  if(myCircle.x > width-100){
    myCircle.x = 100;
    colorHue1+=50;
  }

  if(myCircle2.x > width-100){
    myCircle2.x = 100;
    colorHue1+=50;
  }
  if(myCircle3.x > width-100){
    myCircle3.x = 100;
    colorHue1+=50;
  } 
  if(myCircle4.x > width-100){
    myCircle4.x = 100;
    colorHue1+=50;
  } 
  if(myCircle5.x > width-100){
    myCircle5.x = 100;
    colorHue1+=50;
  } 

  stroke("white");
  strokeWeight(5);
  line(900, 20, 900, 600);
}

function setLineDash(list) {
  drawingContext.setLineDash(list);
}

function startMotion(){
  speed = 1;
}