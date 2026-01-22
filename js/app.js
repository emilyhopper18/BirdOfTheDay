// Imports
import { getLastEnterDate, setLastEnterDate } from "./storageService.js";
import { renderTodayDate, renderBirdOfTheDay, renderFavorites } from "./ui.js";

// Show the enter screen and hide the bird screen
// function showEnterScreen() {
//     document.getElementById("enter-screen").classList.remove("hidden");
//     document.getElementById("bird-screen").classList.add("hidden");
//     document.getElementById("favorites-screen").classList.add("hidden");
// }

// function showBirdScreen() {
//     document.getElementById("enter-screen").classList.add("hidden");
//     document.getElementById("favorites-screen").classList.add("hidden");
//     document.getElementById("bird-screen").classList.remove("hidden");

//     renderTodayDate();
//     renderBirdOfTheDay();
// }

// function showFavoritesScreen() {
//     document.getElementById("enter-screen").classList.add("hidden");
//     document.getElementById("bird-screen").classList.add("hidden");
//     document.getElementById("favorites-screen").classList.remove("hidden");

//     renderFavorites();
// }
function showEnterScreen() {
    hideAll();
    document.getElementById("enter-screen").classList.remove("hidden");
}

function showBirdScreen() {
    hideAll();
    document.getElementById("bird-screen").classList.remove("hidden");
}

function showFavoritesScreen() {
    hideAll();
    document.getElementById("favorites-screen").classList.remove("hidden");
}

function hideAll() {
    document.querySelectorAll("section").forEach(s =>
        s.classList.add("hidden")
    );
}




function main() {
    // Enter Screen Logic
    const lastDate = getLastEnterDate();
    const today = new Date().toISOString().split("T")[0];

    // If the last date is not today, show the enter screen
    if (lastDate !== today) {
        showEnterScreen();
    }

    // Otherwise, show the bird screen
    else {
        showBirdScreen();
    }

    // Add the Button Click
    const enterButton = document.getElementById("enter-button");
    enterButton.addEventListener("click", () => {
        // Set the last enter date to today
        console.log("Enter button clicked");
        setLastEnterDate();
        showBirdScreen();
    });

    const favoritesButton = document.getElementById("open-favorites");
    favoritesButton.addEventListener("click", () => {
        console.log("Favorites button clicked");
        showFavoritesScreen();
    });

    const backButton = document.getElementById("back-home");
    backButton.addEventListener("click", () => {
        console.log("Back button clicked");
        setLastEnterDate();
        showBirdScreen();
    });

}

window.addEventListener("load", main);