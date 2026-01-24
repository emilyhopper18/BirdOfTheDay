// Imports
import { getLastEnterDate, setLastEnterDate } from "./storageService.js";
import { renderTodayDate, renderBirdOfTheDay, renderFavorites } from "./ui.js";

// Show the enter screen and hide the bird screen
function showEnterScreen() {
    hideAll();
    document.getElementById("enter-screen").classList.remove("hidden");
}

function showBirdScreen() {
    hideAll();
    document.getElementById("bird-screen").classList.remove("hidden");
    renderTodayDate();
    renderBirdOfTheDay();
}

function showFavoritesScreen() {
    hideAll();
    document.getElementById("favorites-screen").classList.remove("hidden");
    renderFavorites();
}

function showSeenScreen() {
    alert("Seen birds coming soon");
}

function showNotSeenScreen() {
    alert("Not seen birds coming soon");
}


function hideAll() {
    document.querySelectorAll("section").forEach(s =>
        s.classList.add("hidden")
    );
}

// Main Function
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

    // Menu
    const menuToggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("bird-menu");

    const menuBird = document.getElementById("menu-bird");
    const menuFavorites = document.getElementById("menu-favorites");
    const menuSeen = document.getElementById("menu-seen");
    const menuNotSeen = document.getElementById("menu-not-seen");

    // Toggle menu open/close
    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("open");
    });

    // Menu actions
    menuBird.addEventListener("click", () => {
        menu.classList.remove("open");
        showBirdScreen();
    });

    menuFavorites.addEventListener("click", () => {
        menu.classList.remove("open");
        showFavoritesScreen();
    });

    menuSeen.addEventListener("click", () => {
        menu.classList.remove("open");
        showSeenScreen(); // you can stub this for now
    });

    menuNotSeen.addEventListener("click", () => {
        menu.classList.remove("open");
        showNotSeenScreen(); // stub for now
    });
}

window.addEventListener("load", main);