let btn1 = document.querySelector(".btn-1");
let btn2 = document.querySelector(".btn-2");
let btn3 = document.querySelector(".btn-3");
let btn4 = document.querySelector(".btn-4");
let main2 = document.querySelector(".main-2");
let changeContent = document.querySelector(".change-content");

//* Default direction value
let DefaultDirection = "to right top";

//* Hex Color Code Generator
const colorGenerate = () => {
    let hexValue = "012b34a5067a809a1b3cd3e2f1";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += hexValue[Math.floor(Math.random() * 26)];
    }
    return color;
};

//* Dynamic data changing
const changeColor = (value1, value2, value3, value4 , direction) => {
    changeContent.textContent = `background-image: linear-gradient(${direction}, ${value1}, ${value2}, ${value3}, ${value4});`;

    main2.style.backgroundImage = `linear-gradient(${direction}, ${value1} , ${value2} , ${value3} , ${value4})`;
};

//* Copy To Clipboard Function
const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        alert("CSS code copied to clipboard!");
    } catch (error) {
        alert(`Failed to copy. Please copy manually: ${error}`);
    }
};

//* handle 1 btn
const handle1btn = () => {
    let color1 = colorGenerate();
    btn1.textContent = color1;
    btn1.style.backgroundColor = color1;

    let color3 = colorGenerate();
    btn3.textContent = color3;
    btn3.style.backgroundColor = color3;

    changeColor(color1, btn4.textContent, color3, btn2.textContent , DefaultDirection);
};

//* handle 2 btn
const handle2btn = () => {
    let color2 = colorGenerate();
    btn4.textContent = color2;
    btn4.style.backgroundColor = color2;

    let color4 = colorGenerate();
    btn2.textContent = color4;
    btn2.style.backgroundColor = color4;

    changeColor(btn1.textContent, color2, btn3.textContent, color4 , DefaultDirection);
};

//* Adding events
btn1.addEventListener("click", handle1btn);
btn2.addEventListener("click", handle2btn);
changeContent.addEventListener("click", () => {
    copyToClipboard(changeContent.textContent);
});

//* handle direction
let mainDirectionDiv = document.querySelector(".color-direction");

mainDirectionDiv.addEventListener("click", (e) => {
    if (e.target.hasAttribute("title")) {
        DefaultDirection = e.target.getAttribute("title");
        changeColor(btn1.textContent, btn4.textContent , btn3.textContent , btn2.textContent , DefaultDirection);
    }
});

document.querySelector("#radial-gradient").addEventListener("click", () => {
    changeContent.textContent = `background-image: radial-gradient(circle, ${btn1.textContent}, ${btn4.textContent} , ${btn3.textContent} , ${btn2.textContent});`;

    main2.style.backgroundImage = `radial-gradient(circle, ${btn1.textContent}, ${btn4.textContent} , ${btn3.textContent} , ${btn2.textContent})`;
});