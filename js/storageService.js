// Determines when the last time the user entered the app was
export function getLastEnterDate() {
    const savedDate = localStorage.getItem("lastEnterDate");

    // if nothing is stored, return empty string
    if (savedDate === null) {
        return "";
    }
}
// Sets the last time the user entered the app
export function setLastEnterDate() {
    const today = getTodayDate();
    localStorage.setItem("lastEnterDate", today);
}
// Helper function to get today's date in YYYY-MM-DD format
function getTodayDate() {
    return new Date().toISOString().split("T")[0];
}

const STATUS_KEY = "birdStatus";
const FAVORITES_KEY = "favoriteBirds";

// STATUS
export function getBirdStatus(birdName) {
    const data = JSON.parse(localStorage.getItem(STATUS_KEY)) || {};
    return data[birdName] || null;
}

export function setBirdStatus(birdName, status) {
    const data = JSON.parse(localStorage.getItem(STATUS_KEY)) || {};
    data[birdName] = status;
    localStorage.setItem(STATUS_KEY, JSON.stringify(data));
}

// FAVORITES
export function getFavorites() {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
}

export function addFavorite(birdName) {
    const favorites = getFavorites();
    if (!favorites.includes(birdName)) {
        favorites.push(birdName);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
}

export function isFavorite(birdName) {
    return getFavorites().includes(birdName);
}

export function removeFavorite(birdName) {
    let favorites = getFavorites();
    favorites = favorites.filter(name => name !== birdName);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}