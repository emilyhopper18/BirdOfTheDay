// imports
import { getBirdOfTheDay } from "./birdService.js";
import { 
    getBirdStatus, 
    setBirdStatus, 
    addFavorite, 
    isFavorite,
    removeFavorite
} from "./storageService.js";

import { getDailyMessage } from "./messageService.js";


export function renderTodayDate() {
    const dateElement = document.getElementById("today-date");
   
    const today = new Date();
    const options = { weekday: 'long', month: 'long', day: 'numeric'};
    
    const formattedDate = today.toLocaleDateString('en-US', options);

    dateElement.textContent = `Today is ${formattedDate}`;
}

export async function renderBirdOfTheDay() {
    try {
        // Get today's bird
        const bird = await getBirdOfTheDay();
        
        // Update text content
        document.getElementById("bird-name").textContent = bird.name;
        //document.getElementById("bird-fact").textContent = bird.fact;
        
        // Render the image with fallback
        const imageEl = document.getElementById("bird-image");
        if (bird.image) {
            imageEl.src = bird.image;
            imageEl.alt = bird.name;
            imageEl.style.display = "block";
        } else {
            imageEl.style.display = "none";
        }

        // Restore Previous State
        restoreSeenStatus(bird.name);

        // Save Status
        document.getElementById("save-status-button").onclick = () => {
            const selected = document.querySelector(
                'input[name="seen-status"]:checked'
            );
            if (!selected) {
                alert("Please select a status before saving.");
                return;
            }
            setBirdStatus(bird.name, selected.value);
            alert("Status saved!");
        };

        // Favorites
        const favoriteButton = document.getElementById("favorite-button");

        function updateFavoriteButton() {
            if (isFavorite(bird.name)) {
                favoriteButton.textContent = "remove from favorites";
            } else {
                favoriteButton.textContent = "add to favorites";
            }
        }

        // Initial button state
        updateFavoriteButton();

        favoriteButton.onclick = () => {
            if (isFavorite(bird.name)) {
                removeFavorite(bird.name);
            } else {
                addFavorite(bird.name);
            }
            updateFavoriteButton();
        };

        // Daily Message
        const messageEl = document.getElementById("love-note");
        messageEl.textContent = getDailyMessage();



    } catch (error) {
        console.error("Error rendering bird of the day:", error);
    }
}

// Helper to restore previous selection
function restoreSeenStatus(birdName) {
    const status = getBirdStatus(birdName);
    if (!status) return;

    const radio = document.querySelector(
        `input[name="seen-status"][value="${status}"]`
    );

    if (radio) radio.checked = true;
}

// Render favorites list
import { getFavorites } from "./storageService.js";

export function renderFavorites() {
    const listEl = document.getElementById("favorites-list");
    const emptyMsg = document.getElementById("empty-message");

    const favorites = getFavorites();

    listEl.innerHTML = "";

    if (favorites.length === 0) {
        emptyMsg.style.display = "block";
        return;
    }

    emptyMsg.style.display = "none";

    favorites.forEach(bird => {
        const li = document.createElement("li");
        li.textContent = bird;
        listEl.appendChild(li);
    });
}
