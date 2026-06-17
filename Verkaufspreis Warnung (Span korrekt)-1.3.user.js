// ==UserScript==
// @name         Verkaufspreis Warnung (Span korrekt)
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  Markiert Verkaufspreis rot wenn 0,00 im Span steht
// @author       You
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // ==================================
    // KONFIGURATION
    // ==================================
    const FIELD_SELECTOR = 'span[id*="UnitSellingPrice"]'; // robust für alle Zeilen
    const WARN_VALUE = '0,00';

    // ==================================
    // NEU: Verkaufspreis prüfen (SPAN)
    // ==================================
    function checkSellingPrice() {
        const priceFields = document.querySelectorAll(FIELD_SELECTOR);

        priceFields.forEach(field => {
            const value = (field.innerText || '').trim();

            if (value === WARN_VALUE) {
                field.style.backgroundColor = '#ff4d4d';
                field.style.color = '#ffffff';
                field.style.fontWeight = 'bold';
                field.style.padding = '2px 4px'; // bessere Sichtbarkeit
            } else {
                field.style.backgroundColor = '';
                field.style.color = '';
                field.style.fontWeight = '';
                field.style.padding = '';
            }
        });
    }

    // ==================================
    // NEU: Observer (wichtig für Oracle!)
    // ==================================
    function observeChanges() {
        const observer = new MutationObserver(() => {
            checkSellingPrice();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    // ==================================
    // BESTEHEND: Shortcut
    // ==================================
    document.addEventListener('keydown', function (e) {
        // STRG + SHIFT + W
        if (e.ctrlKey && e.shiftKey && e.key === 'W') {
            checkSellingPrice();
        }
    });

    // ==================================
    // INIT
    // ==================================
    window.addEventListener('load', function () {
        setTimeout(() => {
            observeChanges();
            checkSellingPrice();
        }, 1000);
    });

})();