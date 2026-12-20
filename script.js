
// WhatsApp number (South African country code included)
const whatsappNumber = "27672969465";

// Screen navigation
const landing = document.getElementById("landing");
const introScreen = document.getElementById("introScreen");
const storyScreen = document.getElementById("storyScreen");
const questionScreen = document.getElementById("questionScreen");

// Buttons
const enterButton = document.getElementById("enterButton");
const nextButton = document.getElementById("nextButton");
const storyNextButton = document.getElementById("storyNextButton");
const yesButton = document.getElementById("yesButton");
const talkButton = document.getElementById("talkButton");

// Welcome screen to introduction
enterButton.addEventListener("click", function () {
    landing.style.display = "none";
    introScreen.style.display = "block";
});

// Introduction to story
nextButton.addEventListener("click", function () {
    introScreen.style.display = "none";
    storyScreen.style.display = "block";
});

// Story to final question
storyNextButton.addEventListener("click", function () {
    storyScreen.style.display = "none";
    questionScreen.style.display = "block";
});

// Open WhatsApp with a prepared message
function sendWhatsAppMessage(message) {
    const whatsappLink =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappLink, "_blank");
}

// YES response
yesButton.addEventListener("click", function () {
    sendWhatsAppMessage(
        "Hey! ❤️ I went through your Blackhat website, and my answer is YES! Let's make it official. ♡"
    );
});

// Let's talk response
talkButton.addEventListener("click", function () {
    sendWhatsAppMessage(
        "Hey! ❤️ I went through your Blackhat website. I'd like us to talk about it. ♡"
    );
});
