function randomColorGenerator(){
    const red = Math.floor(Math.random() * 256)
    const green = Math.floor(Math.random() * 256)
    const blue = Math.floor(Math.random() * 256)
    const randomGeneratedColor = `(${red},${green},${blue})`
    // console.log(randomGeneratedColor);
    return randomGeneratedColor;
}

const body = document.body;

const colorProperty = document.querySelector(".container .color-property");

const button = document.querySelector(".color-btn");

button.addEventListener('click', function(){
    const randomColor = randomColorGenerator();
    // console.log(randomColor);
    body.style.backgroundColor = "rgba" + randomColor;
    colorProperty.textContent = randomColor;
})
