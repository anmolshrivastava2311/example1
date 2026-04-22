let angle2 = 0;
let rotating = false;
let pulseAngle = 0;

// each layer: [size, c1, c2, c3, c4]
const layers = [
  [280,[18,125,51],[194,45,32],[38,32,65],[234,81,38]],
  [265,[194,45,32],[0,0,0],[234,81,38],[0,124,177]],
  [250,[38,32,65],[18,125,51],[46,61,116],[46,61,116]],
  [235,[155,56,37],[0,0,0],[234,81,38],[194,45,32]],
  [220,[234,81,38],[255,136,59],[207,111,59],[18,125,51]],
  [205,[194,45,32],[0,0,0],[255,136,59],[214,55,28]],
  [190,[81,87,53],[214,55,28],[0,124,177],[73,53,39]],
  [175,[46,61,116],[234,81,38],[214,55,28],[251,210,61]],
  [160,[214,55,28],[81,87,53],[73,53,39],[0,124,177]],
  [145,[0,0,0],[46,61,116],[254,158,66],[194,45,32]],
  [130,[166,74,42],[73,53,39],[207,111,59],[214,55,28]],
  [115,[38,32,65],[0,0,0],[214,55,28],[255,136,59]],
  [100,[214,55,28],[38,32,65],[251,210,61],[246,244,232]]
];

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(255);
  translate(width / 2, height / 2);
  stroke(255);

  // Draw square layers
  for (let [s, c1, c2, c3, c4] of layers) {
    if (rotating) rotate(angle2);

    fill(c1); square(0, 0, s);
    fill(c2); square(-s, 0, s);
    fill(c3); square(-s, -s, s);
    fill(c4); square(0, -s, s);
  }

  // Constant pulsating bindu
  let binduSize = map(sin(pulseAngle), -1, 1, 180, 200);
  fill(0);
  circle(0, 0, binduSize);

  // Animate
  pulseAngle += 0.05;      
  // constant pulse
  if (rotating) angle2 += 0.001;
}

function mousePressed() {
  // Mouse position relative to canvas center
  let mx = mouseX - width / 2;
  let my = mouseY - height / 2;

  // Distance from center
  let d = dist(0, 0, mx, my);

  // If clicked inside bindu
  if (d < 100) { 
    // max bindu radius
    rotating = !rotating;

    // Reset rotation when turned off
    if (!rotating) angle2 = 0;
  }
}