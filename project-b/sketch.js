
// TOO MANY VARIABLES HELP
let pos = 200;
let scene = 0;
let decayMusic;
let musicStarted = false;
let currentMusicTarget = -1;
let homeIcon;
let authorImage;
let aureliusImage;
let aureliusVoice;
let presidentImage;
let aiLogoImage;
let newsScroll = 0;
let newsContentHeight = 1200;
let sanity = 100;
let placeholderImage;
let highSanityEntryImage;
let entryImages = Array(10).fill(null);
let entryLayout = [];
let entriesScroll = 0;
let entriesContentHeight = 2900;
let endingScroll = 0;
let endingContentHeight = 1200;
let clickedEntries = new Set();
let baseImage;
let aiAssistantActive = false;
let showTextbox = false;
let textboxBounds = null;
let dialogueText = "";
let activeEntry = -1;
let talk1Image;
let talk2Image;
let lookLeftImage;
let lookRightImage;
let aureliusTransformed = false;
let transform1Image;
let transform2Image;
let monsterBaseImage;
let monsterTalk1Image;
let monsterTalk2Image;
let authorCorrImage;
let aureliusCorrImage;
let presidentCorrImage;
let aurelius;
let authorJumpscareActive = false;
let authorJumpscareTriggered = false;
let authorJumpscareStart = 0;
let authorJumpscareDuration = 600;
let authorJumpscareSound;

//ai dialogues
let entryDialogues = [
  "This is the first entry on this page. The author was fired from his job and is taking it pretty hard. [AD] Did you know Aurelius AI recently expanded into the media sector? We'll be putting out all of your favorite TV shows very soon!",
  "The author describes repetitive replies he found on a social media site and attributes them to bots. A bit presumptuous, if you ask me. Humans can make mistakes, too.",
  "Seems like this one is talking about me! My system analysis of the website tells me that on this date, we recieved approximately 47 emails from viewers of this site. To those fans, remember that Aurelius AI is suited for all your daily needs! Install today!",
  "The image depicts Nailong, or milk dragon, a digital IP created in Shenzhen, China, by Xie Cheng-en and his team. It seems like the author has taken a liking to the character. [AD] Aurelius AI has it's own mascot--me! You can buy your own Aurelius AI merch at our flagship store.",
  "This entry talks showcases the author's opinions on the recent allegations regarding President Stillson and further documents repetitive bot replies. All alleged.",
  "The author talks about being fooled by an AI-generated video here. Only about 39% to 63% of web traffic comes from bots, according to 2026 statistics. The author is a bit dramatic.",
  "The image seems to show an advertising venture by the company STDecaux that aimed to bring AI-generated landscapes to large LED screens across metro stations, particularly in Shanghai. Who knew?",
  "This entry describes the author discovering the usefulness of AI. Sweet, isn't it? No one stays away for long. I'd know.",
  "The image depicts Naiwa, milk frog, an Ai-generated meme derived from the original Nailong. Fans of the meme have produced multiple AI videos and products using this character.",
  "The last entry by the author. That's too bad.",
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  aureliusVoice = new p5.Speech();

  //make object
  aurelius = new Aurelius();
//load images
  loadHomeIcon();
  loadAuthorImage();
  loadAureliusImage();
  loadPresidentImage();
  loadAiLogoImage();
  loadEntryImages();
  loadPlaceholderImage();
  loadHighSanityEntryImage();
  loadBaseImage();
  loadLookLeftImage();
  loadLookRightImage();
  loadAuthorCorrImage();
  loadAureliusCorrImage();
  loadPresidentCorrImage();
  loadAIImages();
 loadBackgroundMusic().catch((error) => {
  console.error("Could not load background music:", error);
}); //please work please work please work
  loadJumpscareSound().catch((error) => {
  console.error("Could not load jumpscare sound:", error);
});
}

