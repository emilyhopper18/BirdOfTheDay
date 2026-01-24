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
    const overlay = document.getElementById("menu-overlay");

    const menuBird = document.getElementById("menu-bird");
    const menuFavorites = document.getElementById("menu-favorites");
    const menuSeen = document.getElementById("menu-seen");
    const menuNotSeen = document.getElementById("menu-not-seen");

    // Toggle menu open/close

    function openMenu() {
        menu.classList.add("open");
        menuToggle.classList.add("open");
        overlay.classList.remove("hidden");
    }

    function closeMenu() {
        menu.classList.remove("open");
        menuToggle.classList.remove("open");
        overlay.classList.add("hidden");
    }

    menuToggle.addEventListener("click", () => {
        if (menu.classList.contains("open")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener("click", closeMenu);

    // Menu actions
    menuBird.addEventListener("click", () => {
        closeMenu()
        showBirdScreen();
    });

    menuFavorites.addEventListener("click", () => {
        closeMenu();
        showFavoritesScreen();
    });

    menuSeen.addEventListener("click", () => {
        closeMenu();
        showSeenScreen(); // you can stub this for now
    });

    menuNotSeen.addEventListener("click", () => {
        closeMenu();
        showNotSeenScreen(); // stub for now
    });
}

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent Chrome from automatically showing the prompt
  e.preventDefault();
  deferredPrompt = e;

  // Show your custom install button
  const installButton = document.getElementById('install-btn');
  installButton.style.display = 'block';

  installButton.addEventListener('click', () => {
    // Show the prompt
    deferredPrompt.prompt();

    // Wait for the user response
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install');
      } else {
        console.log('User dismissed the install');
      }
      deferredPrompt = null;
      installButton.style.display = 'none';
    });
  });
});


window.addEventListener("load", main);

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(reg => console.log("Service Worker registered:", reg))
            .catch(err => console.error("Service Worker registration failed:", err));
    });
}

