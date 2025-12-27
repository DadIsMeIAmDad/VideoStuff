// ==UserScript==
// @name         LookMovies Fullscreen
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  Adds FullScreen Button that Doesn't Close on Auto Next Episode,\ Blocks unneeded JS (Allows Debugger and removes some capta code,\ Hide "Continue Episode" Popup
// @author       DadNBean
// @match      *.lookmovie2.to/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=lookmovie2.to
// @grant        none
// @run-at document-idle
// ==/UserScript==

setInterval(() => {
  window._preInitAdsTimestamp = Date.now();
  e.classList.add("tw-hidden");
  return l()
}, 100); // Check every 100ms