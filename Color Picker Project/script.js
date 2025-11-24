 const body = document.querySelector("body");

const allButtons = document.querySelectorAll("button");
// console.log(allButtons);

const firstButton = document.querySelector(".button1");
// console.log(firstButton)

function yourColor(button){
    
}

for(let button of allButtons){
    const styles = window.getComputedStyle(button);
    const bgColor = styles.backgroundColor;

    button.addEventListener('click', ()=>{
        body.style.backgroundColor = bgColor;
    });
}
