function showTime() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Format to always show 2 digits (e.g. 07:05:09)
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds}`;

    document.getElementById("clock").innerText = timeString;
}

setInterval(showTime,1000);

// function showTime(){
//     const now = new Date();
    
//     let date = now.toLocaleDateString();
    
//     let time = now.toLocaleTimeString();
  

//     let final = `${date}, ${time}`

//     document.getElementById("timer").innerText = final;
// }
// setInterval(showTime,1000);