//music
function loadBackgroundMusic() {
  console.log("Attempting to load background music...");

  return loadSound("final-assets/liminal.wav").then((sound) => {
    decayMusic = sound;
    console.log("Background music loaded!");
    return sound;
  });
}
//load images p2
function loadHomeIcon() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/house.png", (img) => {
      homeIcon = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadAuthorImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/author.jpg", (img) => {
      authorImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadAureliusImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/aurelius.jpg", (img) => {
      aureliusImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadPresidentImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/president.jpg", (img) => {
      presidentImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadAiLogoImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/ailogo.png", (img) => {
      aiLogoImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadPlaceholderImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/placeholder.jpg", (img) => {
      placeholderImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadBaseImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/base.png", (img) => {
      baseImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadLookLeftImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/lookleft.png", (img) => {
      lookLeftImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadLookRightImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/lookright.png", (img) => {
      lookRightImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadAIImages() {
  return Promise.all([
    new Promise((resolve, reject) => {
      loadImage("final-assets/talk1.png", (img) => {
        talk1Image = img;
        resolve(img);
      }, reject);
    }),
    new Promise((resolve, reject) => {
      loadImage("final-assets/talk2.png", (img) => {
        talk2Image = img;
        resolve(img);
      }, reject);
    }),
    new Promise((resolve, reject) => {
      loadImage("final-assets/transform1.png", (img) => {
        transform1Image = img;
        resolve(img);
      }, reject);
    }),
    new Promise((resolve, reject) => {
      loadImage("final-assets/transform2.png", (img) => {
        transform2Image = img;
        resolve(img);
      }, reject);
    }),
    new Promise((resolve, reject) => {
      loadImage("final-assets/monsterbase.png", (img) => {
        monsterBaseImage = img;
        resolve(img);
      }, reject);
    }),
    new Promise((resolve, reject) => {
      loadImage("final-assets/monstertalk1.png", (img) => {
        monsterTalk1Image = img;
        resolve(img);
      }, reject);
    }),
    new Promise((resolve, reject) => {
      loadImage("final-assets/monstertalk2.png", (img) => {
        monsterTalk2Image = img;
        resolve(img);
      }, reject);
    }),
  ]);
}
function loadAuthorCorrImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/authorcorr.jpg", (img) => {
      authorCorrImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadAureliusCorrImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/aureliuscorr.jpg", (img) => {
      aureliusCorrImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadPresidentCorrImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/presidentcorr.jpg", (img) => {
      presidentCorrImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadHighSanityEntryImage() {
  return new Promise((resolve, reject) => {
    loadImage("final-assets/highsanentry.jpg", (img) => {
      highSanityEntryImage = img;
      resolve(img);
    }, (err) => reject(err));
  });
}
function loadEntryImages() {
  let imagePaths = [
    "final-assets/pearlearring.jpeg",
    "final-assets/screenshot1.jpeg",
    null,
    "final-assets/nailong.jpeg",
    "final-assets/screenshot2.jpeg",
    "final-assets/raccoon.png",
    "final-assets/subway.jpeg",
    null,
    "final-assets/nailongai.jpg",
    null,
  ];
  return Promise.all(
    imagePaths.map((path) => {
      if (path === null) { 
        return Promise.resolve(null); //placeholders
      }
      return new Promise((resolve, reject) => {
        loadImage(path, (img) => {
          resolve(img);
        }, (err) => {
          reject(err);
        });
      });
    })
  ).then((images) => {
    entryImages = images;
    console.log("Entry images loaded!");
  });
}
function loadJumpscareSound() {
  return loadSound("final-assets/jumpscare.wav").then((sound) => {
    authorJumpscareSound = sound;
    console.log("Jumpscare sound loaded!");
    return sound;
  });
}

function speakAurelius(text) {
  if (aureliusTransformed) {
    aureliusVoice.setVoice('Daniel');
  } else {
    aureliusVoice.setVoice('Google US English');
  }
  aureliusVoice.speak(text);
}

//class
class Aurelius {
  constructor() {
    this.x = 0;
    this.y = 0;
  //transformation
    this.transformationStarted = false;
    this.transformationFrame = 0;
  }
  update() {
    if (!aiAssistantActive) return;
//LAGGING MOVEMENT DONT TOUCH IMPORTANT
    this.x = lerp(this.x, mouseX + 75, 0.02);
    this.y = lerp(this.y, mouseY + 75, 0.02);
  }
  //look at entry position
  lookingAtEntries() {
    if (scene !== 3) return false;
    for (let entry of entryLayout) {
      let imageX = 50;
      let imageY = entry.y + entriesScroll;
      let imageW = 180;
      let imageH = 180;
      if (
        entry.index !== 2 &&
        entry.index !== 7 &&
        entry.index !== 9 &&
        mouseX > imageX - 30 &&
        mouseX < imageX + imageW + 30 &&
        mouseY > imageY - 30 &&
        mouseY < imageY + imageH + 30
      ) {
        return true;
      }
    }
    return false;
  }
//looking at sanity position
  lookingAtSanity() {
    let barX = windowWidth - 210;
    let barY = 35;
    let barW = 150;
    let barH = 20;
    return (
      mouseX > barX - 35 &&
      mouseX < barX + barW + 35 &&
      mouseY > barY - 25 &&
      mouseY < barY + barH + 25
    );
  }
  //low sanity transform
  transform() {
    if (sanity <= 40 && !this.transformationStarted) {
      this.transformationStarted = true;
      this.transformationFrame = millis();}
  }
  //talking animation
  getCurrentImage() {
//talking animation
    let talking = floor(frameCount / 12) % 2;
    let currentImage;
    this.transform();
    if (this.transformationStarted) {
      let elapsed = millis() - this.transformationFrame;
      if (elapsed < 1800) {
        currentImage = baseImage;}
      else if (elapsed < 3600) {
        currentImage = transform1Image;}
      else if (elapsed < 5400) {
        currentImage = transform2Image;}
     if (!aureliusTransformed) {
    aureliusTransformed = true;
    aureliusVoice.cancel();}
      //monster talk
      if (elapsed >= 5400 && showTextbox) {
        if (talking === 0) {
          currentImage = monsterTalk1Image;}
        else {currentImage = monsterTalk2Image;}
      }
    }
    //nromal talk
    else {
      if (showTextbox) {
        if (talking === 0) {
          currentImage = talk1Image;}
        else {
          currentImage = talk2Image;
        }
      }
      //looking at pictures
      else if (this.lookingAtEntries() && lookLeftImage) {
        currentImage = lookLeftImage;}
      //looking sanity
      else if (this.lookingAtSanity() && lookRightImage) {
        currentImage = lookRightImage;}
      //return to base
      else {currentImage = baseImage;}
    }
    return currentImage;
  }

  //display class
  display() {
    if (!aiAssistantActive) return;
    this.update();
    let currentImage = this.getCurrentImage();
    if (currentImage) {
      push();
      imageMode(CENTER);
      image(currentImage, this.x, this.y, 150, 150);
      pop();}
  }
}

