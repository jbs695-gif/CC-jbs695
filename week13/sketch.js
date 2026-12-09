let model;
let camera;
let label = "";

async function setup() {
  createCanvas(600,600);

  model = await ml5.imageClassifier("https://teachablemachine.withgoogle.com/models/rDKTEpzF4/model.json");

  camera = createCapture(VIDEO);
  camera.size(500,375);
  camera.hide();

  model.classifyStart(camera, gotResults);
}

function gotResults(results) {
  if (results && results.length > 0) {
    label = results[0].label;
  }
}

function draw() {
  background(220);
  noTint();

  if (label == "Smiling") {
    background(240,230,140);
    tint(255,255,100);
  }

  if (label == "Frowning") {
    background(173,216,230);
    tint(150,150,255);
  }

  if (label == "Neutral") {
    background(211,211,211);
    tint(180,180,180);
  }

  image(camera,50,50,500,375);
  noTint();

  fill(0);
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