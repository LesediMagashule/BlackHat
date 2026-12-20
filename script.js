
// GET ALL THE BUTTONS

const enterButton = document.getElementById("enterButton");
const nextButton = document.getElementById("nextButton");
const storyNextButton = document.getElementById("storyNextButton");

const yesButton = document.getElementById("yesButton");
const talkButton = document.getElementById("talkButton");


// GET ALL THE SCREENS

const landing = document.getElementById("landing");
const navbar = document.getElementById("navbar");

const introScreen = document.getElementById("introScreen");
const storyScreen = document.getElementById("storyScreen");
const questionScreen = document.getElementById("questionScreen");

const responseMessage = document.getElementById("responseMessage");


// SCREEN 1 TO SCREEN 2

enterButton.addEventListener("click", function () {

    landing.style.display = "none";
    navbar.style.display = "none";

    introScreen.classList.add("show");

    window.scrollTo(0, 0);

});


// SCREEN 2 TO SCREEN 3

nextButton.addEventListener("click", function () {

    introScreen.classList.remove("show");
    introScreen.style.display = "none";

    storyScreen.classList.add("show");

    window.scrollTo(0, 0);

});


// SCREEN 3 TO SCREEN 4

storyNextButton.addEventListener("click", function () {

    storyScreen.classList.remove("show");
    storyScreen.style.display = "none";

    questionScreen.classList.add("show");

    window.scrollTo(0, 0);

});


// HIS YES RESPONSE

yesButton.addEventListener("click", function () {

    responseMessage.textContent =
        "Then it's official! Here's to us. ♡";

    yesButton.textContent = "MY FAVOURITE YES ♡";

    yesButton.disabled = true;

});


// HIS TALK RESPONSE

talkButton.addEventListener("click", function () {

    responseMessage.textContent =
        "Of course. Let's talk about it. ❤️";

});
