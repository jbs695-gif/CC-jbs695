let model;
let camera;
let label = "";

async function setup() {
  createCanvas(600,600);

  model = await ml5.imageClassifier("teachablemachine.withgoogle.com/models/rDKTEpzF4/metadata.json");

  camera = createCapture(VIDEO);
  camera.hide();

  model.classifyStart(camera, gotResults);
}

function gotResults(results) {
  label = results[0].label;
}

function draw() {
  background(220);
  image(camera,50,50,500,375);

  textAlign(CENTER);
  textSize(32);

  if (label == "Smiling") {
    text("You are happy.",300,490);
  }

  if (label == "Frowning") {
    text("You are sad.",300,490);
  }

  if (label == "Neutral") {
    text("You are bored.",300,490);
  }

  textSize(20);
  text("Am I right?",300,530);
}