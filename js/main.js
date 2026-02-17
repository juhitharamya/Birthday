document.addEventListener("DOMContentLoaded", function () {

    const surpriseBtn = document.getElementById("surpriseBtn");
    const intro = document.getElementById("intro");

    const imageSection = document.getElementById("imageSection");
    const cakeSection = document.getElementById("cakeSection");
    const messageSection = document.getElementById("messageSection");

    const cakeImage = document.getElementById("cakeImage");
    const music = document.getElementById("bgMusic");

    // Click Surprise Button
    surpriseBtn.addEventListener("click", function () {

        intro.classList.add("hidden");
        imageSection.classList.remove("hidden");

        music.play();

        // After 2 seconds show cake
        setTimeout(function () {
            imageSection.classList.add("hidden");
            cakeSection.classList.remove("hidden");
        }, 2000);

    });

    cakeImage.addEventListener("click", function () {

    cakeSection.classList.add("hidden");
    messageSection.classList.remove("hidden");

});



});
