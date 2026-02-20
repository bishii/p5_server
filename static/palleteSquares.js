let myCircle;
let finishDict={}

let colorSwitch=0;

let lights=[];
let internalCounter=0;
let bgColor="#ccc5b9"

let pallettes=[];
pallettes.push(["chartreuse", "darkgreen", "darkseagreen","forestgreen","green"]);
pallettes.push(["green","yellow","red"]);
pallettes.push(["#FF3366","#2EC4B6","#F6F7F8","#011627","#20A4F3"]) //mint,blue,dark blue, red
pallettes.push(["#443742","#846C5B", "#CEA07E","#EDD9A3","#E2E8C0"]) //light browns earthy
pallettes.push(["#4E4187","#3083DC","#F8FFE5","#7DDE92","#2EBFA5"]) // very pretty cream, blue
pallettes.push(["#2D82B7","#42E2B8","#FFC857","#07004D","#EB8A90","#F3DFBF"])
pallettes.push(["#CAF0F8","#90E0EF","#00B4D8","#0077B6","#03045E"]); // nice blues
pallettes.push(["#fffcf2","#ccc5b9","#403d39","#252422","#eb5e28"]) //halloween
pallettes.push(["#ffbe0b","#fb5607","#ff006e","#8338ec","#3a86ff"]) // bright colors
// var lightColors=["#","#","#","#","#",]
// var lightColors=["#","#","#","#","#",]

//var lightColors=["red"]



class blinkingLight {
  constructor(x, y, size, onLength, offLength,onColor,offColor) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.onLength=onLength;
    this.offLength=offLength;
    this.internalCounter=internalCounter;
    this.colorSwitch=colorSwitch;
    this.onColor=onColor;
    this.offColor=offColor;
  }

  display() {


    if (this.colorSwitch == 0) {
      if (this.internalCounter > this.onLength) {
        this.colorSwitch=1
        fill(this.onColor)
        this.internalCounter=0;
      }else {
        fill(this.offColor)
      }

    } else {
      if (this.internalCounter > this.offLength) {
        this.colorSwitch=0;
        fill(this.offColor)
        this.internalCounter=0;
      } else {
        fill(this.onColor)
      }
    }
     this.internalCounter++;

     //DRAW THE SHAPE
     //circle(this.x,this.y,this.size)
     square(this.x,this.y,this.size)
     
     //text(this.onLength + " " + this.offLength+ " " + this.colorSwitch + "    " + this.internalCounter, this.x, this.y+50)
    }


}

function setup(){
  createCanvas(200, 200);

  const NUM_SHAPES=4;
  const SHAPE_SIZE=100;
  const NUM_COLUMNS=2;
  
  const COLUMN_SPACING=100;
  const ROW_SPACING=100;

  const randomIndex2 = Math.floor(Math.random() * pallettes.length);
  const colorPallete = pallettes[randomIndex2];

  const randomIndex = Math.floor(Math.random() * colorPallete.length);
  const randomColor = colorPallete[randomIndex];
  background(randomColor);

  frameRate(8)
    // Add light objects to the array.
    var number;
    var number2;
    var offTime;
    var onTime;
    horiz=0;
    row = 0;



    for (let i = 0; i < NUM_SHAPES; i += 1) {
      onTime = Math.floor(Math.random() * 100);
      offTime = Math.floor(Math.random() * 0);
      const randomIndex = Math.floor(Math.random() * colorPallete.length);
      const randomColor = colorPallete[randomIndex];
      const randomIndex2 = Math.floor(Math.random() * colorPallete.length);
      const randomColor2 = colorPallete[randomIndex2];
      


      if (i % NUM_COLUMNS === 0) {
        horiz=0;
        row+=ROW_SPACING;
      } else {
        horiz+=COLUMN_SPACING;
      }
      console.log (i + "  x" + horiz + "  y" + row + ".")
      
      let g = new blinkingLight(horiz, row-ROW_SPACING, SHAPE_SIZE, offTime, onTime,randomColor,randomColor);
       

      // Add the Frog to the array.
      lights.push(g);
    }
}

function draw(){
  //stroke(200,200,200)
  noStroke()
  for (let light of lights) {
    light.display();
   }
}
