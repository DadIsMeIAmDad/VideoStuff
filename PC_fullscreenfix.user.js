// ==UserScript==
// @name         Video.js Override Fullscreen
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Make #PlayerZone fullscreen instead of Video.js video
// @match        *://*/*
// @grant        none
// ==/UserScript==
setInterval(() => {
const playerZone = document.getElementById('PlayerZone');

document.querySelector('.vjs-fullscreen-control')
  .addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      if (document.fullscreenElement) {
          document.exitFullscreen();
      } else {
          playerZone.requestFullscreen();
      }
  }, true);
    }, 100); // Check every 100ms