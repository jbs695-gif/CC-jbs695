let model;
let camera;
let label = "";

async function setup() {
  createCanvas(600,600);

  model = await ml5.imageClassifier("https://teachablemachine.withgoogle.com/models/rDKTEpzF4/model.json");

  camera = createCapture(VIDEO);
  camera.hide();

  model.classifyStart(camera, gotResults);
}

function gotResults(results) {
  label = results[0].label;
  console.log(results[0]);
}

function draw() {
  background(220);
  textAlign(CENTER);
  textSize(32);

  if (label == "Happy") {
    background(240,230,140);
    text("You are happy.",300,490);
  }

  if (label == "Sad") {
    background(173,216,230);
    text("You are sad.",300,490);
  }

  if (label == "Neutral") {
    background(211,211,211);
    text("You feel nothing.",300,490);
  }

  image(camera,60,50,480,360);

  textSize(16);
  text("Am I right?",300,530);
}