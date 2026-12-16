//Array methods from class notes
let pos = []
//gonna try handpose, wish me luck
let handPose
let video
let hands = []
let fingerX = -100
let fingerY = -100

//hand tracking setup (using ml5 page for ref + adapted to snowflakes w/ LLM guidance)
async function setup() {
createCanvas(600, 600)
video = createCapture(VIDEO)
video.size(600, 600)
video.hide()
handPose = await ml5.handPose()
handPose.detectStart(video, gotHands)
}

function gotHands(results) {
  hands = results
}

//my cute snow blue backdrop
function draw() {
background(180, 210, 235)

//track pointer fingertip
if (hands.length > 0) {
fingerX = width - hands[0].index_finger_tip.x
fingerY = hands[0].index_finger_tip.y
  } else {
    fingerX = -100
    fingerY = -100
  }
// Draw each snowflake stored in the array, from last sketch
  for (i=0; i<pos.length; i++) {
      drawSnowflake(pos[i][0], pos[i][1], 50)
  }
  console.log(pos)


// Drawing a small dot for the interactivity, I want it to represent the fingertip
noStroke()
fill(255, 240, 170)
circle(fingerX, fingerY, 10)
}



function mousePressed() {
  pos.push([mouseX, mouseY])
}

function keyPressed() {
  pos.pop()
  //pos.shift()
}
// Custom function to draw a snowflake centered at (x, y), designed w/ LLM guidance
function drawSnowflake(x, y) {
  push()            // Save transformation state
  translate(x, y)   // Move origin to the snowflake position

  //going to try and attempt a new interaction (like with proximity) using the the distance function
  stroke(255)
  strokeWeight(2)
  let distance = dist(fingerX, fingerY, x, y)
  if (distance < 70) {
    stroke(255, 240, 170)
    strokeWeight(3)
    scale(1.5)
    rotate(frameCount * 0.05)
  } else {
    stroke(255)
    strokeWeight(2)
  }

  //went back because I feel like the interaction doesn't pay off. Going to try again but add in the roatate function
 // sweeeet (not sure if notes makes sense since's below haha. But I'm talking about the above, @ line 34 down)
//except I can't leave well enough alone, so I'm going to go back up and try handpose

  // 6-sided symmetry 
  for (let a = 0; a < 6; a++) {
    rotate(PI / 3)
    line(0, 0, 0, 20)   // Main arm
    line(0, 10, -5, 14) // Left branch
    line(0, 10, 5, 14)  // Right branch
  }

  pop();             // Restore transformation state
}

//attempt at making a class
class Snowflake {
  constructor(x, y) {
    this.x = x
    this.y = y
    this.speed = 1 // Falling speed
  }

  // Updates the snowflake's position, using Melody's falling shapes notes + LLM for guidance
  update() {
    this.y += this.speed
  }

  // Draws the snowflake
  display() {
    push()
    translate(this.x, this.y)
    stroke(255)
    strokeWeight(2)

    for (let a = 0; a < 6; a++) {
      rotate(PI / 3)
      line(0, 0, 0, 20)
      line(0, 10, -5, 14)
      line(0, 10, 5, 14)
    }

    pop()
  }
}
