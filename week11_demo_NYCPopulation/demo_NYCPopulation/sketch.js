let data; nyc1950;
let boroughNames = [];

async function setup() {
  createCanvas(600,600);
  data = await loadTable('data/nyc_population_1950.csv',',','header');
  console.log(data);
  nyc1950 = data.getColumn('1950');
  boroughNames = data.getColumn('Borough');
  console.log(boroughNames);
}

function draw() {
  background(220);
}