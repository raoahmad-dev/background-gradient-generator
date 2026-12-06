let btn1 = document.querySelector(".btn-1");
let btn2 = document.querySelector(".btn-2");
let btn3 = document.querySelector(".btn-3");
let changeContent = document.querySelector(".change-content");
let main = document.querySelector(".main");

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

//* dynamic data function
let changeColor = (value1, value2, value3) => {
    changeContent.textContent = `background-image: linear-gradient(${value3}, ${value1}, ${value2});`;

    main.style.backgroundImage = `linear-gradient(${value3}, ${value1}, ${value2})`;
    // name2.style.color = btn1.textContent;
    // name1.style.color = btn2.textContent;
};

const btnDataChange = (variable, colorName) => {
    variable.innerHTML = colorName;
    variable.style.backgroundColor = `${colorName}`;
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

//* Handle Button-1
const btn1handle = () => {
    let color1 = colorGenerate();
    btnDataChange(btn1, color1);
    changeColor(color1, btn2.textContent, DefaultDirection);
};

//* Handle Button-2
const btn2Handle = () => {
    let color2 = colorGenerate();
    btnDataChange(btn2, color2);
    changeColor(btn1.textContent, color2, DefaultDirection);
};

//* Click Event listeners
btn1.addEventListener("click", btn1handle);
btn2.addEventListener("click", btn2Handle);
changeContent.addEventListener("click", () => {
    copyToClipboard(changeContent.textContent);
});

//* handle direction
let mainDirectionDiv = document.querySelector(".color-direction");

mainDirectionDiv.addEventListener("click", (e) => {
    if (e.target.hasAttribute("title")) {
        DefaultDirection = e.target.getAttribute("title");
        changeColor(btn1.textContent, btn2.textContent, DefaultDirection);
    }
});

document.querySelector("#radial-gradient").addEventListener("click", () => {
    changeContent.textContent = `background-image: radial-gradient(circle, ${btn1.textContent}, ${btn2.textContent});`;

    main.style.backgroundImage = `radial-gradient(circle, ${btn1.textContent}, ${btn2.textContent})`;
});