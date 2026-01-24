const NUTHATCH_API_KEY = "c3886c58-5f47-48f1-a5a9-9ef4bcec37e8";
const NUTHATCH_BASE_URL = "https://nuthatch.lastelm.software/v2";

// Pick bird of the day
export async function getBirdOfTheDay() {
    const response = await fetch(
        `${NUTHATCH_BASE_URL}/birds?hasImg=true`,
        {
            headers: {
                "api-key": NUTHATCH_API_KEY
            }
        }
    );

    const today = new Date().toISOString().split("T")[0];

    // if we already picked a bird today, reuse it
    const savedBirdData = JSON.parse(localStorage.getItem("birdOfTheDay"));
    if (savedBirdData && savedBirdData.date === today) {
        return savedBirdData.bird;
    }

    // otherwise, fetch birds
    if (!response.ok) {
        throw new Error("Failed to fetch bird of the day");
    }

    const data = await response.json();
    const birds = data.entities;

    if (!birds || birds.length === 0) {
        throw new Error("No birds found");
    }

    // Control repetition
    const seed = parseInt(today.replaceAll("-", ""), 10);
    const bird = birds[seed % birds.length];

    const birdData = {
        name: bird.name,
        image: bird.images[0]
    }

    // save bird of the day
    localStorage.setItem(
        "birdOfTheDay",
        JSON.stringify({
            date: today,
            bird: birdData
        })
    );

    return birdData;

    // Control repetition
    // let birdsShown = JSON.parse(localStorage.getItem("birdsShown") || "[]");
    // let availableBirds = birds.filter(b => !birdsShown.includes(b.name));

    // if (availableBirds.length === 0) {
    //     birdsShown = [];
    //     availableBirds = birds;
    // }

    // const index = new Date().getDate() % availableBirds.length;
    // const bird = availableBirds[index];

    // birdsShown.push(bird.name);
    // localStorage.setItem("birdsShown", JSON.stringify(birdsShown));

    // return {
    //     name: bird.name,
    //     image: bird.images[0],
    // }
}
