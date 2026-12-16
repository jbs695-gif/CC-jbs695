

//Array methods from class notes
let pos = []

function setup() {
  createCanvas(600, 600)
}

function draw() {
  background(180, 210, 235)

// Draw each snowflake stored in the array
  for (i=0; i<pos.length; i++) {
      drawSnowflake(pos[i][0], pos[i][1], 50)
  }
  console.log(pos)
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
  let distance = dist(mouseX, mouseY, x, y);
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