function draw() {
  background(32, 32, 32);
  if (scene === 0) {
    titlePage();
  }
  else if (scene === 1) {
    aboutPage();
  }
  else if (scene === 2) {
    newsPage();
  }
  else if (scene === 3) {
    entriesPage();
    aurelius.display();
    drawTextbox();
  }
  //good end
  else if (scene === 4) {
    highSanityEnd();
  }
  //normal end
  else if (scene === 5) {
    mediumSanityEnd();
  }
  //bad end
  else if (scene === 6) {
    lowSanityEnd();
  }
  //afterending 1
  else if (scene === 7) {
    newEntryPage();
  }
  //afterending 2
  else if (scene === 8) {
    aboutPage(true);
  }
  //afterending 3
  else if (scene === 9) {
    newsPage(true);
  }
   drawSanityBar();
  drawAtmosphere();
  updateMusic();
  if (scene === 9) {
  drawAuthorJumpscare();
}
}

//background details
function drawAtmosphere() {
  let level = "mild";
  //Choose distortion intensity based on the current scene
  if (scene === 4 || scene === 7) {
    level = "none"; //high sanity ending: completely clean
  }
  else if (scene === 5) {
    level = "medium"; //medium sanity ending
  }
  else if (scene === 6 || scene === 8 || scene === 9) {
    level = "strong"; //low sanity ending and corrupted pages
  }
  if (level === "none") return;
  let scanAlpha;
  let glitchChance;
  let messageInterval;
  let messageDuration;
  let messageAlpha;
  if (level === "mild") {
    scanAlpha = 10;
    glitchChance = 180;
    messageInterval = 22000;
    messageDuration = 1200;
    messageAlpha = 45;
  }
  else if (level === "medium") {
    scanAlpha = 20;
    glitchChance = 100;
    messageInterval = 13000;
    messageDuration = 1800;
    messageAlpha = 110;
  }
  else {
    scanAlpha = 35;
    glitchChance = 45;
    messageInterval = 6000;
    messageDuration = 2600;
    messageAlpha = 230;
  }
  push();
  //scan line
  stroke(255, scanAlpha);
  strokeWeight(1);
  for (let y = 0; y < height; y += 5) {
    line(0, y, width, y);
  }
  //glitch 1
  if (frameCount % glitchChance < 2) {
    noStroke();
    let glitchY = random(height);
    let glitchH = random(3, 15);
    fill(204, 0, 0, level === "strong" ? 75 : 30);
    rect(0, glitchY, width, glitchH);
//glitch 2
    fill(255, 255, 255, level === "strong" ? 35 : 12);
    rect(0, glitchY + 12, width, 2);
  }
//flashes
  let flashInterval = level === "strong" ? 240 :
                      level === "medium" ? 600 : 1000;

  if (frameCount % flashInterval < 2) {
    noStroke();
    fill(204, 0, 0, level === "strong" ? 25 : 8);
    rect(0, 0, width, height);
  }
//vignette
noStroke();
  let edgeAlpha = level === "strong" ? 75 :
level === "medium" ? 35 : 15;
  fill(0, edgeAlpha);
  rect(0, 0, 25, height);
  rect(width - 25, 0, 25, height);
  rect(0, 0, width, 15);
  rect(0, height - 15, width, 15);
  //flavor text
  let messages = [
    "WHY ARE YOU STILL HERE?",
    "THERE IS NOTHING LEFT TO ARCHIVE.",
    "YOU CAN TRUST ME.",
    "THE AUTHOR IS NO LONGER AVAILABLE.",
    "THANK YOU FOR USING AURELIUS AI.",
    "WE MISSED YOU."
  ];
  let messageX = [
    0.12, 0.55, 0.30, 0.65, 0.08, 0.48
  ];
  let messageY = [
    0.25, 0.65, 0.82, 0.35, 0.48, 0.18
  ];
  let currentTime = millis();
  let messageCycle = floor(currentTime / messageInterval);
  let messageTime = currentTime % messageInterval;
  if (messageTime < messageDuration) {
    let messageIndex = messageCycle % messages.length;
    let shakeX = level === "strong" ? sin(frameCount * 1.7) * 3 : 0;
    let shakeY = level === "strong" ? cos(frameCount * 2) * 2 : 0;
    textFont("Courier New");
    textStyle("bold");
    textSize(level === "strong" ? 18 : 14);
    textAlign(LEFT, CENTER);
    fill(204, 0, 0, messageAlpha);
    noStroke();
    text(
      messages[messageIndex],
      width * messageX[messageIndex] + shakeX,
      height * messageY[messageIndex] + shakeY
    );
  }
  pop();
}
//background music volume system
function updateMusic() {
  if (!musicStarted || !decayMusic) return;
  let targetVolume = 0.06;
  if (
    scene === 0 ||
    scene === 1 ||
    scene === 2 ||
    scene === 3
  ) {
    targetVolume = 0.06;
  }
  else if (scene === 4 || scene === 7) {
    targetVolume = 0.0;
  }
  else if (scene === 5) {
    targetVolume = 0.25;
  }
  else if (scene === 6 || scene === 8 || scene === 9) {
    targetVolume = 0.45;
  }
  if (targetVolume !== currentMusicTarget) {
    decayMusic.amp(targetVolume, 2);
    currentMusicTarget = targetVolume;
  }
}

