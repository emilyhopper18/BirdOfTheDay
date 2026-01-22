// imports
import { getBirdOfTheDay } from "./birdService.js";
import { 
    getBirdStatus, 
    setBirdStatus, 
    addFavorite, 
    isFavorite,
    removeFavorite
} from "./storageService.js";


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
        document.getElementById("bird-name").textContent = bird.comName;
        document.getElementById("bird-fact").textContent = bird.fact;
        
        // Render the image with fallback
        const imageEl = document.getElementById("bird-image");
        if (bird.image) {
            imageEl.src = bird.image;
            imageEl.alt = bird.comName;
            imageEl.style.display = "block";
        } else {
            imageEl.style.display = "none";
        }

        // Restore Previous State
        restoreSeenStatus(bird.comName);

        // Save Status
        document.getElementById("save-status-button").onclick = () => {
            const selected = document.querySelector(
                'input[name="seen-status"]:checked'
            );
            if (!selected) {
                alert("Please select a status before saving.");
                return;
            }
            setBirdStatus(bird.comName, selected.value);
            alert("Status saved!");
        };

        // Favorites
        const favoriteButton = document.getElementById("favorite-button");

        function updateFavoriteButton() {
            if (isFavorite(bird.comName)) {
                favoriteButton.textContent = "remove from favorites";
            } else {
                favoriteButton.textContent = "add to favorites";
            }
        }

        // Initial button state
        updateFavoriteButton();

        favoriteButton.onclick = () => {
            if (isFavorite(bird.comName)) {
                removeFavorite(bird.comName);
            } else {
                addFavorite(bird.comName);
            }
            updateFavoriteButton();
        };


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
    const emptyMsg = document.getElementById("favorites-empty");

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
