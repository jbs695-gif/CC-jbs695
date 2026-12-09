
//melody's demo for ref later
//let data; nyc1950;
//let boroughNames = [];
//let scaledSizes = []; //for shapes

//async function setup() {
 // createCanvas(600,600);
   //data = await loadTable('data/nyc_population_1950.csv',',','header');
   //console.log(data);
   //nyc1950 = data.getColumn('1950');
   //boroughNames = data.getColumn('Borough');
   //console.log(boroughNames);
 //}

 //function draw() {
  // background(220);
// } 

//using melody demo as ref + guidance from LLM
let data;
let heights = [];
let scaledSizes = [];

async function setup() {
  createCanvas(600,600);
  data = await loadTable('data/Species_clustering_classification.csv',',','header');
  console.log(data);
  heights = data.getColumn('height');
  scaledSizes = data.getColumn('crown_width');
}

function draw() {
  background(230,240,230);

  for (let i = 0; i < 20; i++) {
    let x = 20 + i * 29;
    let y = 550 - heights[i * 5000] * 20;

    stroke(120,90,60);
    line(x,y,x,550);

    noStroke();
    fill(70,140,90);
    circle(x,y,scaledSizes[i * 5000] * 5);
  }
}