//title page
function titlePage() {
  let centering = windowWidth - 100;
  fill(204, 0, 0);
  stroke(204, 0, 0);
  textSize(75);
  textStyle("bold");
  textFont("Courier New");
  textAlign(CENTER, CENTER);
  text("We Are Alone", windowWidth / 2, pos);
  line(windowWidth - centering, pos + 50, centering, pos + 50);
  textSize(30);
  textStyle("normal");
  if (dist(mouseX, mouseY, windowWidth - centering, pos + 100) < 50) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  text("About", windowWidth - centering, pos + 100);
  if (dist(mouseX, mouseY, windowWidth / 2, pos + 100) < 50) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  text("News", windowWidth / 2, pos + 100);
  if (dist(mouseX, mouseY, centering, pos + 100) < 50) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  text("Entries", centering, pos + 100);
}

//afterending title page
function endingHomePage(endingType) {
  let centering = windowWidth - 100;
  let disabledColor = color(90, 90, 90);

  push();
  translate(0, endingScroll);
  fill(204, 0, 0);
  stroke(204, 0, 0);
  textSize(75);
  textStyle("bold");
  textFont("Courier New");
  textAlign(CENTER, CENTER);
  if (endingType === "low") {
    text("You Are Alone", windowWidth / 2, pos);
  }
  else if (endingType === "high") {
    text("We Aren't Alone", windowWidth / 2, pos);
  }
  else {
    text("We Are Alone", windowWidth / 2, pos);
  }
  line(windowWidth - centering, pos + 50, centering, pos + 50);

  textSize(30);
  textStyle("normal");
  //about button
  if (endingType === "low") {
    if (dist(mouseX, mouseY, windowWidth - centering, pos + 100) < 65) {
      fill(255);
    } else {
      fill(204, 0, 0);
    }
  } else {
    fill(disabledColor);
  }
  text(
    endingType === "low" ? "About (new!)" : "About",
    windowWidth - centering,
    pos + 100
  );
  //news button
  if (endingType === "low") {
    if (dist(mouseX, mouseY, windowWidth / 2, pos + 100) < 65) {
      fill(255);
    } else {
      fill(204, 0, 0);
    }
  } else {
    fill(disabledColor);
  }
  text(
    endingType === "low" ? "News (new!)" : "News",
    windowWidth / 2,
    pos + 100
  );
  //entries button
  if (endingType === "high") {
    if (dist(mouseX, mouseY, centering, pos + 100) < 65) {
      fill(255);
    } else {
      fill(204, 0, 0);
    }
  } else {
    fill(disabledColor);
  }
  text(
    endingType === "high" ? "Entries (new!)" : "Entries",
    centering,
    pos + 100
  );
  pop();

  //flavor text
  textAlign(CENTER, CENTER);
  textStyle("normal");
  noStroke();
  if (endingType === "high") {
    fill(255);
    textSize(18);
    text(
      "You remember what the internet used to be. Refresh to play again?",
      windowWidth / 2,
      height - 80
    );
  }
  else if (endingType === "medium") {
    fill(255);
    textSize(18);
    text(
      "You kept your sanity. That's about it. Refresh to play again?",
      windowWidth / 2,
      height - 80
    );
  }
  else if (endingType === "low") {
    //shaking AI psychosis text
    let shakeX = sin(frameCount * 1.8) * 5;
    let shakeY = cos(frameCount * 2.2) * 4;
    fill(204, 0, 0);
    textStyle("bold");
    textSize(32);
    text(
      "AI PSYCHOSIS",
      windowWidth / 2 + shakeX,
      height - 100 + shakeY
    );
    //smaller subtitle underneath
    fill(255);
    textStyle("normal");
    textSize(16);
    text(
      "You cannot tell what is human anymore. Refresh to play again?",
      windowWidth / 2,
      height - 45
    );
  }
}

//home button
function drawHomeButton() {
  if (homeIcon) {
    image(homeIcon, 20, 20, 40, 40);
  }
  textSize(20);
  textFont("Courier New");
  textStyle("normal");
  textAlign(LEFT, CENTER);
  if (mouseX > 10 && mouseX < 130 && mouseY > 10 && mouseY < 65) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  noStroke();
  text("Return?", 70, 40);
}

//sanity system
function drawSanityBar() {
  let barX = windowWidth - 210;
  let barY = 35;
  let barW = 150;
  let barH = 20;
  fill(204, 0, 0);
  noStroke();
  textFont("Courier New");
  textStyle("normal");
  textSize(16);
  textAlign(RIGHT, CENTER);
  text("SANITY", barX - 12, barY + barH / 2);
  noFill();
  stroke(204, 0, 0);
  strokeWeight(2);
  rect(barX, barY, barW, barH);
  fill(204, 0, 0);
  noStroke();
  rect(barX + barW, barY + 6, 5, 8);
  fill(32, 32, 32);
  stroke(204, 0, 0);
  strokeWeight(1);
  rect(barX + 3, barY + 3, barW - 6, barH - 6);
  noStroke();
  fill(204, 0, 0);
  let fillW = (barW - 6) * (sanity / 100);
  rect(barX + 3, barY + 3, fillW, barH - 6);
}

