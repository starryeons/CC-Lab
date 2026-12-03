
let bg;
let character;
let ai = [];
let clicked = false;
let talking = false;
let showTextBox = false;
let currentImage = 0;

async function setup() {
  createCanvas(1000, 600);
  imageMode(CENTER);

//load images
  let filenames = [
    "assets/background.jpg",
    "assets/base.png",
    "assets/clicked.png",
    "assets/angry.png",
    "assets/end.png",
    "assets/talk1.png",
    "assets/talk2.png"
  ];

  let promises = filenames.map(filename => {
    return new Promise((resolve, reject) => {
      loadImage(
        filename,
        img => resolve(img),
        err => reject({ filename, err })
      );
    });
  });

  try {
    let images = await Promise.all(promises);

  //separate assets
    bg = images[0];
    ai = images.slice(1);

    character = new Sprite(ai);

    console.log("All 7 images loaded successfully!");

  } catch (error) {
    console.error("Failed image:", error.filename);
    console.error(error.err);
  }
}

function draw() {

//bg
  if (bg) {
    image(bg, width / 2, height / 2, width, height);
  }

//sprite
  if (character) {

    //hover image/clicked (looking)
    if (!clicked && !talking) {
      if (mouseX > 50 && mouseX < 400 &&
          mouseY > 50 && mouseY < 550) {
        character.changeSprite(1);
      } else {
        character.changeSprite(0);
      }
    }

    //talking
    if (talking) {
      if (frameCount % 10 == 0) {
        if (currentImage < 1) {
          currentImage++;
        } else {
          currentImage = 0;
        }
      }

      character.changeSprite(4 + currentImage);
    }

    character.display();
  }
  //text box
if (showTextBox) {
  fill(0, 220);
  stroke(255, 0, 0);
  strokeWeight(3);
  rect(620, 380, 350, 200);
  //text
  noStroke();
  fill(255, 255, 255);
  textSize(18);
  textFont("monospace");
  textAlign(LEFT, TOP);
  text("The first entry. The author wrote it himself. He describes these repetitive replies he found on X and attributes it to bots. ", 640, 400, 310, 160);
}
}
//mouse presse()
function mousePressed() {
  // click body text(end; angry expression not included needs redraw)
  showTextBox = false
  if (mouseX > 455 && mouseX < 800 &&
           mouseY > 150 && mouseY < 450) {
    character.changeSprite(3);
    clicked = true;
    talking = false;
  }
  //click title or date (talk)
  else if (mouseX > 455 && mouseX < 650 &&
           mouseY > 50 && mouseY < 125) {
    talking = true;
    clicked = false;
    currentImage = 0;
     showTextBox = true;
  }

  //reset to base
  else {
    clicked = false;
    talking = false;
    currentImage = 0;
    character.changeSprite(0);
  }
}

// Sprite class
class Sprite {

  constructor(ai) {
    this.ai = ai;
    this.currentSprite = 0;
    this.x = width / 2;
    this.y = height / 2;
  }

  display() {
    // Lagging movement IMPORTANT DONT CHANGE
    this.x = lerp(this.x, mouseX + 75, 0.02);
    this.y = lerp(this.y, mouseY + 75, 0.02);

    image(this.ai[this.currentSprite], this.x, this.y, 150, 150);
  }

  changeSprite(index) {
    this.currentSprite = index;
  }
}
