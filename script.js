/* ========================================= */
/* BASIC SCREEN SYSTEM */
/* ========================================= */

const screens = document.querySelectorAll(".screen");

function showScreen(id) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo(0, 0);
}


/* ========================================= */
/* CONFETTI */
/* ========================================= */

function birthdayConfetti() {

    confetti({
        particleCount: 250,
        spread: 160,
        startVelocity: 45,
        origin: {
            y: 0.5
        }
    });

    setTimeout(() => {

        confetti({
            particleCount: 150,
            spread: 100,
            origin: {
                x: 0,
                y: 0.7
            }
        });

        confetti({
            particleCount: 150,
            spread: 100,
            origin: {
                x: 1,
                y: 0.7
            }
        });

    }, 500);
}


/* ========================================= */
/* SECRET CODE */
/* ========================================= */

const correctCode = "1227";

let enteredCode = "";

const codeDisplay = document.getElementById("codeDisplay");

const wrongCode = document.getElementById("wrongCode");

const keys = document.querySelectorAll(".key[data-number]");


function updateCodeDisplay() {

    const slots = codeDisplay.querySelectorAll("span");

    slots.forEach((slot, index) => {

        if (enteredCode[index]) {
            slot.textContent = enteredCode[index];
        } else {
            slot.textContent = "_";
        }

    });
}


keys.forEach(key => {

    key.addEventListener("click", () => {

        if (enteredCode.length >= 4) {
            return;
        }

        enteredCode += key.dataset.number;

        updateCodeDisplay();

        if (enteredCode.length === 4) {

            setTimeout(checkCode, 250);

        }

    });

});


document.getElementById("deleteKey").addEventListener("click", () => {

    enteredCode = enteredCode.slice(0, -1);

    updateCodeDisplay();

});


function checkCode() {

    if (enteredCode === correctCode) {

        wrongCode.classList.remove("show");

        birthdayConfetti();

        showScreen("birthdayScreen");

    } else {

        wrongCode.classList.add("show");

        enteredCode = "";

        updateCodeDisplay();

        setTimeout(() => {
            wrongCode.classList.remove("show");
        }, 1500);

    }
}


/* ========================================= */
/* BIRTHDAY START */
/* ========================================= */

document.getElementById("startButton").addEventListener("click", () => {

    showScreen("introScreen");

    startIntro();

});


/* ========================================= */
/* INTRO MESSAGE */
/* ========================================= */

const introMessage =
    "Mr.Big toe : Hello Ace, this is a high quality prepared birthday quest, There are three gifts waiting for you... and each one has a little something special inside. Take your time and open them all. appy biray ace ^^";

const introText = document.getElementById("introText");
const continueButton = document.getElementById("continueButton");
const introCursor = document.querySelector(".dialogue-cursor");

let introIndex = 0;

function startIntro() {

    introText.innerHTML = "";
    introText.appendChild(introCursor);

    continueButton.classList.add("hidden");

    introIndex = 0;

    typeIntro();

}

function typeIntro() {

    if (introIndex < introMessage.length) {

        introCursor.before(introMessage.charAt(introIndex));

        introIndex++;

        setTimeout(typeIntro, 35);

    } else {

        continueButton.classList.remove("hidden");

    }

}


continueButton.addEventListener("click", () => {

    showScreen("giftsScreen");

});


/* ========================================= */
/* GIFTS */
/* ========================================= */

const giftCards = document.querySelectorAll(".gift-card");

let giftsOpened = {
    letter: false,
    photos: false,
    song: false
};


giftCards.forEach(card => {

    card.addEventListener("click", () => {

        const gift = card.dataset.gift;

        giftsOpened[gift] = true;

        card.classList.add("opened");

        openGift(gift);

    });

});


function openGift(gift) {

    if (gift === "letter") {

        showScreen("letterScreen");

        resetLetter();

    }

    if (gift === "photos") {

        showScreen("photosScreen");

    }

    if (gift === "song") {

        showScreen("songScreen");

    }

}


/* ========================================= */
/* RETURN TO GIFTS */
/* ========================================= */

function goBackToGifts() {

    showScreen("giftsScreen");

    checkQuestComplete();

}


/* ========================================= */
/* LETTER */
/* ========================================= */

const envelope = document.getElementById("envelope");

const letterContent = document.getElementById("letterContent");

const openLetterText = document.getElementById("openLetterText");

const letterTyping = document.getElementById("letterTyping");


const letterMessage =
    "I'm too lazy to actually write a birthday message so just imagine a paragraph consisting of 6 sentences expressing how i like annoying you and making your life unnecessarily difficult, I HOPE YOU you receive all the love and the happiness you deserve haaaaaaaaaaaaaaaappy birthdaaaaaaaaay aceeeee >o<";    


let letterIndex = 0;


envelope.addEventListener("click", () => {

    if (letterContent.classList.contains("show")) {
        return;
    }

    envelope.classList.add("open");

    openLetterText.style.display = "none";

    setTimeout(() => {

        letterContent.classList.add("show");

        typeLetter();

    }, 500);

});


function typeLetter() {

    if (letterIndex < letterMessage.length) {

        letterTyping.textContent += letterMessage.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter, 28);

    }

}


