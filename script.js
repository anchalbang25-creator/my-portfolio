
/* =========================
   AUTOMATIC COPYRIGHT YEAR
========================= */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


/* =========================
   NAVIGATION LINK FEEDBACK
========================= */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigating to " + link.textContent);

    });

});


/* =========================
   CONSOLE MESSAGE
========================= */

console.log("Welcome to Anchal Bang's Portfolio!");
