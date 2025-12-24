// imports
import reset from "./reset.js";
import play from "./play.js";
import pause from "./pause.js";

// select buttons
export const playbutton = document.querySelector(".js-play-pause-button");
export const resetButton = document.querySelector(".js-reset-button");

// select emojis svg
export const playEmoji = '<img src = "./svg/play-emoji.svg">';
export const pauseEmoji = '<img src = "./svg/pause-emoji.svg">';

// select dom for seconds, minutes and hours
export const hoursSpan = document.querySelector(".js-hours");
export const minutesSpan = document.querySelector(".js-minutes");
export const secondsSpan = document.querySelector(".js-seconds");

export const timerState = {
  hours: 0,
  minutes: 0,
  seconds: 0
}


playbutton.addEventListener("click", ()=>{
  if(playbutton.classList.contains("is-clicked")){
    pause();
  }else{
   play()
  }
});

resetButton.addEventListener("click", ()=>{
  // reset function from reset.js
  reset();
})