let btn1 = document.querySelector(".btn-1");
let btn2 = document.querySelector(".btn-2");
let btn5 = document.querySelector(".btn-5");
let main3 = document.querySelector(".main-3");
let changeContent = document.querySelector(".change-content");
let DefaultDirection = "to right top";
//* add dynamic functions or code

let colorChange = (value1, value2, value3, DirectionValue) => {
    changeContent.textContent = `background-image: linear-gradient(${DirectionValue}, ${value1}, ${value2}, ${value3});`;

    main3.style.backgroundImage = `linear-gradient(${DirectionValue}, ${value1}, ${value2}, ${value3})`;
};

let btnChange = (variableName, colorValue) => {
    variableName.textContent = colorValue;
    variableName.style.backgroundColor = colorValue;
};

//* hex code generator
let colorGenerator = () => {
    let hexValue = "012b34a5067a809a1b3cd3e2f1";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += hexValue[Math.floor(Math.random() * 26)];
    }
    return color;
};

//* btn 1 handle
const handleFirstBtn = () => {
    let color1 = colorGenerator();
    btnChange(btn1, color1);
    colorChange(color1, btn5.textContent, btn2.textContent, DefaultDirection);
};

//* handle btn 3
const handleSecBtn = () => {
    let color3 = colorGenerator();
    btnChange(btn2, color3);
    colorChange(btn1.textContent, btn5.textContent, color3, DefaultDirection);
};
//* handle btn 2 means 5
let handleFifthBtn = () => {
    let color2 = colorGenerator();
    btnChange(btn5, color2);
    colorChange(btn1.textContent, color2, btn2.textContent, DefaultDirection);
};

//* add event listeners
btn1.addEventListener("click", handleFirstBtn);
btn2.addEventListener("click", handleSecBtn);
btn5.addEventListener("click", handleFifthBtn);


//* Direction handle 
let mainDirectionDiv = document.querySelector(".color-direction");

mainDirectionDiv.addEventListener("click", (e) => {
    if (e.target.hasAttribute("title")) {
        DefaultDirection = e.target.getAttribute("title");
        colorChange(btn1.textContent, btn5.textContent, btn2.textContent, DefaultDirection);
    }
});

document.querySelector("#radial-gradient").addEventListener("click", () => {
    changeContent.textContent = `background-image: radial-gradient(circle, ${btn1.textContent}, ${btn5.textContent} , ${btn2.textContent});`;

    main3.style.backgroundImage = `radial-gradient(circle, ${btn1.textContent}, ${btn5.textContent}, ${btn2.textContent})`;
});

//* Adding Clipboard function

const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        alert("Code is Copied to Clipboard");
    } catch (error) {
        alert("Code is not copied due to API error");
    }
}

changeContent.addEventListener("click" , () => {
    copyToClipboard(changeContent.textContent);
})