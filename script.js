
// PASSWORD
const SITE_PASSWORD = "baksotikuss";

const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error");

passwordForm.addEventListener("submit", function(event) {
    event.preventDefault();
    unlock();
});

function unlock() {

    if (passwordInput.value === SITE_PASSWORD) {

        document.getElementById("lockScreen").classList.add("hidden");

        document.getElementById("mainContent").classList.remove("hidden");

        showPage("home");

        errorMessage.textContent = "";

    } else {

        errorMessage.textContent = "SALAHH< ROBLOXNYA SZE APAA PWNYS ♡";

        passwordInput.value = "";
        passwordInput.focus();

    }
}


// PAGE NAVIGATION
function showPage(pageId) {

    const pages = document.querySelectorAll("#mainContent .page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// OPEN LETTER
function openLetter() {

    document.getElementById("letterContent").classList.toggle("hidden");

}


// OPEN SURPRISE MESSAGES
function reveal(card) {

    card.classList.toggle("open");

}


// OPEN LOVE REASONS
function reason(card) {

    card.classList.toggle("open");

}


// FLOATING SPARKLES
const sparkleContainer = document.getElementById("sparkles");

const sparkleSymbols = ["✦", "✧", "❄"];

for (let i = 0; i < 18; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = sparkleSymbols[i % sparkleSymbols.length];
    sparkle.style.left = `${(i * 37) % 100}%`;
    sparkle.style.top = `${(i * 53) % 100}%`;
    sparkle.style.fontSize = `${10 + (i % 3) * 5}px`;
    sparkle.style.animationDelay = `${(i % 7) * -0.8}s`;

    sparkleContainer.appendChild(sparkle);
}


// FLOWER GARDEN
const bloomButton = document.getElementById("bloomButton");
const gardenScene = document.getElementById("gardenScene");
const gardenHint = document.getElementById("gardenHint");
const gardenMessage = document.getElementById("gardenMessage");
const finalMessageButton = document.getElementById("finalMessageButton");
const gardenFinal = document.getElementById("gardenFinal");
const gardenParticles = document.getElementById("gardenParticles");

if (bloomButton) {
    bloomButton.addEventListener("click", function() {
        gardenScene.classList.add("bloomed");
        gardenHint.textContent = "Bunganya buat moeii hhehyehe.";
        bloomButton.classList.add("hidden");

        for (let i = 0; i < 22; i++) {
            const petal = document.createElement("span");
            petal.className = "garden-petals";
            petal.style.left = Math.random() * 100 + "%";
            petal.style.animationDuration = (3 + Math.random() * 4) + "s";
            gardenParticles.appendChild(petal);
        }

        setTimeout(function() {
            gardenMessage.classList.remove("hidden");
        }, 1800);
    });
}

if (finalMessageButton) {
    finalMessageButton.addEventListener("click", function() {
        gardenFinal.classList.remove("hidden");
        finalMessageButton.classList.add("hidden");
    });
}