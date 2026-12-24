function setup() {
  createCanvas(480, 320);
  angleMode(DEGREES);
  noLoop();
}

function draw() {
  background("#0e2136");

  // Keep the target on the page.
  noFill();
  stroke("#72e7db");
  strokeWeight(3);
  circle(240, 200, 36);

  // Four numbers to try.
  push();
  translate(80, 60);
  rotate(0);
  scale(1);

  // The lamp is always 40 local units from its pin.
  stroke("#ffffff");
  strokeWeight(3);
  line(0, 0, 40, 0);
  noStroke();
  fill("#ff9c4a");
  circle(40, 0, 8);
  fill("#ffffff");
  circle(0, 0, 6);
  pop();
}
