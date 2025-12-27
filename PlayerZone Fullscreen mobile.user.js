// ==UserScript==
// @name         PlayerZone Fullscreen (Video.js Proper Override)

// @namespace    http://tampermonkey.net/
// @version      2025-12-27
// @description  True PlayerZone fullscreen using Video.js control button (Android-safe)

// @match        https://*/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    /* -------------------- CSS -------------------- */

    const style = document.createElement('style');
    style.textContent = `
        html, body {
            margin: 0 !important;
            padding: 0 !important;
        }

        /* PlayerZone fullscreen */

        #PlayerZone:fullscreen,
        #PlayerZone:-webkit-full-screen {
            width: 100vw !important;
            height: 100vh !important;
            height: 100dvh !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
            display: flex;
            flex-direction: column;
            background: black;
        }

        #PlayerZone:fullscreen .video-js,
        #PlayerZone:fullscreen video {
            width: 100% !important;
            height: calc(100% - 95px) !important;
        }

        #PlayerZone:fullscreen .vjs-control-bar {
            position: absolute !important;
            bottom: 90px !important;
            left: 0 !important;
            width: 100% !important;
            z-index: 9999 !important;
            background: rgba(0,0,0,0.6) !important;
        }

        /* Disable native Video.js fullscreen visuals */
        .video-js.vjs-fullscreen {
            width: 100% !important;
            height: 100% !important;

        }
    `;
    document.head.appendChild(style);

    /* -------------------- FULLSCREEN TOGGLE -------------------- */
    function togglePlayerZoneFullscreen() {
        const pz = document.getElementById('PlayerZone');
        if (!pz) return;

        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            pz.requestFullscreen();
        }
    }

    /* -------------------- REPLACE VIDEO.JS BUTTON -------------------- */
    function replaceFullscreenButton() {
        const controlBar = document.querySelector('.vjs-control-bar');
        const oldBtn = document.querySelector('.vjs-fullscreen-control');

        if (!controlBar || !oldBtn || oldBtn.dataset.replaced) return;

        oldBtn.dataset.replaced = 'true';

        /* Clone button to remove Video.js listeners */
        const newBtn = oldBtn.cloneNode(true);
        oldBtn.replaceWith(newBtn);

        /* Our handler */
        newBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            togglePlayerZoneFullscreen();
        });

        console.log('[PZ] Video.js fullscreen fully replaced');
    }

    /* -------------------- SYNC ICON STATE -------------------- */

    document.addEventListener('fullscreenchange', () => {
        const player = document.querySelector('.video-js');
        if (!player) return;

        player.classList.toggle(
            'vjs-fullscreen',
            !!document.fullscreenElement
        );
    });

    /* -------------------- WATCH FOR DYNAMIC PLAYER -------------------- */
    new MutationObserver(replaceFullscreenButton)

        .observe(document.documentElement, { childList: true, subtree: true });

    replaceFullscreenButton();
})();