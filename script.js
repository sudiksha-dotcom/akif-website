/* =================================
   YES BUTTON
   ================================= */

function answerYes() {

    // Change the question
    document.getElementById("question").innerHTML =
        "hehe, I knew it 💗";

    // Create heart explosion
    createHearts();

    // Show the success popup after a tiny delay
    setTimeout(function () {

        document.getElementById("successMessage").style.display = "flex";

    }, 600);
}


/* =================================
   HEART EXPLOSION
   ================================= */

function createHearts() {

    const hearts = ["♡", "♥", "✦", "✧", "💗"];

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("div");

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.top =
            Math.random() * 100 + "vh";

        heart.style.fontSize =
            Math.random() * 15 + 12 + "px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "999";

        heart.style.transition =
            "all 1.5s ease";

        document.body.appendChild(heart);

        setTimeout(function () {

            heart.style.transform =
                `translateY(-${Math.random() * 150 + 50}px) rotate(${Math.random() * 360}deg)`;

            heart.style.opacity = "0";

        }, 50);

        setTimeout(function () {

            heart.remove();

        }, 1600);
    }
}


/* =================================
   CONTINUE BUTTON
   ================================= */

function continueWebsite() {

    /*
        THIS IS WHERE WE WILL CONNECT
        THE NEXT SECTION OF THE WEBSITE.

        For example, later we can use:

        window.location.href = "story.html";

        OR smoothly scroll to the next section.
    */

    alert("The next part is coming soon, Akif ♡");
}