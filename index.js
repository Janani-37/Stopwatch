const result=document.getElementById("result");
let timer=null;
let startTime=0;
let elapsedTime =0;
let isRunning=false;

function start(){
    if(!isRunning){
        startTime=Date.now()- elapsedTime;
        timer=setInterval(update,10);
        isRunning=true;
    }
    
}
function stop(){

    if(isRunning){
        clearInterval(timer);
        elapsedTime=Date.now() - startTime;
        isRunning=false
        ;
    }
}
function pasue(){
    
    clearInterval(timer);

    startTime=0;
    elapsedTime =0;
    isRunning=false;
    result.textContent="00:00:00:00";

}
function update(){
    const currTime=Date.now();
    elapsedTime=currTime-startTime;

    let hours = Math.floor(elapsedTime/(1000 * 60 * 60));
    let min=Math.floor(elapsedTime/ (1000 * 60)% 60);
    let sec=Math.floor(elapsedTime/1000 % 60);
    let milisec = Math.floor(elapsedTime % 1000 /10);

    hours=String(hours).padStart(2,"0");
    min=String(min).padStart(2,"0");
    sec=String(sec).padStart(2,"0");
    milisec=String(milisec).padStart(2,"0");

    result.textContent=`${hours}:${min}:${sec}:${milisec}`;
}
