import { playbutton, playEmoji } from "./stopwatch.js";
import { intervalID } from "./play.js";

export default function pause(){
    playbutton.classList.remove("is-clicked");
    playbutton.innerHTML = playEmoji;
    clearInterval(intervalID);
}