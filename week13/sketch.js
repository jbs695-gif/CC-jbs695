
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
}

function draw() {
  background(220);
  textAlign(CENTER);
  textSize(32);

  if (label == "Happy") {
    background("khaki");
    text("You are happy.",300,280);
  }

  if (label == "Sad") {
    background("lightblue");
    text("You are sad.",300,280);
  }

  if (label == "Neutral") {
    background("lightgray");
    text("You feel nothing.",300,280);
  }

  textSize(16);
  text("Am I right?",300,320);
}
