let backgroundC = document.querySelector("#background-color");
let color1 = document.querySelector("#color1");
let color2 = document.querySelector("#color2");
let changeContent = document.querySelector(".change-content");
let sample = document.querySelector(".sample");

//* Default direction
let defaultDirection = "to right";

//* add event listeners
backgroundC.addEventListener("input", () => {
  document.querySelector(".sample-div").style.backgroundColor =
    backgroundC.value;
});

//* Generating Colors
let inputs = document.querySelectorAll("input");
color1.addEventListener("input", () => {
  sample.style.backgroundImage = `linear-gradient(${defaultDirection}, ${color1.value}, ${color2.value})`;
  changeContent.innerHTML = `background-image: linear-gradient(${defaultDirection}, ${color1.value} , ${color2.value}); <br/>
    background-clip: text;`;
});
color2.addEventListener("input", () => {
  sample.style.backgroundImage = `linear-gradient(${defaultDirection}, ${color1.value}, ${color2.value})`;
  changeContent.innerHTML = `background-image: linear-gradient(${defaultDirection}, ${color1.value} , ${color2.value}); <br/>
    background-clip: text;`;
});

//* Copy to clipboard function
const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    alert("Code is Copied on Clipboard");
  } catch (error) {
    alert("Clipboard Api is not working");
  }
};

changeContent.addEventListener("click", () => {
  copyToClipboard(changeContent.textContent);
});

//* Direction handle

let directionIconDiv = document.querySelector(".directions");
directionIconDiv.addEventListener("click", (e) => {
  if (e.target.hasAttribute("title")) {
    defaultDirection = e.target.getAttribute("title");
    sample.style.backgroundImage = `linear-gradient(${defaultDirection}, ${color1.value}, ${color2.value})`;
    changeContent.innerHTML = `background-image: linear-gradient(${defaultDirection}, ${color1.value} , ${color2.value}); <br/>
    background-clip: text;`;
  }
});