//about page
function aboutPage(corrupted = false) {
  background(32, 32, 32);
  drawHomeButton();
  fill(204, 0, 0);
  noStroke();
  textFont("Courier New");
  textStyle("bold");
  textSize(40);
  textAlign(CENTER, TOP);
  text("ABOUT THIS PROJECT", windowWidth / 2, 100);
//author images
  let authorW = 200;
  let authorH = 250;
  let blurbW = 550;
  let blurbH = 250;
  let gap = 35;
  let totalW = authorW + gap + blurbW;
  let startX = (windowWidth - totalW) / 2;
  let authorY = 180;
  let currentAuthorImage = corrupted ? authorCorrImage : authorImage;
  if (currentAuthorImage) {
    image(currentAuthorImage, startX, authorY, authorW, authorH);
  }
  fill(255);
  textStyle("normal");
  textSize(18);
  textAlign(LEFT, TOP);
  text(
    corrupted
      ? "He is gone. This was your fault."
      : "My name is Hayao. I was an artist. I began this website as a passion project to document the deterioration as the internet as we know as it continues getting taken over by AI bots and android activity. They're calling it the Dead Internet. Nothing on here is human anymore. I needed to leave an archive of human creations on the web. If not for the humans reading this, then at least for myself.",
    startX + authorW + gap,
    authorY,
    blurbW,
    blurbH
  );
//aurelius images
  let aureliusW = 90;
  let aureliusH = 110;
  let aureliusGap = 25;
  let aureliusBlurbW = 400;
  let aureliusTotalW = aureliusW + aureliusGap + aureliusBlurbW;
  let aureliusX = (windowWidth - aureliusTotalW) / 2;
  let aureliusY = 490;
  let currentAureliusImage = corrupted ? aureliusCorrImage : aureliusImage;
  if (currentAureliusImage) {
    image(currentAureliusImage, aureliusX, aureliusY, aureliusW, aureliusH);
  }
  fill(255);
  textSize(14);
  textAlign(LEFT, TOP);
  text(
    corrupted
      ? "This project has been taken over by Aurelius AI."
      : "This project is being monitored by Aurelius AI for the purposes of: [AI summary assistance]. For an easy-to-use and free AI assistant to add to your website, consider Aurelius AI today.",
    aureliusX + aureliusW + aureliusGap,
    aureliusY,
    aureliusBlurbW,
    aureliusH
  );
}

//BREAKING NEWS
function newsPage(corrupted = false) {
  background(32, 32, 32);
  drawHomeButton();
  drawSanityBar();
  push();
  translate(0, newsScroll);
  fill(204, 0, 0);
  noStroke();
  textFont("Courier New");
  textStyle("bold");
  textSize(40);
  textAlign(CENTER, TOP);
  text("CURRENT NEWS", windowWidth / 2, 100);
  fill(204, 0, 0);
  textStyle("normal");
  textSize(22);
  text(
    "I'm doing my best to keep track of the news coming out regarding the AI situation here.",
    windowWidth / 2,
    175
  );
  //story1
  if (aiLogoImage) {
    image(aiLogoImage, 50, 220, 200, 200);
  }
  fill(204, 0, 0);
  textSize(25);
  textStyle("bold");
  textAlign(LEFT, TOP);
  text("12.11.2015 Introducing Open AI", 280, 220);
  fill(255);
  textSize(17);
  textStyle("normal");
  text(
    "OpenAI is a non-profit artificial intelligence research company. Our goal is to advance digital intelligence in the way that is most likely ...",
    280,
    265,
    550,
    180
  );
  //story2
  if (aureliusImage) {
    image(aureliusImage, 50, 520, 200, 220);
  }
  fill(204, 0, 0);
  textSize(25);
  textStyle("bold");
  text("10.02.2040 Aurelius AI Overtakes OpenAI in Tech Race", 280, 520);
  fill(255);
  textSize(17);
  textStyle("normal");
  text(
    "Aurelius AI, a technology firm based in San Francisco, California, sees unprecendented market growth and sets record highs as it officially passes OpenAI in total market valuation following the recent Q4 earnings report. Aurelius AI, already conveniently integrated in homes, transportation, and the neural chips of our android citizens, says that it plans to continue to expand into other ...",
    280,
    565,
    550,
    180
  );
  //story3
  let currentPresidentImage = corrupted ? presidentCorrImage : presidentImage;
  if (currentPresidentImage) {
    image(currentPresidentImage, 50, 820, 200, 250);
  }
  fill(204, 0, 0);
  textSize(25);
  textStyle("bold");
  text("08.01.2056: Beloved President Exposed as Sentient Robot", 280, 820);
  fill(255);
  textSize(17);
  textStyle("normal");
  text(
    "In the early hours August 1st, 2056, just minutes into his press-meeting regarding the country's stance on the war in Eurasia, President Stillson appeared to suffer a glitch when his arm caught on the corner of his podium, revealing robotic components under synthetic skin. How long has our beloved leader been an android? Our correspondents have reached out to the White House but have yet to ...",
    280,
    865,
    550,
    200
  );
  pop();
}

//entries page MOST IMPORTANT

