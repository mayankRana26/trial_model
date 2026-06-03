const counter = document.getElementById("totalPassengers");

let start = 0;
let end = 450;

let interval = setInterval(() => {
  start += 5;

  counter.innerText = start;

  if(start >= end){
    counter.innerText = end;
    clearInterval(interval);
  }

},10);