function resetLetter() {

    envelope.classList.remove("open");

    letterContent.classList.remove("show");

    openLetterText.style.display = "block";

    letterTyping.textContent = "";

    letterIndex = 0;

}


/* ========================================= */
/* PHOTOS */
/* ========================================= */

/*
   CHANGE THESE TO YOUR ACTUAL PHOTOS.
*/

const memories = [
    {
        image: "media/image1.png",
        caption: " kidnapped Ace "
    },
    {
        image: "media/image2.png",
        caption: " chibie chibie "
    },
    {
        image: "media/image3.png",
        caption: " ?? "
    },
    {
        image: "media/image4.png",
        caption: " your bunny toes 😍 "
    },
    {
        image: "media/image5.png",
        caption: " thats when santa told me he needs his elves so i had to call you "
    },
    {
        image: "media/image6.png",
        caption: " that proves the 3rd picture "
    },
    {
        video: "media/video3.mp4",
        caption: " me spoiling you "
    },
    {
        image: "media/image7.png",
        caption: " well... "
    },
    {
        image: "media/image8.png",
        caption: " oreooo "
    },
    {
        image: "media/image9.png",
        caption: " hehe "
    },

    // 🎥 THE FINAL MEMORY
    {
        video: "media/video.mp4",
        caption: " Happy Birthday ♡"
    },
];


let currentPhoto = 0;

const memoryImage = document.getElementById("memoryImage");
const memoryVideo = document.getElementById("memoryVideo");
const photoCaption = document.getElementById("photoCaption");
const photoCounter = document.getElementById("photoCounter");


function updatePhoto() {

    const memory = memories[currentPhoto];

    // Hide both
    memoryImage.style.display = "none";
    memoryVideo.style.display = "none";

    // Stop the video whenever we change memory
    memoryVideo.pause();
    memoryVideo.currentTime = 0;

    // If it's an IMAGE
    if (memory.image) {

        memoryImage.src = memory.image;
        memoryImage.style.display = "block";

    }

    // If it's a VIDEO
    else if (memory.video) {

        memoryVideo.src = memory.video;
        memoryVideo.style.display = "block";

    }

    // Update caption
    photoCaption.textContent = memory.caption;

    // Update counter
    photoCounter.textContent =
        `${currentPhoto + 1} / ${memories.length}`;
}


document.getElementById("nextPhoto").addEventListener("click", () => {

    currentPhoto++;

    if (currentPhoto >= memories.length) {
        currentPhoto = 0;
    }

    updatePhoto();

});


document.getElementById("prevPhoto").addEventListener("click", () => {

    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = memories.length - 1;
    }

    updatePhoto();

});


/* ========================================= */
/* SWIPE PHOTOS ON TABLET */
/* ========================================= */

let touchStartX = 0;

let touchEndX = 0;


memoryImage.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

});


memoryImage.addEventListener("touchend", event => {

    touchEndX = event.changedTouches[0].screenX;

    handleSwipe();

});


function handleSwipe() {

    const distance = touchEndX - touchStartX;

    if (Math.abs(distance) < 50) {
        return;
    }

    if (distance < 0) {

        currentPhoto++;

        if (currentPhoto >= memories.length) {
            currentPhoto = 0;
        }

    } else {

        currentPhoto--;

        if (currentPhoto < 0) {
            currentPhoto = memories.length - 1;
        }

    }

    updatePhoto();
}


/* ========================================= */
/* MUSIC */
/* ========================================= */

const song = document.getElementById("birthdaySong");

const playSong = document.getElementById("playSong");

const musicDisc = document.querySelector(".music-disc");

const equalizer = document.querySelector(".equalizer");


playSong.addEventListener("click", () => {

    if (song.paused) {

        song.play();

        playSong.textContent = "❚❚ PAUSE";

        musicDisc.classList.add("playing");

        equalizer.classList.add("playing");

    } else {

        song.pause();

        playSong.textContent = "▶ PLAY";

        musicDisc.classList.remove("playing");

        equalizer.classList.remove("playing");

    }

});


song.addEventListener("ended", () => {

    playSong.textContent = "▶ PLAY";

    musicDisc.classList.remove("playing");

    equalizer.classList.remove("playing");

});


/* ========================================= */
/* QUEST COMPLETE */
/* ========================================= */

function checkQuestComplete() {

    if (
        giftsOpened.letter &&
        giftsOpened.photos &&
        giftsOpened.song
    ) {

        setTimeout(() => {

            showFinalScreen();

        }, 700);

    }

}


function showFinalScreen() {

    showScreen("finalScreen");

    birthdayConfetti();

    setTimeout(() => {

        confetti({
            particleCount: 300,
            spread: 180,
            origin: {
                y: 0.5
            }
        });

    }, 1000);

}


/* ========================================= */
/* PLAY AGAIN */
/* ========================================= */

document.getElementById("restartButton").addEventListener("click", () => {

    giftsOpened = {
        letter: false,
        photos: false,
        song: false
    };

    giftCards.forEach(card => {
        card.classList.remove("opened");
    });

    currentPhoto = 0;

    song.pause();

    song.currentTime = 0;

    playSong.textContent = "▶ PLAY";

    musicDisc.classList.remove("playing");

    equalizer.classList.remove("playing");

    enteredCode = "";

    updateCodeDisplay();

    showScreen("passwordScreen");

});