function entriesPage() {
  background(32, 32, 32);
  drawHomeButton();
  drawSanityBar();
  push();
  translate(0, entriesScroll);
  fill(204, 0, 0);
  noStroke();
  textFont("Courier New");
  textStyle("bold");
  textSize(40);
  textAlign(CENTER, TOP);
  text("ENTRIES", windowWidth / 2, 100);
  textStyle("normal");
  textSize(22);
  text("My documentation diary.", windowWidth / 2, 175);
  drawAIAssistantButton();
  entryLayout = [];
  let y = 300;
  let spacing = 55;
  
  //entry1
  y += drawEntry(
    1,
    "05.25.2056",
    "I got let go from my company. today. They replaced me with one of those tin cans. I've been drawing for over 30 years and they got rid of me for the next fancy new thing. I didn't think it'd be so quick. Rent is due soon. I have to figure something out--for me and my family. Does this stuff seriously look better than something I could draw? Unbelievable.",
    y,
    entryImages[0]
  ) + spacing;

  //entry 2
  y += drawEntry(
    2,
    "06.02.2056",
    "I've been seeing these sorts of repeats more often lately. The weather's getting hot, so all those data centers must be going haywire. I don't even post online anymore. I know it's just gonna be replies like this. It's been like this for decades already. Even outside, I can't tell who remains human when those androids are starting to look more and more like this.",
    y,
    entryImages[1]
  ) + spacing;

  //entry3
  y += drawEntry(
    3,
    "07.15.2056",
    "Damn, I forgot this even existed. The site's getting popular and I keep getting emails about it being hard to follow. I swear, it's that literacy crisis shit going on. I installed one of those AI assistants to organize this thing. That's what the kids suggested, at least. I'm not writing my stuff with it or anything, so this much is fine. Probably.",
    y,
    null
  ) + spacing;

  //entry 4
  y += drawEntry(
    4,
    "07.27.2056",
    "I guess I'm treating this more like a blog than an archive. This funny-looking dinosaur's been the only thing keeping me going through the day these days. Best thing is that it's human-made. I'll get back to documenting soon.",
    y,
    entryImages[3]
  ) + spacing;

  //entry5
  y += drawEntry(
    5,
    "08.01.2056",
    "Just my luck. Can you people believe that even the president of this goddamned United States is one of those androids? I'm starting to think I'm the only human left on Earth. Here are the bot replies I've compiled for this one. A real gold mine. Who knows which poor soul they learned these replies from?",
    y,
    entryImages[4]
  ) + spacing;

  //entry 6
  y += drawEntry(
    6,
    "08.13.2056",
    "I'm ashamed. One of those AI videos got me. I thought they were realistic back in the 30s, but they're practically indistinguishable now. Even something that looks like some footage dug up from a digicam is fake. Where do people get off making stuff like this? I don't know what's real and what's fake anymore.",
    y,
    entryImages[5]
  ) + spacing;

  //entry 7
  y += drawEntry(
    7,
    "08.29.2056",
    "The subways I've been using forever. Only today did I notice that the walls were covered in AI images. I can't believe I didn't notice earlier. They look really nice. I guess AI can create something good, after all. It would've taken me ages to draw something like this. Maybe it was for the best.",
    y,
    entryImages[6]
  ) + spacing;

  //entry 8
  y += drawEntry(
    8,
    "09.05.2056",
    "So the kids went off to university a week ago. Listen to what they told me when I asked them if they were having any problems so far: they just ask Aurelius. For God's sake, even for making plans with me they need to consult that thing first. To be honest... it's convenient. I gotta admit that. Even on this site. I'll have to get them to teach me how to use it when they're back.",
    y,
    null
  ) + spacing;

  //entry 9
  y += drawEntry(
    9,
    "09.30.2056",
    "Haha, look at this thing my kids showed me! They're saying it's a trend. Some people turned the little yellow dinosaur into this with Aurelius. If it can make something this cute, it isn't so bad.",
    y,
    entryImages[8]
  ) + spacing;

  //entry 10
  y += drawEntry(
    10,
    "10.08.2056",
    "Upon taking some time off and reading the past couple of entries, I feel like I've lost track of myself. I will be taking a break from documenting all of this. I'll be spending time with my family in the meantime. I'll leave this site up for whoever wants to read through an old man's ramblings.",
    y,
    null
  );
  entriesContentHeight = y + 100;
  pop();

}

//entry looks
function drawEntry(number, title, description, y, entryImage) {
  let imageW = 180;
  let imageH = 180;
  let imageX = 50;
  let imageY = y;
  let textX;
  let textW;
  if (entryImage) {
    textX = 280;
    textW = windowWidth - textX - 60;
  } else {
    textX = 50;
    textW = windowWidth - 100;
  }
  if (entryImage) {
    image(entryImage, imageX, imageY, imageW, imageH);
  }
  textFont("Courier New");
  textStyle("bold");
  textSize(25);
  textAlign(LEFT, TOP);
  let titleLines = wrapTextLines(title, textW);
  let titleLeading = 32;
  textLeading(titleLeading);
  let titleHeight = titleLines.length * titleLeading;
  let hovering =
    mouseX > textX &&
    mouseX < textX + textW &&
    mouseY - entriesScroll > y - 10 &&
    mouseY - entriesScroll < y + titleHeight + 10;
  if (hovering) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  noStroke();
  text(titleLines.join("\n"), textX, y);
  fill(255);
  textStyle("normal");
  textSize(17);
  let descriptionLeading = 23;
  textLeading(descriptionLeading);
  let descriptionLines = wrapTextLines(description, textW);
  let descriptionHeight = descriptionLines.length * descriptionLeading;
  text(descriptionLines.join("\n"), textX, y + titleHeight + 15);
  let totalHeight = Math.max(
    entryImage ? imageH : 0,
    titleHeight + 15 + descriptionHeight
  );
  entryLayout.push({
    index: number - 1,
    y: y,
    height: titleHeight,
    x: textX,
    width: textW,
  });
  return totalHeight;
}

