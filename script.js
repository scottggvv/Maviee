
/* =====================================
   MAVIE'S CONFESSION WEBSITE
   Made with love by Scott ♡
===================================== */


/* SCREEN NAVIGATION */

function showScreen(screenId) {

    const screens = document.querySelectorAll('.screen');

    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add('active');
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}


/* ENVELOPE ANIMATION */

let envelopeOpened = false;

function openEnvelope() {

    if (envelopeOpened) return;

    envelopeOpened = true;

    const envelope = document.getElementById('envelope-animation');

    envelope.classList.add('open');

    document.getElementById('envelope-hint').textContent =
        "A little message, written especially for you, Mavie. ♡";

    setTimeout(() => {

        document.getElementById('read-letter-button')
            .classList.remove('hidden');

    }, 1100);

}


/* YES RESPONSE */

function sayYes() {

    showScreen('success');

    // Create a special heart celebration

    for (let i = 0; i < 45; i++) {

        setTimeout(() => {
            createHeart(true);
        }, i * 100);

    }

}


/* MAYBE RESPONSE */

function sayMaybe() {

    showScreen('maybe');

}


/* NO RESPONSE */

function sayNo() {

    showScreen('rejection');

}


/* FLOATING HEARTS */

function createHeart(celebration = false) {

    const heart = document.createElement('span');

    heart.classList.add('floating-heart');

    const symbols = ['♡', '♥', '❤', '✧', '୨୧'];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize =
        (15 + Math.random() * 25) + 'px';

    heart.style.animationDuration =
        (4 + Math.random() * 5) + 's';

    if (celebration) {
        heart.style.fontSize =
            (25 + Math.random() * 35) + 'px';

        heart.style.color = '#d77f94';
        heart.style.opacity = '0.8';
    }

    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9500);

}


/* AUTOMATIC BACKGROUND ANIMATION */

setInterval(() => {

    createHeart();

}, 700);


/* WELCOME MESSAGE */

console.log("A little website made for Mavie, with love from Scott ♡");
