let startTime=0,elapsed=0,timerInterval;

function format(ms){
let milliseconds=ms%1000;
let seconds=Math.floor(ms/1000)%60;
let minutes=Math.floor(ms/60000)%60;
let hours=Math.floor(ms/3600000);
return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(milliseconds).padStart(3,'0')}`;
}

function update(){
document.getElementById('display').textContent=format(Date.now()-startTime+elapsed);
}

function startTimer(){
if(timerInterval) return;
startTime=Date.now();
timerInterval=setInterval(update,10);
}

function pauseTimer(){
if(!timerInterval) return;
clearInterval(timerInterval);
timerInterval=null;
elapsed += Date.now()-startTime;
}

function resetTimer(){
clearInterval(timerInterval);
timerInterval=null;
startTime=0;
elapsed=0;
document.getElementById('display').textContent='00:00:00.000';
document.getElementById('laps').innerHTML='';
}

function lapTime(){
const li=document.createElement('li');
li.textContent=document.getElementById('display').textContent;
document.getElementById('laps').appendChild(li);
}
