const randomMessage = () => {
  let randomNumber1 = Math.floor(Math.random() * 5);
  let piece1 = "";

  switch (randomNumber1) {
    case 0:
      piece1 = "Every day is a new chance";
      break;
    case 1:
      piece1 = "Success begins with a single step";
      break;
    case 2:
      piece1 = "Your journey starts now";
      break;
    case 3:
      piece1 = "Greatness is built in silence";
      break;
    case 4:
      piece1 = "The future belongs to those";
      break;
  }

  let randomNumber2 = Math.floor(Math.random() * 5);
  let piece2 = "";

  switch (randomNumber2) {
    case 0:
      piece2 = " who dare to dream boldly ";
      break;
    case 1:
      piece2 = " who persist through the storm ";
      break;
    case 2:
      piece2 = " who rise after every fall ";
      break;
    case 3:
      piece2 = " who believe in their power ";
      break;
    case 4:
      piece2 = " who choose courage over comfort ";
      break;
  }

  let randomNumber3 = Math.floor(Math.random() * 5);
  let piece3 = "";

  switch (randomNumber3) {
    case 0:
      piece3 = "and never stop moving forward.";
      break;
    case 1:
      piece3 = "and rewrite their own story.";
      break;
    case 2:
      piece3 = "and light the way for others.";
      break;
    case 3:
      piece3 = "and turn vision into reality.";
      break;
    case 4:
      piece3 = "and make the impossible possible.";
      break;
  }

  let randomSentence = piece1 + piece2 + piece3;
  console.log(randomSentence);
};

randomMessage();
