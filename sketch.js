let balls = [];

let colorConfig = {
  r: [0, 50],
  g: [150, 255],
  b: [150, 255]
};

function changeColorGroup(rMin, rMax, gMin, gMax, bMin, bMax) {
  colorConfig.r = [rMin, rMax];
  colorConfig.g = [gMin, gMax];
  colorConfig.b = [bMin, bMax];
   for (let i = 0; i < 10; i++) {
    let burstBall = {
      x: mouseX || windowWidth / 2, 
      y: mouseY || windowHeight / 2,
      d: random(3, 20), 
      r: random(rMin, rMax),
      g: random(gMin, gMax),
      b: random(bMin, bMax),
      speedY: random(1, 3), 
      speedX: random(-1, -4)
    };
    balls.push(burstBall);
  }
}


function setup() {
  background(0);
  console.log("click the canvas");
  var myCanvas = createCanvas(windowWidth, windowHeight);
  myCanvas.parent("mySketch");
}

function draw() {
  background(0);
  if (mouseIsPressed) {
    let ballMotion = {
      x: mouseX + random(-20, 20),
      y: mouseY + random(-30, 30),
      d: random(3, 20),
      r: random(colorConfig.r[0], colorConfig.r[1]),
      g: random(colorConfig.g[0], colorConfig.g[1]),
      b: random(colorConfig.b[0], colorConfig.b[1]),
      speedY: random(1, 3),
      speedX: random(-1, -4),
      // sizeI: random(4,8)
    };
    balls.push(ballMotion);
  }
  for (let i = 0; i < balls.length; i++) {
    let ballMotion = balls[i];
    noStroke();
    fill(ballMotion.r, ballMotion.g, ballMotion.b);
    circle(ballMotion.x, ballMotion.y, ballMotion.d);


    ballMotion.y = ballMotion.y - ballMotion.speedY;
    ballMotion.x = ballMotion.x - ballMotion.speedX;
    
    if (ballMotion.y <-20){
      ballMotion.speedY = random(-4,-9);
    }
       ballMotion.y = ballMotion.y - ballMotion.speedY;
    
    if (ballMotion.x >width ){
       ballMotion.speedX = random(4,8)
    }
    ballMotion.x = ballMotion.x-ballMotion.speedX;
    
    //  ballMotion.y = ballMotion.y - 1 * 1.05;
    // ballMotion.x = ballMotion.x - 1 * 1.05;
    // ballMotion.i = ballMotion.i - ballMotion.sizeI;
    
    if (ballMotion.y > height || ballMotion.x < -20) {
      balls.splice(i, 1);
    }

    //  ballMotion.y = ballMotion.y - 1 * 1.05;
    // ballMotion.x = ballMotion.x - 1 * 1.05;
    // ballMotion.i = ballMotion.i - ballMotion.sizeI;

    // if (ballMotion.y < -20 || ballMotion.x > windowWidth) {
    //   balls.splice(i, 1);
    // }
  }
}