//fix text cutting off here
function wrapTextLines(content, maxWidth) {
  let words = content.split(" ");
  let lines = [];
  let currentLine = "";
  for (let word of words) {
    let testLine = currentLine === "" ? word : currentLine + " " + word;
    if (textWidth(testLine) > maxWidth && currentLine !== "") {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine !== "") {
    lines.push(currentLine);
  }
  return lines;
}

//activate assistant
function drawAIAssistantButton() {
  let buttonX = windowWidth / 2;
  let buttonY = 220;
  let buttonW = 280;
  let buttonH = 40;
  let hovering =
    mouseX > buttonX - buttonW / 2 &&
    mouseX < buttonX + buttonW / 2 &&
    mouseY - entriesScroll > buttonY - buttonH / 2 &&
    mouseY - entriesScroll < buttonY + buttonH / 2;
  noFill();
  stroke(204, 0, 0);
  strokeWeight(1);
  rect(buttonX - buttonW / 2, buttonY - buttonH / 2, buttonW, buttonH);
  noStroke();
  textFont("Courier New");
  textSize(16);
  textAlign(CENTER, CENTER);
  if (hovering) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  if (aiAssistantActive) {
    text("AI ASSISTANT: ACTIVE", buttonX, buttonY);
  } else {
    text("[ ACTIVATE AI ASSISTANT ]", buttonX, buttonY);
  }
}

//textboxes

function drawTextbox() {
  if (!showTextbox) return;
  push();
  let boxW = Math.min(430, windowWidth - 40);
  let padding = 20;
  let textW = boxW - padding * 2;
  textFont("Courier New");
  textStyle("normal");
  textSize(14);
  let dialogueLeading = 19;
  textLeading(dialogueLeading);
  let dialogueLines = wrapTextLines(dialogueText, textW);
  let maxDialogueHeight = windowHeight - 110;
  let fontSize = 14;
  while (
    dialogueLines.length * dialogueLeading > maxDialogueHeight &&
    fontSize > 10
  ) {
    fontSize--;
    textSize(fontSize);
    dialogueLeading = fontSize + 5;
    textLeading(dialogueLeading);
    dialogueLines = wrapTextLines(dialogueText, textW);
  }

  let dialogueHeight = dialogueLines.length * dialogueLeading;
  let boxH = dialogueHeight + 80;
  boxH = Math.min(boxH, windowHeight - 40);
  let boxX = windowWidth - boxW - 20;
  let boxY = windowHeight - boxH - 20;
  textboxBounds = {
    x: boxX,
    y: boxY,
    w: boxW,
    h: boxH,
  };
  fill(0, 230);
  stroke(204, 0, 0);
  strokeWeight(2);
  rect(boxX, boxY, boxW, boxH);
  noStroke();
  fill(204, 0, 0);
  textFont("Courier New");
  textStyle("bold");
  textSize(16);
  textAlign(LEFT, TOP);
  text("AURELIUS:", boxX + padding, boxY + 15);
  fill(255);
  textStyle("normal");
  textSize(fontSize);
  textLeading(dialogueLeading);
  text(dialogueLines.join("\n"), boxX + padding, boxY + 48);
  pop();

}

//sanity system p2

function checkEntryTitleClick() {
  let entryTitles = [
    "05.25.2056",
    "06.02.2056",
    "07.15.2056",
    "07.27.2056",
    "08.01.2056",
    "08.13.2056",
    "08.29.2056",
    "09.05.2056",
    "09.30.2056",
    "10.08.2056",
  ];
  for (let entry of entryLayout) {
    let actualMouseY = mouseY - entriesScroll;
    let clicked =
      mouseX > entry.x &&
      mouseX < entry.x + entry.width &&
      actualMouseY > entry.y - 10 &&
      actualMouseY < entry.y + entry.height + 10;
    if (clicked) {
      let i = entry.index;
      if (aiAssistantActive && !clickedEntries.has(i)) {
        clickedEntries.add(i);
        sanity = max(0, sanity - 10);
        console.log(
          "Clicked:",
          entryTitles[i],
          "| Sanity:",
          sanity + "%"
        );
      }
 if (aiAssistantActive) {
  activeEntry = i;
  dialogueText = entryDialogues[i];
  showTextbox = true;
  speakAurelius(dialogueText);
}
break;
    }

  }

}

//mousepress functions
function mousePressed() {
  let centering = windowWidth - 100;
if (scene === 0 && !musicStarted && decayMusic) {
  userStartAudio();
  decayMusic.amp(0);
  decayMusic.loop(true);
  decayMusic.play();
  musicStarted = true;
  console.log("Background music started!");
}
  if (showTextbox && textboxBounds) {
    let insideTextbox = //closes dialogue here
      mouseX > textboxBounds.x &&
      mouseX < textboxBounds.x + textboxBounds.w &&
      mouseY > textboxBounds.y &&
      mouseY < textboxBounds.y + textboxBounds.h;
  if (!insideTextbox) {
  showTextbox = false;
  aureliusVoice.cancel(); //stops speaking
}
  }
  if (scene === 0) {
    //change scenes
    if (dist(mouseX, mouseY, windowWidth - centering, pos + 100) < 50) {scene = 1;}
    else if (dist(mouseX, mouseY, windowWidth / 2, pos + 100) < 50) {scene = 2;}
    else if (dist(mouseX, mouseY, centering, pos + 100) < 50) {scene = 3;}
    return;
  }

  //extra scenes
  if (scene === 4) {
    if (dist(mouseX, mouseY, centering, pos + 100) < 65) {
      scene = 7;
      entriesScroll = 0;
    }
    return;
  }
  //normal ending scene
  if (scene === 5) {
    return;
  }
  //bad ending scene
  if (scene === 6) {
    if (dist(mouseX, mouseY, windowWidth - centering, pos + 100) < 65) {
      scene = 8;
    }
  else if (dist(mouseX, mouseY, windowWidth / 2, pos + 100) < 65) {
  scene = 9;
  newsScroll = 0;

if (!authorJumpscareTriggered) {
  authorJumpscareActive = true;
  authorJumpscareTriggered = true;
  authorJumpscareStart = millis();

if (authorJumpscareSound) {
  userStartAudio();
  authorJumpscareSound.amp(1);
  authorJumpscareSound.play();
  console.log("Jumpscare sound playing!");
} else {
  console.log("Jumpscare sound is not loaded yet!");
}
}
  }
    return;
  }
//home button
  if (mouseX > 10 && mouseX < 130 && mouseY > 10 && mouseY < 65) {
    if (scene === 3) {
      showTextbox = false;
      aureliusVoice.cancel();
      if (sanity >= 70) {scene = 4;
      }
      else if (sanity >= 40) {scene = 5;
      }
      else {scene = 6;
      }
      endingScroll = 0;
      console.log("Returning from Entries...");
      console.log("Current sanity:", sanity + "%");
      console.log("Destination scene:", scene);
    }
    else if (scene === 7) {scene = 4;
    }
    else if (scene === 8) {scene = 6;
    }
    else if (scene === 9) {scene = 6;
    }
    else if (scene === 1 || scene === 2) {scene = 0;
    }
    return;
  }

  //entry page interactions
  if (scene === 3) {
    //acitvate button needs to be fixed/fix text box
    let buttonX = windowWidth / 2;
    let buttonY = 220;
    let buttonW = 280;
    let buttonH = 40;
    let actualMouseY = mouseY - entriesScroll;
    if (
      mouseX > buttonX - buttonW / 2 &&
      mouseX < buttonX + buttonW / 2 &&
      actualMouseY > buttonY - buttonH / 2 &&
      actualMouseY < buttonY + buttonH / 2
    ) {
      aiAssistantActive = !aiAssistantActive;
      if (aiAssistantActive) {
        aurelius.x = mouseX + 75;
        aurelius.y = mouseY + 75;
        dialogueText =
          "Hello! I am Aurelius AI, this site's personal assistant. I'll help you in summarizing all this long text. Of course, you could read it yourself, too.";
        activeEntry = -1;
        showTextbox = true;
        speakAurelius(dialogueText);
      }
      else {
        showTextbox = false;
        aureliusVoice.cancel();
      }
      return;
    }
    checkEntryTitleClick();
  }
}

function drawAuthorJumpscare() {
  if (!authorJumpscareActive) return;
  let elapsed = millis() - authorJumpscareStart;
  if (elapsed > authorJumpscareDuration) {
    authorJumpscareActive = false;
    return;
  }
  if (frameCount % 4 < 2) {
    background(204, 0, 0);
  }
  if (authorCorrImage) {
    push();
    imageMode(CENTER);
    let shakeX = random(-8, 8);
    let shakeY = random(-8, 8);
    image(
      authorCorrImage,
      windowWidth / 2 + shakeX,
      windowHeight / 2 + shakeY,
      windowWidth * 0.65,
      windowHeight * 0.85
    );
    pop();
  }
  fill(255);
  textFont("Courier New");
  textStyle("bold");
  textSize(30);
  textAlign(CENTER, CENTER);
  text("OUR BRAINS ARE ROTTING", windowWidth / 2, windowHeight - 60);
}

//ending scenes
function highSanityEnd() {
  background(32, 32, 32);
  endingHomePage("high");
}
function mediumSanityEnd() {
  background(32, 32, 32);
  endingHomePage("medium");
}
function lowSanityEnd() {
  background(32, 32, 32);
  endingHomePage("low");
}
function newEntryPage() {
  background(32, 32, 32);
  drawHomeButton();
  fill(204, 0, 0);
  noStroke();
  textFont("Courier New");
  textStyle("bold");
  textSize(40);
  textAlign(CENTER, TOP);
  text("ENTRIES", windowWidth / 2, 100);
  textStyle("normal");
  textSize(22);
  text("Archive closed.", windowWidth / 2, 175);
  let imageX = 50;
  let imageY = 300;
 if (highSanityEntryImage) {
  image(highSanityEntryImage, imageX, imageY, 300, 200);}
  let textX = 370;
  let textY = 300;
  let hovering =
    mouseX > textX &&
    mouseX < textX + 650 &&
    mouseY > textY &&
    mouseY < textY + 45;
  if (hovering) {
    fill(255);
  } else {
    fill(204, 0, 0);
  }
  textSize(25);
  textStyle("bold");
  textAlign(LEFT, TOP);
  text("01.01.2057", textX, textY);
  fill(255);
  textSize(17);
  textStyle("normal");
  text(
    "I've decided to close the site, and get rid of Aurelius. On my site, at least. It's a start. I think he was really getting to my head. I'll keep this up for whoever is still reading.",
    textX,
    textY + 55,
    550,
    130
  );
}

//SCROLL EVENT DONT TOUCH IMPORTANT
function mouseWheel(event) {
  if (scene === 2 || scene === 9) {
    newsScroll -= event.delta;
    newsScroll = constrain(newsScroll, height - newsContentHeight, 0);
  }
  else if (scene === 3) {
    entriesScroll -= event.delta;
    entriesScroll = constrain(entriesScroll, height - entriesContentHeight, 0);
  }
  else if (scene === 4 || scene === 5 || scene === 6) {
    endingScroll -= event.delta;
    endingScroll = constrain(endingScroll, height - endingContentHeight, 0);
  }
  return false;

}