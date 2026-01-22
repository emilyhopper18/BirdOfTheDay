const NUTHATCH_API_KEY = "c3886c58-5f47-48f1-a5a9-9ef4bcec37e8";
const NUTHATCH_BASE_URL = "https://nuthatch.lastelm.software/v2";
const EBIRD_API_KEY = "1iud0of6od3b";
const REGION = "US-VT";

export async function fetchBirdsFromEbird() {
    const url = `https://api.ebird.org/v2/data/obs/${REGION}/recent`;

    const response = await fetch(url, {
        headers: {
            "X-eBirdApiToken": EBIRD_API_KEY  
        }
    });

    if (!response.ok) {
        console.error("Failed to fetch birds from eBird");
        return [];
    }

    return await response.json();
}

// Helper fxn to normalize bird names by removing hybrids and parentheses
function normalizeBirdName(name) {
    return name
        .replace(/×/g, "")
        .replace(/\(.*?\)/g, "")
        .trim();
}

// Pick bird of the day

export async function getBirdOfTheDay() {
    const birds = await fetchBirdsFromEbird();

    if (birds.length === 0) {
        return {
            name: "Northern Cardinal",
            image: null,
            fact: "Male cardinals are bright red, while females are mostly brown with reddish tinges.",
            audio: null
        }; // fallback
    }
    // Repetition Controls
    let birdsShown = JSON.parse(localStorage.getItem("birdsShown") || "[]");
    let availableBirds = birds.filter(b => !birdsShown.includes(b.comName));

    // If all birds have been shown, reset:
    if (availableBirds.length === 0) {
        birdsShown = [];
        availableBirds = birds;
    }
    // Pick based on day number
    const index = new Date().getDate() % availableBirds.length;
    const bird = availableBirds[index];

    birdsShown.push(bird.comName);
    localStorage.setItem("birdsShown", JSON.stringify(birdsShown));

    // Fetch image and fact
    const image = await fetchBirdImage(bird.comName);
    const fact = await fetchBirdFact(bird.comName);
    //const audio = await fetchBirdAudio(bird.comName);

    return { 
        comName: bird.comName,
        image,
        fact,
        //audio
    };
}

// Fetch bird image from Nuthatch API
async function fetchBirdImage(commonName) {
    try {
        const cleanName = normalizeBirdName(commonName);

        const response = await fetch(
            `${NUTHATCH_BASE_URL}/birds?name=${encodeURIComponent(cleanName)}&hasImg=true`,
            {
                headers: {
                    "api-key": NUTHATCH_API_KEY
                }
            }
        );

        if (!response.ok) {
            console.error("Failed to fetch bird image from Nuthatch", response.status);
            return null;
        }

        const data = await response.json();

        // Entities Array
        const birds = data.entities;
        if (!birds || birds.length === 0) return null;

        const bird = birds[0]
        return bird.images?.length ? bird.images[0] : null;
    } catch (error) {
        console.error("Error fetching bird image:", error);
        return null;
    }
}

// Fetch bird fact from some API or database
export async function fetchBirdFact(commonName) {
    try {
        const title = commonName.split(" ").join("_"); // replace spaces with _
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`;

        const response = await fetch(url);
        if (!response.ok) return "Trouble loading fun fact.";

        const data = await response.json();
        return data.extract || "Trouble loading fun fact.";
    } catch (error) {
        console.error("Failed to fetch bird fact:", error);
        return "Trouble loading fun fact.";
    }
}