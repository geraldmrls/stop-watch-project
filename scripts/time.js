export default function time(timerState){

  timerState.seconds++;
  if(timerState.seconds/60===1){
    timerState.seconds = 0;
    timerState.minutes++;
    if(timerState.minutes/60===1){
      timerState.minutes = 0;
      timerState.hours++;
    }
  }
  return {
    hours: timerState.hours,
    minutes: timerState.minutes,
    seconds: timerState.seconds
  }
}