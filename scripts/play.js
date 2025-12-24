import { playbutton, hoursSpan, minutesSpan, secondsSpan, pauseEmoji, timerState} from "./stopwatch.js";
import time from "./time.js";
import timeFormat from "./time-format.js";

export let intervalID;

export default function play(){
  playbutton.classList.add("is-clicked")
  playbutton.innerHTML=pauseEmoji;
  intervalID = setInterval(()=>{
    const t = time(timerState);

    hoursSpan.textContent = timeFormat(t.hours);
    minutesSpan.textContent = timeFormat(t.minutes);
    secondsSpan.textContent = timeFormat(t.seconds);

  }, 1000);
}