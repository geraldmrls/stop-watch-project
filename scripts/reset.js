import { timerState } from "./stopwatch.js";
import {hoursSpan, secondsSpan, minutesSpan, playbutton, playEmoji} from "./stopwatch.js";
import timeFormat from "./time-format.js";
import { intervalID } from "./play.js";

export default function reset(){
  playbutton.classList.remove("is-clicked");
  playbutton.innerHTML = playEmoji;
  clearInterval(intervalID);

  timerState.hours = 0;
  timerState.minutes = 0;
  timerState.seconds = 0;

  hoursSpan.textContent = timeFormat(timerState.hours);
  minutesSpan.textContent = timeFormat(timerState.minutes);
  secondsSpan.textContent = timeFormat(timerState.seconds);
}