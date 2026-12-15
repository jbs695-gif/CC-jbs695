
let centerColors = [];

function setup() {
  let canvas = createCanvas(500, 500);
  canvas.parent('week14-sketch'); // do not delete - links to your index.html pages (description)
  
  // Array of custom colors (flowery). I picked out the colors through testing. Wanted to add a lavander but decided on making that the background.
  centerColors = [
    color(255, 204, 0),   // Warm yellow
    color(255, 100, 0),   // Sunburnt orange
    color(255, 105, 180), // Pink
    color(138, 43, 226)   // Purple
  ];
}


function draw() {
  background(255,209,220);

  // Pick an array index based on the minute; this use of the minute() function is here is from tje
  let colorIndex = minute() % centerColors.length;
  fill(centerColors[colorIndex]);
  ellipse(250, 250, 100, 100);