let MAX_WIDTH=500;
let c=0;
let SIZE_OF_RINGS=100;
let WAIT_TIME = 50;
let waitTime=0;
let bgColor;

let pallettes=[];
pallettes.push(["chartreuse", "darkgreen", "darkseagreen","forestgreen","green"]);
pallettes.push(["green","yellow","red","blue","black"]);
pallettes.push(["#FF3366","#2EC4B6","#F6F7F8","#011627","#20A4F3"]) //mint,blue,dark blue, red
pallettes.push(["#443742","#846C5B", "#CEA07E","#EDD9A3","#E2E8C0"]) //light browns earthy
pallettes.push(["#4E4187","#3083DC","#F8FFE5","#7DDE92","#2EBFA5"]) // very pretty cream, blue
//pallettes.push(["#2D82B7","#42E2B8","#FFC857","#07004D","#EB8A90","#F3DFBF"])
pallettes.push(["#2D82B7","#42E2B8","#FFC857","#07004D","#EB8A90"])
pallettes.push(["#CAF0F8","#90E0EF","#00B4D8","#0077B6","#03045E"]); // nice blues
pallettes.push(["#fffcf2","#ccc5b9","#403d39","#252422","#eb5e28"]) //halloween
pallettes.push(["#ffbe0b","#fb5607","#ff006e","#8338ec","#3a86ff"]) // bright colors


let randomIndex2;
let colorPallete;

function setup(){

  createCanvas(600,600);
  randomIndex2 = Math.floor(Math.random() * pallettes.length);
  colorPallete = pallettes[randomIndex2];
  let randomColor = Math.floor(Math.random() * colorPallete.length);
  bgColor = colorPallete[randomColor];
}

function draw(){

  background(bgColor);

  let randomIndex;


  w = MAX_WIDTH;
  c = 0;

  if (waitTime < WAIT_TIME) {

    while(w >= SIZE_OF_RINGS) {
      text(colorPallete, 10,10,10)
      strokeWeight(0);
      fill(colorPallete[c]); 
      ellipse(width/2, height/2, w, w);
      w -= SIZE_OF_RINGS ;
      c++;
    } 
    waitTime++;
  } else {
    randomIndex2 = Math.floor(Math.random() * pallettes.length);
    randomIndex1 = Math.floor(Math.random() * colorPallete.length);
    colorPallete = pallettes[randomIndex2];
    bgColor = colorPallete[randomIndex1];
    console.log("Changing colorPallete to: " + colorPallete + ", randomIndex1 is: " + randomIndex1 + ".")

    waitTime=0;
  }

}
