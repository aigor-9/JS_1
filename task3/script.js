const trafficLightEL1 =
document.querySelector('#trafficLight1');

const trafficLightEL2 =
document.querySelector('#trafficLight2');

const trafficLightEL3 =
document.querySelector('#trafficLight3');

function makeGreen1() {
     trafficLightEL1.style.background = ('green');
     trafficLightEL2.style.background = null;
     trafficLightEL3.style.background = null;
     trafficLightEL1.removeEventListener('click', makeGreen1);
     trafficLightEL1.addEventListener('click', makeYellow1);
}

function makeYellow1() {
      trafficLightEL2.style.background = ('yellow')
      trafficLightEL1.style.background = null
      trafficLightEL3.style.background = null
      trafficLightEL1.removeEventListener('click', makeYellow1);
      trafficLightEL1.addEventListener('click', makeRed1);
}

function makeRed1() {
      trafficLightEL3.style.background = ('red');
      trafficLightEL1.style.background = null;
      trafficLightEL2.style.background = null;
      trafficLightEL1.removeEventListener('click', makeRed1);
      trafficLightEL1.addEventListener('click', makeGreen1);
}

trafficLightEL1.addEventListener('click', makeGreen1)


function makeGreen2() {
     trafficLightEL1.style.background = ('green');
     trafficLightEL2.style.background = null;
     trafficLightEL3.style.background = null;
     trafficLightEL2.removeEventListener('click', makeGreen2);
     trafficLightEL2.addEventListener('click', makeYellow2);
}

function makeYellow2() {
      trafficLightEL2.style.background = ('yellow')
      trafficLightEL1.style.background = null
      trafficLightEL3.style.background = null
      trafficLightEL2.removeEventListener('click', makeYellow2);
      trafficLightEL2.addEventListener('click', makeRed2);
}

function makeRed2() {
      trafficLightEL3.style.background = ('red');
      trafficLightEL1.style.background = null;
      trafficLightEL2.style.background = null;
      trafficLightEL2.removeEventListener('click', makeRed2);
      trafficLightEL2.addEventListener('click', makeGreen2);
}

trafficLightEL2.addEventListener('click', makeGreen2)


function makeGreen3() {
     trafficLightEL1.style.background = ('green');
     trafficLightEL2.style.background = null;
     trafficLightEL3.style.background = null;
     trafficLightEL3.removeEventListener('click', makeGreen3);
     trafficLightEL3.addEventListener('click', makeYellow3);
}

function makeYellow3() {
      trafficLightEL2.style.background = ('yellow')
      trafficLightEL1.style.background = null
      trafficLightEL3.style.background = null
      trafficLightEL3.removeEventListener('click', makeYellow3);
      trafficLightEL3.addEventListener('click', makeRed3);
}

function makeRed3() {
      trafficLightEL3.style.background = ('red');
      trafficLightEL1.style.background = null;
      trafficLightEL2.style.background = null;
      trafficLightEL3.removeEventListener('click', makeRed3);
      trafficLightEL3.addEventListener('click', makeGreen3);
}

trafficLightEL3.addEventListener('click', makeGreen3)