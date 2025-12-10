import './style.css'

function randomColor(){
  const hex = '0123456789ABCDEF';
  let color = '#';

  for(let i = 0; i < 6; i++){
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color
};

let interval;
const startChangingBgColor = function(){
  if(!interval){
    interval = setInterval(changeColor, 1000);
  }

  function changeColor() {
      document.body.style.backgroundColor = randomColor();
  }
};

const stopChangingBgColor = function(){
  clearInterval(interval);
  interval = null;
};

document.querySelector('#start').addEventListener('click',startChangingBgColor);

document.querySelector('#stop').addEventListener('click', stopChangingBgColor);

